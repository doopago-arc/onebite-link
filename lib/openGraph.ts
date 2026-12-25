import { lookup } from "node:dns/promises";
import { BlockList, isIP } from "node:net";

export type OpenGraph = {
  title: string;
  description: string;
  thumbnail: string;
  url: string;
};

// 주소 자체가 잘못되어 저장할 수 없는 경우
export class InvalidUrlError extends Error {}

const TIMEOUT_MS = 5000;
const MAX_BYTES = 2 * 1024 * 1024;
const MAX_REDIRECTS = 5;

// 서버가 내부망에 대신 접속하지 않도록 막는 대역
const privateAddresses = new BlockList();

for (const [network, prefix] of [
  ["0.0.0.0", 8],
  ["10.0.0.0", 8],
  ["100.64.0.0", 10],
  ["127.0.0.0", 8],
  ["169.254.0.0", 16],
  ["172.16.0.0", 12],
  ["192.168.0.0", 16],
  ["224.0.0.0", 3],
] as const) {
  privateAddresses.addSubnet(network, prefix);
}

privateAddresses.addAddress("::", "ipv6");
privateAddresses.addAddress("::1", "ipv6");
privateAddresses.addSubnet("fc00::", 7, "ipv6");
privateAddresses.addSubnet("fe80::", 10, "ipv6");

function parseUrl(value: string, base?: string) {
  const url = URL.parse(value, base);

  return url && (url.protocol === "http:" || url.protocol === "https:")
    ? url
    : null;
}

async function assertPublicHost(url: URL) {
  const host = url.hostname.replace(/^\[|\]$/g, "");
  const addresses = isIP(host)
    ? [{ address: host, family: isIP(host) }]
    : await lookup(host, { all: true }).catch(() => []);

  if (
    addresses.length === 0 ||
    addresses.some(({ address, family }) =>
      privateAddresses.check(address, family === 6 ? "ipv6" : "ipv4"),
    )
  ) {
    throw new InvalidUrlError("접속할 수 없는 주소입니다.");
  }
}

// 리다이렉트되는 주소도 매번 검사해야 하므로 직접 따라감
async function fetchPage(url: URL) {
  const signal = AbortSignal.timeout(TIMEOUT_MS);

  for (let count = 0; count <= MAX_REDIRECTS; count++) {
    await assertPublicHost(url);

    const response = await fetch(url, {
      redirect: "manual",
      signal,
      headers: {
        Accept: "text/html,application/xhtml+xml",
        "Accept-Language": "ko,en;q=0.8",
        "User-Agent": "Mozilla/5.0 (compatible; OnebiteLinkBot/1.0)",
      },
    });
    const location = response.headers.get("location");

    if (response.status < 300 || response.status >= 400 || !location) {
      return { response, url };
    }

    await response.body?.cancel();
    const next = parseUrl(location, url.href);

    if (!next) {
      break;
    }

    url = next;
  }

  throw new Error("리다이렉트를 따라갈 수 없습니다.");
}

async function readHtml(response: Response) {
  const chunks: Uint8Array[] = [];
  let size = 0;

  const reader = response.body?.getReader();

  while (reader && size < MAX_BYTES) {
    const { done, value } = await reader.read();

    if (done) {
      break;
    }

    chunks.push(value);
    size += value.length;
  }

  await reader?.cancel();

  const bytes = Buffer.concat(chunks);
  // EUC-KR 페이지도 있으므로 헤더나 meta 태그의 인코딩을 따름
  const charset =
    response.headers.get("content-type")?.match(/charset=["']?([\w-]+)/i)?.[1] ??
    bytes.toString("latin1").match(/<meta[^>]+charset=["']?([\w-]+)/i)?.[1];

  try {
    return new TextDecoder(charset ?? "utf-8").decode(bytes);
  } catch {
    return new TextDecoder().decode(bytes);
  }
}

const namedEntities: Record<string, string> = {
  amp: "&",
  lt: "<",
  gt: ">",
  quot: '"',
  apos: "'",
  nbsp: " ",
};

function decodeEntities(text: string) {
  return text.replace(/&(#x?[\da-f]+|[a-z]+);/gi, (match, entity: string) => {
    if (entity[0] !== "#") {
      return namedEntities[entity.toLowerCase()] ?? match;
    }

    const code =
      entity[1].toLowerCase() === "x"
        ? parseInt(entity.slice(2), 16)
        : Number(entity.slice(1));

    return code <= 0x10ffff ? String.fromCodePoint(code) : match;
  });
}

function clean(text = "") {
  return decodeEntities(text).replace(/\s+/g, " ").trim();
}

function parseMeta(html: string) {
  // 스크립트나 주석 속의 태그 모양 문자열은 제외
  const source = html.replace(
    /<!--[\s\S]*?-->|<(script|style)\b[\s\S]*?<\/\1>/gi,
    "",
  );
  const meta = new Map<string, string>();

  for (const [tag] of source.matchAll(/<meta\b(?:"[^"]*"|'[^']*'|[^'">])*>/gi)) {
    const attributes: Record<string, string> = {};

    for (const [, name, double, single, bare] of tag.matchAll(
      /([\w:-]+)\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'>]+))/g,
    )) {
      attributes[name.toLowerCase()] = double ?? single ?? bare;
    }

    const key = (attributes.property ?? attributes.name)?.toLowerCase();
    const content = clean(attributes.content);

    if (key && content && !meta.has(key)) {
      meta.set(key, content);
    }
  }

  return {
    meta,
    title: clean(source.match(/<title\b[^>]*>([\s\S]*?)<\/title>/i)?.[1]),
  };
}

export async function getOpenGraph(value: string): Promise<OpenGraph> {
  const url = parseUrl(value.trim());

  if (!url) {
    throw new InvalidUrlError("http 또는 https 주소를 입력해 주세요.");
  }

  // 정보를 가져오지 못해도 링크는 보관할 수 있도록 기본값을 둠
  const fallback: OpenGraph = {
    title: url.hostname.replace(/^www\./, ""),
    description: "",
    thumbnail: "",
    url: url.href,
  };

  try {
    const { response, url: finalUrl } = await fetchPage(url);
    const type = response.headers.get("content-type") ?? "";

    if (!response.ok || !type.includes("html")) {
      await response.body?.cancel();
      return fallback;
    }

    const { meta, title } = parseMeta(await readHtml(response));
    const image = meta.get("og:image") ?? meta.get("twitter:image");

    return {
      title:
        meta.get("og:title") ??
        meta.get("twitter:title") ??
        (title || fallback.title),
      description:
        meta.get("og:description") ??
        meta.get("twitter:description") ??
        meta.get("description") ??
        "",
      thumbnail: (image && parseUrl(image, finalUrl.href)?.href) || "",
      // 사용자가 입력한 주소를 그대로 보관
      url: url.href,
    };
  } catch (error) {
    if (error instanceof InvalidUrlError) {
      throw error;
    }

    return fallback;
  }
}
