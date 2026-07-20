import "server-only";

const ELEVENLABS_API_BASE = "https://api.elevenlabs.io/v1";

function getApiKey(): string {
  const key = process.env.ELEVENLABS_API_KEY;
  if (!key) throw new Error("ELEVENLABS_API_KEY is not set");
  return key;
}

export type ElevenLabsVoice = {
  voiceId: string;
  name: string;
  previewUrl: string | null;
  labels: Record<string, string>;
};

/** GET /v1/voices — list voices available to synthesize with. */
export async function listVoices(): Promise<ElevenLabsVoice[]> {
  const res = await fetch(`${ELEVENLABS_API_BASE}/voices`, {
    headers: { "xi-api-key": getApiKey() },
    cache: "no-store",
  });
  if (!res.ok) {
    throw new Error(`ElevenLabs listVoices failed: ${res.status} ${await res.text()}`);
  }
  const json = await res.json();
  return (json.voices ?? []).map((v: Record<string, unknown>) => ({
    voiceId: v.voice_id as string,
    name: v.name as string,
    previewUrl: (v.preview_url as string) ?? null,
    labels: (v.labels as Record<string, string>) ?? {},
  }));
}

export type SynthesizeSpeechParams = {
  text: string;
  voiceId: string;
  /** Defaults to the multilingual model so non-English scripts work. */
  modelId?: string;
  /** ISO 639-1 hint, e.g. "es", "fr" — optional, most voices auto-detect. */
  languageCode?: string;
};

/**
 * POST /v1/text-to-speech/{voice_id} — synthesize narration audio.
 * Returns raw MP3 bytes (mp3_44100_128), ready to hand to HeyGen as a lip-sync source.
 */
export async function synthesizeSpeech(params: SynthesizeSpeechParams): Promise<Buffer> {
  const { text, voiceId, modelId = "eleven_multilingual_v2", languageCode } = params;

  const res = await fetch(
    `${ELEVENLABS_API_BASE}/text-to-speech/${voiceId}?output_format=mp3_44100_128`,
    {
      method: "POST",
      headers: {
        "xi-api-key": getApiKey(),
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        text,
        model_id: modelId,
        ...(languageCode ? { language_code: languageCode } : {}),
      }),
    },
  );

  if (!res.ok) {
    throw new Error(`ElevenLabs synthesizeSpeech failed: ${res.status} ${await res.text()}`);
  }

  return Buffer.from(await res.arrayBuffer());
}
