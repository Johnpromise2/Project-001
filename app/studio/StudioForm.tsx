"use client";

import { useCallback, useEffect, useState } from "react";
import { GEN_LANGUAGES } from "@/lib/ai/languages";

type Avatar = { id: string; name: string; previewImageUrl: string | null };
type Voice = { voiceId: string; name: string };
type Format = "interview" | "podcast" | "storytelling" | "news";

const FORMATS: { value: Format; label: string }[] = [
  { value: "interview", label: "Interview" },
  { value: "podcast", label: "Podcast" },
  { value: "storytelling", label: "Storytelling" },
  { value: "news", label: "News Report" },
];

type GenerationState =
  | { phase: "idle" }
  | { phase: "starting" }
  | { phase: "polling"; videoId: string }
  | { phase: "done"; videoUrl: string }
  | { phase: "error"; message: string };

export function StudioForm() {
  const [avatars, setAvatars] = useState<Avatar[]>([]);
  const [voices, setVoices] = useState<Voice[]>([]);
  const [avatarId, setAvatarId] = useState("");
  const [voiceId, setVoiceId] = useState("");
  const [format, setFormat] = useState<Format>("news");
  const [languageCode, setLanguageCode] = useState("en");
  const [topic, setTopic] = useState("");
  const [script, setScript] = useState(
    "Good evening. Here's your AI-generated update, brought to you by Qwestai.",
  );
  const [writing, setWriting] = useState(false);
  const [writeError, setWriteError] = useState<string | null>(null);
  const [state, setState] = useState<GenerationState>({ phase: "idle" });
  const [loadError, setLoadError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    Promise.all([
      fetch("/api/avatars").then((r) => r.json()),
      fetch("/api/voices").then((r) => r.json()),
    ])
      .then(([avatarsRes, voicesRes]) => {
        if (cancelled) return;
        if (avatarsRes.error || voicesRes.error) {
          setLoadError(avatarsRes.error ?? voicesRes.error);
          return;
        }
        setAvatars(avatarsRes.avatars ?? []);
        setVoices(voicesRes.voices ?? []);
        if (avatarsRes.avatars?.[0]) setAvatarId(avatarsRes.avatars[0].id);
        if (voicesRes.voices?.[0]) setVoiceId(voicesRes.voices[0].voiceId);
      })
      .catch((err) => !cancelled && setLoadError(err.message));

    return () => {
      cancelled = true;
    };
  }, []);

  const poll = useCallback(async (videoId: string) => {
    const res = await fetch(`/api/generate/${videoId}`);
    const data = await res.json();

    if (data.error) {
      setState({ phase: "error", message: data.error });
      return;
    }
    if (data.status === "completed" && data.videoUrl) {
      setState({ phase: "done", videoUrl: data.videoUrl });
      return;
    }
    if (data.status === "failed") {
      setState({ phase: "error", message: data.failureMessage ?? "Generation failed" });
      return;
    }
    setTimeout(() => poll(videoId), 4000);
  }, []);

  const onGenerate = async () => {
    setState({ phase: "starting" });
    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          script,
          avatarId,
          elevenLabsVoiceId: voiceId,
          format,
          languageCode,
        }),
      });
      const data = await res.json();
      if (data.error) {
        setState({ phase: "error", message: data.error });
        return;
      }
      setState({ phase: "polling", videoId: data.videoId });
      poll(data.videoId);
    } catch (err) {
      setState({
        phase: "error",
        message: err instanceof Error ? err.message : "Request failed",
      });
    }
  };

  const onWriteScript = async () => {
    setWriteError(null);
    setWriting(true);
    try {
      const res = await fetch("/api/script", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ topic, format, languageCode }),
      });
      const data = await res.json();
      if (data.error) {
        setWriteError(data.error);
        return;
      }
      setScript(data.script);
    } catch (err) {
      setWriteError(err instanceof Error ? err.message : "Request failed");
    } finally {
      setWriting(false);
    }
  };

  const busy = state.phase === "starting" || state.phase === "polling";

  return (
    <div className="mt-8 flex flex-col gap-5">
      {loadError && (
        <p className="rounded-lg border border-red-500/30 bg-red-500/10 p-4 text-sm text-red-300">
          Failed to load avatars/voices: {loadError}
        </p>
      )}

      <label className="flex flex-col gap-1.5 text-sm text-foreground">
        Format
        <select
          className="rounded-lg border border-border bg-surface p-3 text-sm text-foreground"
          value={format}
          onChange={(e) => setFormat(e.target.value as Format)}
        >
          {FORMATS.map((f) => (
            <option key={f.value} value={f.value}>
              {f.label}
            </option>
          ))}
        </select>
        {(format === "podcast" || format === "storytelling") && (
          <span className="text-xs text-subtle">
            Script &amp; voice are tailored to this format. For now it still
            renders with an avatar — faceless / audiogram output is coming soon.
          </span>
        )}
      </label>

      <label className="flex flex-col gap-1.5 text-sm text-foreground">
        Language
        <select
          className="rounded-lg border border-border bg-surface p-3 text-sm text-foreground"
          value={languageCode}
          onChange={(e) => setLanguageCode(e.target.value)}
        >
          {GEN_LANGUAGES.map((l) => (
            <option key={l.code} value={l.code}>
              {l.flag} {l.name}
            </option>
          ))}
        </select>
        <span className="text-xs text-subtle">
          Claude writes the script in this language and the voice speaks it.
        </span>
      </label>

      <div className="flex flex-col gap-1.5 rounded-lg border border-border bg-surface/60 p-3">
        <label className="text-sm text-foreground" htmlFor="topic">
          Topic <span className="text-subtle">— let Claude write the script</span>
        </label>
        <div className="flex gap-2">
          <input
            id="topic"
            className="flex-1 rounded-lg border border-border bg-surface p-3 text-sm text-foreground"
            placeholder="e.g. the latest breakthroughs in solar power"
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
          />
          <button
            type="button"
            disabled={writing || !topic.trim()}
            onClick={onWriteScript}
            className="shrink-0 rounded-lg bg-brand-gradient px-4 py-2 text-sm font-semibold text-white transition-opacity disabled:opacity-50"
          >
            {writing ? "Writing…" : "Write with AI"}
          </button>
        </div>
        {writeError && (
          <p className="text-xs text-red-300">{writeError}</p>
        )}
      </div>

      <label className="flex flex-col gap-1.5 text-sm text-foreground">
        Script
        <textarea
          className="min-h-32 rounded-lg border border-border bg-surface p-3 text-sm text-foreground"
          value={script}
          onChange={(e) => setScript(e.target.value)}
        />
      </label>

      <label className="flex flex-col gap-1.5 text-sm text-foreground">
        Avatar
        <select
          className="rounded-lg border border-border bg-surface p-3 text-sm text-foreground"
          value={avatarId}
          onChange={(e) => setAvatarId(e.target.value)}
        >
          {avatars.map((a) => (
            <option key={a.id} value={a.id}>
              {a.name}
            </option>
          ))}
        </select>
      </label>

      <label className="flex flex-col gap-1.5 text-sm text-foreground">
        Voice (ElevenLabs)
        <select
          className="rounded-lg border border-border bg-surface p-3 text-sm text-foreground"
          value={voiceId}
          onChange={(e) => setVoiceId(e.target.value)}
        >
          {voices.map((v) => (
            <option key={v.voiceId} value={v.voiceId}>
              {v.name}
            </option>
          ))}
        </select>
      </label>

      <button
        type="button"
        disabled={busy || !avatarId || !voiceId || !script.trim()}
        onClick={onGenerate}
        className="inline-flex items-center justify-center gap-2 self-start rounded-full bg-brand-gradient px-6 py-3 text-sm font-semibold text-white shadow-[0_8px_30px_-8px_rgba(240,21,140,0.7)] transition-opacity disabled:opacity-50"
      >
        {busy ? "Generating…" : "Generate video"}
      </button>

      {state.phase === "polling" && (
        <p className="text-sm text-muted">Rendering… this can take a minute or two.</p>
      )}
      {state.phase === "error" && (
        <p className="rounded-lg border border-red-500/30 bg-red-500/10 p-4 text-sm text-red-300">
          {state.message}
        </p>
      )}
      {state.phase === "done" && (
        // eslint-disable-next-line jsx-a11y/media-has-caption
        <video controls className="w-full rounded-lg border border-border" src={state.videoUrl} />
      )}
    </div>
  );
}
