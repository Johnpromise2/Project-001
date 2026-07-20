import { NextResponse } from "next/server";
import { getVideoStatus } from "@/lib/ai/heygen";
import { createClient } from "@/lib/supabase/server";

export async function GET(
  _req: Request,
  { params }: { params: Promise<{ videoId: string }> },
) {
  const { videoId } = await params;
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) {
    return NextResponse.json({ error: "Not authenticated" }, { status: 401 });
  }

  // RLS already scopes this to the caller's own rows; a miss means either
  // it's not theirs or it doesn't exist — either way, 404.
  const { data: record } = await supabase
    .from("videos")
    .select("*")
    .eq("heygen_video_id", videoId)
    .single();

  if (!record) {
    return NextResponse.json({ error: "Video not found" }, { status: 404 });
  }

  try {
    const status = await getVideoStatus(videoId);

    if (record.status === "processing" && (status.status === "completed" || status.status === "failed")) {
      await supabase
        .from("videos")
        .update({
          status: status.status,
          video_url: status.videoUrl,
          failure_message: status.failureMessage,
        })
        .eq("id", record.id);
    }

    return NextResponse.json(status);
  } catch (err) {
    console.error(err);
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Status check failed" },
      { status: 502 },
    );
  }
}
