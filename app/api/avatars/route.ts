import { NextResponse } from "next/server";
import { listAvatarLooks } from "@/lib/ai/heygen";

export async function GET() {
  try {
    const avatars = await listAvatarLooks({ limit: 24 });
    return NextResponse.json({ avatars });
  } catch (err) {
    console.error(err);
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Failed to list avatars" },
      { status: 502 },
    );
  }
}
