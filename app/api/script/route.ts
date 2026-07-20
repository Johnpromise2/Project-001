import { NextResponse } from "next/server";
import { writeScript } from "@/lib/ai/scriptWriter";
import { languageName } from "@/lib/ai/languages";
import { createClient } from "@/lib/supabase/server";
import type { VideoFormat } from "@/lib/supabase/types";

const VALID_FORMATS: VideoFormat[] = ["interview", "podcast", "storytelling", "news"];

export async function POST(req: Request) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) {
    return NextResponse.json({ error: "Not authenticated" }, { status: 401 });
  }

  const body = await req.json().catch(() => null);
  const { topic, format, languageCode } = body ?? {};

  if (typeof topic !== "string" || !topic.trim()) {
    return NextResponse.json({ error: "topic is required" }, { status: 400 });
  }
  if (!VALID_FORMATS.includes(format)) {
    return NextResponse.json(
      { error: `format must be one of: ${VALID_FORMATS.join(", ")}` },
      { status: 400 },
    );
  }

  // Resolve the ISO code to a human name for Claude's prompt. Unknown/omitted
  // codes fall through to the writer's English default.
  const language =
    typeof languageCode === "string" ? languageName(languageCode) : undefined;

  try {
    const script = await writeScript({ topic, format, language });
    return NextResponse.json({ script });
  } catch (err) {
    console.error(err);
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Script generation failed" },
      { status: 502 },
    );
  }
}
