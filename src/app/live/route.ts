import { NextResponse } from "next/server";
import { getLive } from "@/lib/lowest";

// Same origin proxy so the page can refresh the counts while it is open.
export async function GET() {
  return NextResponse.json(await getLive(60), {
    headers: { "Cache-Control": "public, s-maxage=60, stale-while-revalidate" },
  });
}
