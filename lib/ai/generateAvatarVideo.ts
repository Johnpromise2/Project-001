import "server-only";
import { synthesizeSpeech } from "./elevenlabs";
import { uploadAudioAsset, createAvatarVideo, type AspectRatio } from "./heygen";

export type GenerateAvatarVideoParams = {
  script: string;
  avatarId: string;
  elevenLabsVoiceId: string;
  languageCode?: string;
  aspectRatio?: AspectRatio;
  title?: string;
};

/**
 * Interviews & News Report pipeline: ElevenLabs narrates the script (any
 * supported language), then HeyGen lip-syncs the chosen avatar to that audio.
 * Returns immediately with a HeyGen video_id — poll getVideoStatus for the result.
 */
export async function generateAvatarVideo(params: GenerateAvatarVideoParams) {
  const audio = await synthesizeSpeech({
    text: params.script,
    voiceId: params.elevenLabsVoiceId,
    languageCode: params.languageCode,
  });

  const { assetId } = await uploadAudioAsset(audio);

  return createAvatarVideo({
    avatarId: params.avatarId,
    audioAssetId: assetId,
    aspectRatio: params.aspectRatio,
    title: params.title,
  });
}
