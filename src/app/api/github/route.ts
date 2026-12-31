import { NextResponse } from "next/server";
import { fetchGitHubActivity } from "@/lib/github";

export const revalidate = 3600;

export async function GET() {
  const data = await fetchGitHubActivity();
  return NextResponse.json(data, {
    headers: {
      "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400",
    },
  });
}
