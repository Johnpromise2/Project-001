import { NextResponse } from "next/server";
import { generateAvatarVideo } from "@/lib/ai/generateAvatarVideo";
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
  const { script, avatarId, elevenLabsVoiceId, languageCode, title, format } = body ?? {};

  if (typeof script !== "string" || !script.trim()) {
    return NextResponse.json({ error: "script is required" }, { status: 400 });
  }
  if (typeof avatarId !== "string" || !avatarId) {
    return NextResponse.json({ error: "avatarId is required" }, { status: 400 });
  }
  if (typeof elevenLabsVoiceId !== "string" || !elevenLabsVoiceId) {
    return NextResponse.json({ error: "elevenLabsVoiceId is required" }, { status: 400 });
  }
  if (!VALID_FORMATS.includes(format)) {
    return NextResponse.json(
      { error: `format must be one of: ${VALID_FORMATS.join(", ")}` },
      { status: 400 },
    );
  }

  try {
    const video = await generateAvatarVideo({
      script,
      avatarId,
      elevenLabsVoiceId,
      languageCode,
      title,
    });

    const { error: insertError } = await supabase.from("videos").insert({
      user_id: user.id,
      format,
      script,
      avatar_id: avatarId,
      voice_id: elevenLabsVoiceId,
      heygen_video_id: video.videoId,
      status: video.status === "completed" || video.status === "failed" ? video.status : "processing",
    });

    if (insertError) {
      // The HeyGen render is already kicked off — surface the DB issue, but
      // don't fail the whole request over it. It just won't show up in the
      // dashboard until this is fixed.
      console.error("Failed to save video record:", insertError);
    }

    return NextResponse.json(video);
  } catch (err) {
    console.error(err);
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Generation failed" },
      { status: 502 },
    );
  }
}
