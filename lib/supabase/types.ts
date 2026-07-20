// Hand-written types for the tables we use — no Supabase CLI/project-ref
// codegen wired up yet. Keep in sync with supabase/migrations/0001_init.sql.

export type VideoFormat = "interview" | "podcast" | "storytelling" | "news";
export type VideoStatus = "processing" | "completed" | "failed";

export type VideoRow = {
  id: string;
  user_id: string;
  format: VideoFormat;
  script: string;
  avatar_id: string | null;
  voice_id: string | null;
  heygen_video_id: string;
  status: VideoStatus;
  video_url: string | null;
  failure_message: string | null;
  created_at: string;
};

export type Database = {
  public: {
    Tables: {
      videos: {
        Row: VideoRow;
        Insert: Partial<VideoRow> &
          Pick<VideoRow, "format" | "script" | "heygen_video_id">;
        Update: Partial<VideoRow>;
        Relationships: [];
      };
    };
    Views: Record<string, never>;
    Functions: Record<string, never>;
    Enums: Record<string, never>;
    CompositeTypes: Record<string, never>;
  };
};
