-- A user may update their own profile details but cannot self-promote to Premium.
revoke update on table public.profiles from authenticated;
grant update (full_name, avatar_url, updated_at) on public.profiles to authenticated;
