-- Run this once in the Supabase SQL Editor (or via `supabase db push` if you
-- wire up the CLI later). Creates the videos table with row-level security
-- so each user can only see/modify their own generations.

create table if not exists public.videos (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  format text not null check (format in ('interview', 'podcast', 'storytelling', 'news')),
  script text not null,
  avatar_id text,
  voice_id text,
  heygen_video_id text not null unique,
  status text not null default 'processing' check (status in ('processing', 'completed', 'failed')),
  video_url text,
  failure_message text,
  created_at timestamptz not null default now()
);

alter table public.videos enable row level security;

create policy "Users can view their own videos"
  on public.videos for select
  using (auth.uid() = user_id);

create policy "Users can insert their own videos"
  on public.videos for insert
  with check (auth.uid() = user_id);

create policy "Users can update their own videos"
  on public.videos for update
  using (auth.uid() = user_id);

create index if not exists videos_user_id_created_at_idx
  on public.videos (user_id, created_at desc);