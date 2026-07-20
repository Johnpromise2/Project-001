import "server-only";
import Anthropic from "@anthropic-ai/sdk";
import type { VideoFormat } from "@/lib/supabase/types";

function getClient() {
  const apiKey = process.env.ANTHROPIC_API_KEY;
  if (!apiKey) throw new Error("ANTHROPIC_API_KEY is not set");
  return new Anthropic({ apiKey });
}

// Per-format guidance so the generated script actually reads like the thing
// it's meant to be. The avatar lip-syncs to a single narration track, so every
// format resolves to one continuous spoken script (no stage directions, no
// speaker labels the voice would read aloud).
const FORMAT_GUIDANCE: Record<VideoFormat, string> = {
  news:
    "Write it as a solo news anchor delivering a concise broadcast segment: a strong lead sentence, the key facts, then a clean sign-off. Authoritative and neutral.",
  interview:
    "Write it as a single host framing and narrating an interview-style segment — pose the questions and weave in the answers as reported speech, since one voice delivers the whole piece. Curious and conversational.",
  podcast:
    "Write it as a solo podcast host talking directly to the listener: a warm hook, a natural through-line of a few points, and a friendly wrap-up. Relaxed and personable.",
  storytelling:
    "Write it as a narrated short story or explainer with a clear beginning, middle, and end. Vivid but economical; build a little tension and resolve it.",
};

export type WriteScriptParams = {
  topic: string;
  format: VideoFormat;
  /** Target spoken length; keeps the render short and cheap by default. */
  approxSeconds?: number;
  /** Human-language name (e.g. "Spanish") so Claude drafts in that language. */
  language?: string;
};

/**
 * Turn a topic into a ready-to-speak script for the chosen format, using Claude.
 * Adaptive thinking + high effort per the current Anthropic API guidance.
 */
export async function writeScript(params: WriteScriptParams): Promise<string> {
  const { topic, format, approxSeconds = 45, language } = params;
  // ~2.5 spoken words per second is a natural narration pace.
  const approxWords = Math.round(approxSeconds * 2.5);

  const system = [
    "You are a professional scriptwriter for AI-generated videos.",
    "You write scripts that a single on-camera presenter will read aloud verbatim.",
    "Output ONLY the spoken words — no title, no headings, no stage directions,",
    "no speaker labels, no markdown, no camera notes, no emoji. Just the narration",
    "as flowing sentences the presenter will say.",
    FORMAT_GUIDANCE[format],
    language
      ? `Write the entire script in ${language}.`
      : "Write the script in English.",
    `Keep it to roughly ${approxWords} words (about ${approxSeconds} seconds spoken).`,
  ].join(" ");

  const client = getClient();
  const message = await client.messages.create({
    model: "claude-opus-4-8",
    max_tokens: 2000,
    thinking: { type: "adaptive" },
    output_config: { effort: "medium" },
    system,
    messages: [{ role: "user", content: `Topic: ${topic}` }],
  });

  // Concatenate the text blocks; adaptive thinking blocks carry no visible text.
  const script = message.content
    .filter((block): block is Anthropic.TextBlock => block.type === "text")
    .map((block) => block.text)
    .join("")
    .trim();

  if (!script) throw new Error("Script generation returned no text");
  return script;
}
