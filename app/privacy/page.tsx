import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "개인정보 처리방침",
  description: "한입 링크의 개인정보 처리방침 안내 페이지입니다.",
  robots: { index: true, follow: true },
};

const SERVICE_NAME = "한입 링크";
const OPERATOR_NAME = "두더르";
const CONTACT_EMAIL = "koomj2706@gmail.com";
// 내용을 바꿀 때 함께 수정
const EFFECTIVE_DATE = "2026-12-25";

const SECTION_TITLES = [
  "개인정보의 처리 목적",
  "처리하는 개인정보의 항목",
  "개인정보의 처리 및 보유 기간",
  "개인정보의 파기 절차 및 방법",
  "개인정보 처리업무의 위탁",
  "정보주체의 권리·의무 및 행사방법",
  "개인정보의 안전성 확보 조치",
  "쿠키의 설치·운영 및 거부 방법",
  "개인정보 보호책임자",
  "권익침해 구제방법",
  "처리방침의 변경",
];

const REMEDIES = [
  {
    name: "개인정보분쟁조정위원회",
    phone: "1833-6972",
    site: "www.kopico.go.kr",
  },
  { name: "개인정보침해신고센터", phone: "118", site: "privacy.kisa.or.kr" },
  { name: "대검찰청", phone: "1301", site: "www.spo.go.kr" },
  { name: "경찰청", phone: "182", site: "ecrm.cyber.go.kr" },
];

const cell = "border border-[var(--border)] px-3 py-2 text-left align-top";

function Section({
  number,
  children,
}: {
  number: number;
  children: React.ReactNode;
}) {
  return (
    <section id={`s${number}`} className="mb-10 scroll-mt-20">
      <h2 className="mb-4 text-xl font-bold">
        {number}. {SECTION_TITLES[number - 1]}
      </h2>
      <div className="flex flex-col gap-3">{children}</div>
    </section>
  );
}

function Table({ head, rows }: { head: string[]; rows: string[][] }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full border-collapse text-sm">
        <thead className="bg-[var(--bg-subtle)]">
          <tr>
            {head.map((title) => (
              <th key={title} className={cell}>
                {title}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row[0]}>
              {row.map((value) => (
                <td key={value} className={cell}>
                  {value}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function Email() {
  return (
    <a
      href={`mailto:${CONTACT_EMAIL}`}
      className="text-[var(--accent)] underline"
    >
      {CONTACT_EMAIL}
    </a>
  );
}

export default function PrivacyPolicyPage() {
  return (
    <main className="mx-auto w-full max-w-3xl px-6 py-12">
      <header className="mb-10 border-b border-[var(--divider)] pb-6">
        <Link href="/" className="text-link text-sm text-[var(--accent)]">
          {SERVICE_NAME}
        </Link>
        <h1 className="mt-3 text-3xl font-bold tracking-tight">
          개인정보 처리방침
        </h1>
        <p className="mt-3 text-sm text-[var(--text-sub)]">
          시행일: <time dateTime={EFFECTIVE_DATE}>{EFFECTIVE_DATE}</time>
        </p>
      </header>

      <p className="mb-10">
        {SERVICE_NAME}(이하 &quot;서비스&quot;)은 정보주체의 자유와 권리
        보호를 위해 「개인정보 보호법」 및 관계 법령이 정한 바를 준수하여,
        적법하게 개인정보를 처리하고 안전하게 관리하고 있습니다. 이에
        「개인정보 보호법」 제30조에 따라 정보주체에게 개인정보의 처리와
        보호에 관한 절차 및 기준을 안내하고, 이와 관련한 고충을 신속하고
        원활하게 처리할 수 있도록 다음과 같이 개인정보 처리방침을
        수립·공개합니다.
      </p>

      <nav
        aria-label="목차"
        className="mb-12 rounded-lg border border-[var(--divider)] bg-[var(--bg-card)] p-5"
      >
        <h2 className="mb-3 text-base font-semibold">목차</h2>
        <ol className="list-decimal space-y-1 pl-5 text-sm">
          {SECTION_TITLES.map((title, index) => (
            <li key={title}>
              <a href={`#s${index + 1}`} className="text-link">
                {title}
              </a>
            </li>
          ))}
        </ol>
      </nav>

      <Section number={1}>
        <p>
          {SERVICE_NAME}은 다음의 목적을 위하여 개인정보를 처리합니다.
          처리하고 있는 개인정보는 다음의 목적 이외의 용도로는 이용되지
          않으며, 이용 목적이 변경되는 경우에는 「개인정보 보호법」 제18조에
          따라 별도의 동의를 받는 등 필요한 조치를 이행합니다.
        </p>
        <ol className="list-decimal space-y-2 pl-6">
          <li>
            <strong>회원 가입 및 관리</strong>: 회원 가입 의사 확인, 본인
            식별·인증, 회원자격 유지·관리, 비밀번호 재설정 메일 발송, 서비스
            부정이용 방지
          </li>
          <li>
            <strong>서비스 제공</strong>: 이용자가 저장한 링크와 폴더의 보관,
            조회, 수정, 삭제
          </li>
          <li>
            <strong>고충 처리</strong>: 문의사항 확인 및 사실조사를 위한
            연락·통지, 처리결과 통보
          </li>
        </ol>
      </Section>

      <Section number={2}>
        <p>
          법적 근거: 「개인정보 보호법」 제15조제1항제4호(계약 체결·이행)
        </p>
        <Table
          head={["구분", "수집 항목"]}
          rows={[
            [
              "이메일 회원가입",
              "이메일 주소, 비밀번호(단방향 암호화하여 저장하며 원문은 보관하지 않음)",
            ],
            [
              "카카오 로그인",
              "이메일 주소, 이름(닉네임), 프로필 사진 주소, 카카오 회원 식별번호",
            ],
            [
              "서비스 이용 중 이용자가 입력",
              "폴더 이름, 링크 주소, 링크의 제목·설명·썸네일 주소",
            ],
            ["자동 수집", "IP 주소, 쿠키, 접속 로그, 브라우저 정보, 기기 정보"],
          ]}
        />
      </Section>

      <Section number={3}>
        <Table
          head={["처리 목적", "보유 기간"]}
          rows={[
            ["회원 가입 및 관리", "회원 탈퇴 시까지"],
            ["서비스 제공", "회원 탈퇴 또는 이용자가 직접 삭제할 때까지"],
          ]}
        />
        <p className="text-sm text-[var(--text-sub)]">
          다만, 관계 법령 위반에 따른 수사·조사가 진행 중인 경우 또는 관련
          법령에 따른 보존 의무가 있는 경우에는 해당 기간 종료 시까지
          보유합니다.
        </p>
      </Section>

      <Section number={4}>
        <p>
          {SERVICE_NAME}은 개인정보 보유기간의 경과, 처리목적 달성으로
          개인정보가 불필요하게 되었을 때에는 지체 없이 해당 개인정보를
          파기합니다.
        </p>
        <ul className="list-disc space-y-2 pl-6">
          <li>
            <strong>파기 절차</strong>: 이용자가 아래 연락처로 회원 탈퇴를
            요청하거나 보유기간이 만료되면 지체 없이 파기
          </li>
          <li>
            <strong>파기 방법</strong>: 전자적 파일은 복구 및 재생이 불가능한
            방법으로 영구 삭제
          </li>
        </ul>
      </Section>

      <Section number={5}>
        <p>
          {SERVICE_NAME}은 원활한 서비스 운영을 위해 다음과 같이 개인정보
          처리업무를 위탁하고 있습니다.
        </p>
        <Table
          head={["수탁업체", "위탁 업무", "처리 지역", "보유·이용 기간"]}
          rows={[
            [
              "Supabase Inc.",
              "회원 정보 저장 및 인증 처리, 인증 메일 발송, 데이터베이스 운영",
              "대한민국 (Seoul 리전)",
              "회원 탈퇴 또는 위탁계약 종료 시까지",
            ],
          ]}
        />
        <p className="text-sm text-[var(--text-sub)]">
          {SERVICE_NAME}은 「개인정보 보호법」 제26조에 따라 위탁받은 업체가
          개인정보를 안전하게 처리하도록 관리·감독합니다.
        </p>
      </Section>

      <Section number={6}>
        <p>
          정보주체는 {SERVICE_NAME}에 대해 언제든지 다음의 권리를 행사할 수
          있습니다.
        </p>
        <ol className="list-decimal space-y-1 pl-6">
          <li>개인정보 열람 요구</li>
          <li>개인정보 정정·삭제 요구</li>
          <li>개인정보 처리정지 요구</li>
          <li>개인정보 처리에 대한 동의 철회 및 회원 탈퇴</li>
        </ol>
        <p>
          권리 행사는 <Email />로 하실 수 있으며 {SERVICE_NAME}은 이에 대해
          지체 없이 조치하겠습니다.
        </p>
      </Section>

      <Section number={7}>
        <ul className="list-disc space-y-2 pl-6">
          <li>
            <strong>기술적 조치</strong>: 접근 권한 관리, 비밀번호 단방향
            암호화 저장, HTTPS 통신 암호화, Row Level Security(RLS) 적용
          </li>
          <li>
            <strong>관리적 조치</strong>: 개인정보 취급 담당자 최소화, 정기적인
            자체 점검
          </li>
          <li>
            <strong>물리적 조치</strong>: 보안 인증(SOC 2)을 받은 클라우드
            인프라 활용
          </li>
        </ul>
      </Section>

      <Section number={8}>
        <p>
          {SERVICE_NAME}은 로그인 상태 유지를 위해 쿠키(cookie)를 사용합니다.
        </p>
        <ul className="list-disc space-y-2 pl-6">
          <li>
            <strong>사용 목적</strong>: 로그인 세션 유지, 비밀번호 재설정 요청
            확인
          </li>
          <li>
            <strong>거부 방법</strong>: 웹브라우저 설정의 개인정보 보호 및 보안
            메뉴에서 쿠키 저장을 거부할 수 있습니다. 다만 거부하면 로그인이
            필요한 서비스를 이용할 수 없습니다.
          </li>
        </ul>
      </Section>

      <Section number={9}>
        <p>
          {SERVICE_NAME}은 개인정보 처리에 관한 업무를 총괄하여 책임지고,
          정보주체의 불만처리 및 피해구제를 위하여 아래와 같이 개인정보
          보호책임자를 지정하고 있습니다.
        </p>
        <div className="rounded-lg border border-[var(--divider)] bg-[var(--bg-card)] p-4">
          <p>
            <strong>개인정보 보호책임자</strong>: {OPERATOR_NAME}
          </p>
          <p>
            <strong>연락처</strong>: <Email />
          </p>
        </div>
      </Section>

      <Section number={10}>
        <p>
          개인정보 침해로 인한 구제를 받기 위하여 아래 기관에 분쟁 해결이나
          상담을 신청할 수 있습니다.
        </p>
        <ul className="list-disc space-y-1 pl-6">
          {REMEDIES.map(({ name, phone, site }) => (
            <li key={name}>
              {name}: (국번없이) {phone} (
              <a
                href={`https://${site}`}
                target="_blank"
                rel="noreferrer noopener"
                className="text-[var(--accent)] underline"
              >
                {site}
              </a>
              )
            </li>
          ))}
        </ul>
      </Section>

      <Section number={11}>
        <p>
          이 개인정보 처리방침은 {EFFECTIVE_DATE}부터 적용됩니다. 법령, 정책
          또는 보안기술 변경에 따라 내용이 추가·삭제 및 수정될 경우 변경
          사항을 시행일 7일 전부터 서비스 내에서 고지합니다.
        </p>
      </Section>
    </main>
  );
}
