// Languages offered in the studio generator. `name` is fed to Claude ("write
// in Spanish"); `code` is the ISO 639-1 hint passed to ElevenLabs. The
// multilingual voice model also auto-detects from the script text, so `code`
// is a nudge, not a hard requirement.
export type GenLanguage = {
  code: string;
  name: string;
  flag: string;
};

export const GEN_LANGUAGES: GenLanguage[] = [
  { code: "en", name: "English", flag: "🇬🇧" },
  { code: "es", name: "Spanish", flag: "🇪🇸" },
  { code: "fr", name: "French", flag: "🇫🇷" },
  { code: "de", name: "German", flag: "🇩🇪" },
  { code: "pt", name: "Portuguese", flag: "🇵🇹" },
  { code: "it", name: "Italian", flag: "🇮🇹" },
  { code: "hi", name: "Hindi", flag: "🇮🇳" },
  { code: "ar", name: "Arabic", flag: "🇸🇦" },
  { code: "zh", name: "Mandarin", flag: "🇨🇳" },
  { code: "ja", name: "Japanese", flag: "🇯🇵" },
  { code: "ko", name: "Korean", flag: "🇰🇷" },
  { code: "ru", name: "Russian", flag: "🇷🇺" },
  { code: "tr", name: "Turkish", flag: "🇹🇷" },
  { code: "nl", name: "Dutch", flag: "🇳🇱" },
  { code: "pl", name: "Polish", flag: "🇵🇱" },
  { code: "id", name: "Indonesian", flag: "🇮🇩" },
];

export function languageName(code: string): string | undefined {
  return GEN_LANGUAGES.find((l) => l.code === code)?.name;
}
