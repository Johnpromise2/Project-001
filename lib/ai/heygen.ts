import "server-only";

const HEYGEN_API_BASE = "https://api.heygen.com";

function getApiKey(): string {
  const key = process.env.HEYGEN_API_KEY;
  if (!key) throw new Error("HEYGEN_API_KEY is not set");
  return key;
}

async function heygenFetch(path: string, init?: RequestInit) {
  const res = await fetch(`${HEYGEN_API_BASE}${path}`, {
    ...init,
    headers: { ...init?.headers, "x-api-key": getApiKey() },
  });
  if (!res.ok) {
    throw new Error(`HeyGen ${path} failed: ${res.status} ${await res.text()}`);
  }
  return res.json();
}

export type AvatarLook = {
  id: string;
  name: string;
  previewImageUrl: string | null;
  previewVideoUrl: string | null;
  gender: string | null;
  defaultVoiceId: string | null;
};

/** GET /v3/avatars/looks — avatar looks this account can use as `avatar_id`. */
export async function listAvatarLooks(params?: {
  ownership?: "public" | "private";
  limit?: number;
}): Promise<AvatarLook[]> {
  const query = new URLSearchParams();
  if (params?.ownership) query.set("ownership", params.ownership);
  query.set("limit", String(params?.limit ?? 24));

  const json = await heygenFetch(`/v3/avatars/looks?${query}`, { cache: "no-store" });

  return (json.data ?? []).map((look: Record<string, unknown>) => ({
    id: look.id as string,
    name: look.name as string,
    previewImageUrl: (look.preview_image_url as string) ?? null,
    previewVideoUrl: (look.preview_video_url as string) ?? null,
    gender: (look.gender as string) ?? null,
    defaultVoiceId: (look.default_voice_id as string) ?? null,
  }));
}

/** POST /v3/assets — upload narration audio, capped at 32MB (fine for spoken segments). */
export async function uploadAudioAsset(
  audio: Buffer,
  filename = "narration.mp3",
): Promise<{ assetId: string; url: string }> {
  const form = new FormData();
  form.append("file", new Blob([new Uint8Array(audio)], { type: "audio/mpeg" }), filename);

  const json = await heygenFetch("/v3/assets", { method: "POST", body: form });
  return { assetId: json.data.asset_id, url: json.data.url };
}

export type AspectRatio = "16:9" | "9:16" | "4:5" | "5:4" | "1:1" | "auto";
export type Resolution = "720p" | "1080p" | "4k";

export type CreateAvatarVideoParams = {
  avatarId: string;
  /** Pre-generated narration (e.g. from ElevenLabs) to lip-sync the avatar to. */
  audioAssetId: string;
  title?: string;
  aspectRatio?: AspectRatio;
  resolution?: Resolution;
};

/** POST /v3/videos (type: "avatar") — render the avatar lip-synced to `audioAssetId`. */
export async function createAvatarVideo(
  params: CreateAvatarVideoParams,
): Promise<{ videoId: string; status: string }> {
  const json = await heygenFetch("/v3/videos", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      type: "avatar",
      avatar_id: params.avatarId,
      audio_asset_id: params.audioAssetId,
      title: params.title,
      // HeyGen's recommended defaults: "auto" matches the source look's own
      // aspect ratio, 1080p is broadly supported.
      aspect_ratio: params.aspectRatio ?? "auto",
      resolution: params.resolution ?? "1080p",
      output_format: "mp4",
    }),
  });

  return { videoId: json.data.video_id, status: json.data.status };
}

export type VideoStatus = {
  status: "pending" | "processing" | "completed" | "failed" | string;
  videoUrl: string | null;
  duration: number | null;
  failureMessage: string | null;
};

/** GET /v3/videos/{video_id} — poll until status is "completed" or "failed". */
export async function getVideoStatus(videoId: string): Promise<VideoStatus> {
  const json = await heygenFetch(`/v3/videos/${videoId}`, { cache: "no-store" });
  const data = json.data;
  return {
    status: data.status,
    videoUrl: data.video_url ?? null,
    duration: data.duration ?? null,
    failureMessage: data.failure_message ?? null,
  };
}
