import { NextResponse } from "next/server";
import { listVoices } from "@/lib/ai/elevenlabs";

export async function GET() {
  try {
    const voices = await listVoices();
    return NextResponse.json({ voices });
  } catch (err) {
    console.error(err);
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Failed to list voices" },
      { status: 502 },
    );
  }
}
