-- La Carte : base des avis de JT et ER (Supabase, offre gratuite).
-- À coller dans Supabase > SQL Editor, APRÈS avoir remplacé les deux codes tout en bas.
-- Lecture publique des avis ; écriture seulement via save_review(), qui vérifie le code.

create extension if not exists pgcrypto with schema extensions;

-- Codes personnels (hachés). Aucune politique RLS : table invisible depuis le site.
create table if not exists public.authors (
  author    text primary key check (author in ('JT', 'ER')),
  code_hash text not null
);
alter table public.authors enable row level security;

-- Avis : une ligne par restaurant et par personne.
create table if not exists public.reviews (
  restaurant_id text not null check (char_length(restaurant_id) <= 120),
  author        text not null check (author in ('JT', 'ER')),
  stars         smallint check (stars between 1 and 5),
  status        text check (status in ('favori', 'teste', 'envie', 'eviter')),
  note          text check (char_length(note) <= 2000),
  updated_at    timestamptz not null default now(),
  primary key (restaurant_id, author)
);
alter table public.reviews enable row level security;

drop policy if exists "lecture publique" on public.reviews;
create policy "lecture publique" on public.reviews for select to anon, authenticated using (true);
-- Pas de politique insert / update / delete : le site écrit seulement par save_review().

create or replace function public.check_code(p_author text, p_code text)
returns boolean
language sql
stable
security definer
set search_path = public, extensions
as $$
  select exists (
    select 1 from public.authors
    where author = p_author and code_hash = extensions.crypt(p_code, code_hash)
  );
$$;

create or replace function public.save_review(
  p_author text,
  p_code text,
  p_restaurant_id text,
  p_stars smallint,
  p_status text,
  p_note text
)
returns public.reviews
language plpgsql
security definer
set search_path = public, extensions
as $$
declare
  r public.reviews;
begin
  if not public.check_code(p_author, p_code) then
    raise exception 'code invalide' using errcode = '28000';
  end if;

  if p_stars is null and p_status is null and coalesce(btrim(p_note), '') = '' then
    delete from public.reviews where restaurant_id = p_restaurant_id and author = p_author;
    return null;
  end if;

  insert into public.reviews (restaurant_id, author, stars, status, note, updated_at)
  values (p_restaurant_id, p_author, p_stars, p_status, nullif(btrim(p_note), ''), now())
  on conflict (restaurant_id, author) do update
    set stars = excluded.stars,
        status = excluded.status,
        note = excluded.note,
        updated_at = now()
  returning * into r;
  return r;
end;
$$;

revoke all on function public.check_code(text, text) from public;
revoke all on function public.save_review(text, text, text, smallint, text, text) from public;
grant execute on function public.check_code(text, text) to anon, authenticated;
grant execute on function public.save_review(text, text, text, smallint, text, text) to anon, authenticated;

-- Codes : remplacer les deux valeurs (au moins 12 caractères, par ex. trois mots), puis exécuter.
-- Pour changer un code plus tard, relancer seulement ce bloc.
insert into public.authors (author, code_hash) values
  ('JT', extensions.crypt('REMPLACER-CODE-JT', extensions.gen_salt('bf'))),
  ('ER', extensions.crypt('REMPLACER-CODE-ER', extensions.gen_salt('bf')))
on conflict (author) do update set code_hash = excluded.code_hash;
