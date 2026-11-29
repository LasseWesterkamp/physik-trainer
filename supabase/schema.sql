-- Physik-Trainer: Tabellen für den Fortschritts-Sync
-- Alle Namen sind mit „physik_“ bzw. „pt_“ versehen, damit das Skript auch in einem bestehenden
-- Supabase-Projekt laufen kann, ohne vorhandene Tabellen zu berühren.
-- Im Supabase-Dashboard unter „SQL Editor“ → „New query“ komplett einfügen und „Run“ klicken.

-- Fortschritt: eine Zeile pro Lern-Element (und pro Lerntag: item_id = '_day:JJJJ-MM-TT')
create table if not exists public.physik_progress (
  user_id    uuid        not null default auth.uid() references auth.users (id) on delete cascade,
  item_id    text        not null,
  data       jsonb       not null,
  updated_at timestamptz not null,               -- Zeitpunkt der Änderung auf dem Gerät (für last-write-wins)
  synced_at  timestamptz not null default now(), -- Zeitpunkt der Ankunft auf dem Server (für den Abruf)
  primary key (user_id, item_id)
);
create index if not exists physik_progress_user_synced on public.physik_progress (user_id, synced_at);

-- Einstellungen (Niveau, Design …): eine Zeile pro Nutzer
create table if not exists public.physik_settings (
  user_id    uuid        primary key default auth.uid() references auth.users (id) on delete cascade,
  data       jsonb       not null,
  updated_at timestamptz not null,
  synced_at  timestamptz not null default now()
);

-- Last-write-wins: eine ältere Änderung überschreibt nie eine neuere
create or replace function public.pt_last_write_wins()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  if tg_op = 'UPDATE' and new.updated_at < old.updated_at then
    return old;
  end if;
  new.synced_at := now();
  return new;
end;
$$;

drop trigger if exists physik_progress_lww on public.physik_progress;
create trigger physik_progress_lww before insert or update on public.physik_progress
  for each row execute function public.pt_last_write_wins();

drop trigger if exists physik_settings_lww on public.physik_settings;
create trigger physik_settings_lww before insert or update on public.physik_settings
  for each row execute function public.pt_last_write_wins();

-- Row Level Security: jeder sieht und ändert nur seine eigenen Zeilen
alter table public.physik_progress enable row level security;
alter table public.physik_settings enable row level security;

drop policy if exists "physik_progress_own" on public.physik_progress;
create policy "physik_progress_own" on public.physik_progress
  for all to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);

drop policy if exists "physik_settings_own" on public.physik_settings;
create policy "physik_settings_own" on public.physik_settings
  for all to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);

grant select, insert, update, delete on public.physik_progress to authenticated;
grant select, insert, update, delete on public.physik_settings to authenticated;
