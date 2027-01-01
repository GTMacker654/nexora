-- Nexora — schéma initial Supabase
-- À exécuter dans Supabase > SQL Editor, après création du projet.
-- Important : ne jamais placer la clé service_role dans le code du site.

create extension if not exists pgcrypto;

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  username text unique,
  display_name text,
  bio text not null default '',
  avatar_url text,
  role text not null default 'user' check (role in ('user','admin')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.suggestions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  title text not null check (char_length(title) between 2 and 100),
  description text not null check (char_length(description) between 5 and 2000),
  status text not null default 'pending' check (status in ('pending','published','rejected')),
  created_at timestamptz not null default now()
);

create table if not exists public.posts (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  title text not null check (char_length(title) between 2 and 120),
  body text not null check (char_length(body) between 2 and 5000),
  status text not null default 'pending' check (status in ('pending','published','rejected')),
  created_at timestamptz not null default now()
);

create or replace function public.is_nexora_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1 from public.profiles
    where id = (select auth.uid()) and role = 'admin'
  );
$$;

-- Création automatique d'un profil après inscription.
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (id, username, display_name)
  values (
    new.id,
    'user_' || substr(replace(new.id::text, '-', ''), 1, 12),
    coalesce(new.raw_user_meta_data->>'name', new.raw_user_meta_data->>'full_name', 'Nouveau membre')
  )
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created_nexora on auth.users;
create trigger on_auth_user_created_nexora
after insert on auth.users
for each row execute procedure public.handle_new_user();

-- Empêche un membre de se donner lui-même le rôle administrateur.
create or replace function public.prevent_self_role_change()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  if auth.uid() is not null and new.role is distinct from old.role then
    raise exception 'Profile role cannot be changed by the account owner';
  end if;
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists protect_nexora_profile_role on public.profiles;
create trigger protect_nexora_profile_role
before update on public.profiles
for each row execute procedure public.prevent_self_role_change();

alter table public.profiles enable row level security;
alter table public.suggestions enable row level security;
alter table public.posts enable row level security;

-- Profils : champs publics non sensibles uniquement. Aucun email n'est stocké ici.
drop policy if exists "Public can view profiles" on public.profiles;
create policy "Public can view profiles" on public.profiles
for select using (true);
drop policy if exists "Users can update own profile" on public.profiles;
create policy "Users can update own profile" on public.profiles
for update to authenticated
using (id = (select auth.uid()))
with check (id = (select auth.uid()));

-- Suggestions : un membre ne voit que les siennes ; l'administrateur peut tout gérer.
drop policy if exists "Users can create own suggestions" on public.suggestions;
create policy "Users can create own suggestions" on public.suggestions
for insert to authenticated
with check (user_id = (select auth.uid()) and status = 'pending');
drop policy if exists "Users and admins can read suggestions" on public.suggestions;
create policy "Users and admins can read suggestions" on public.suggestions
for select to authenticated
using (user_id = (select auth.uid()) or public.is_nexora_admin());
drop policy if exists "Admins can update suggestions" on public.suggestions;
create policy "Admins can update suggestions" on public.suggestions
for update to authenticated
using (public.is_nexora_admin())
with check (public.is_nexora_admin());

-- Publications : visibles publiquement après validation ; l'auteur voit aussi les siennes.
drop policy if exists "Users can create pending posts" on public.posts;
create policy "Users can create pending posts" on public.posts
for insert to authenticated
with check (user_id = (select auth.uid()) and status = 'pending');
drop policy if exists "Published posts and own posts are readable" on public.posts;
create policy "Published posts and own posts are readable" on public.posts
for select
using (status = 'published' or user_id = (select auth.uid()) or public.is_nexora_admin());
drop policy if exists "Admins can update posts" on public.posts;
create policy "Admins can update posts" on public.posts
for update to authenticated
using (public.is_nexora_admin())
with check (public.is_nexora_admin());

-- Index pour les listes de modération et de publications.
create index if not exists suggestions_status_created_idx on public.suggestions(status, created_at desc);
create index if not exists posts_status_created_idx on public.posts(status, created_at desc);

-- APRÈS avoir créé ton compte, attribue le rôle admin depuis le SQL Editor :
-- update public.profiles set role = 'admin' where id = 'UUID_DE_TON_COMPTE';
-- Récupère l'UUID dans Authentication > Users. Ne laisse pas cette ligne avec un UUID fictif.
