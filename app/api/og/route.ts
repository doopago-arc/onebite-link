import type { NextRequest } from "next/server";
import { getOpenGraph, InvalidUrlError } from "@/lib/openGraph";

// GET /api/og?url=https://example.com
export async function GET(request: NextRequest) {
  const url = request.nextUrl.searchParams.get("url") ?? "";

  try {
    return Response.json(await getOpenGraph(url));
  } catch (error) {
    if (error instanceof InvalidUrlError) {
      return Response.json({ error: error.message }, { status: 400 });
    }

    throw error;
  }
}
