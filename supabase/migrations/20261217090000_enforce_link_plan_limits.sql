-- Enforce Lintro Free/Premium link rules at the database layer.
-- Run with Supabase SQL migrations after confirming the links and profiles tables
-- use links.user_id and profiles.id as their ownership keys.

create or replace function public.enforce_lintro_link_insert_limit()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
declare
    current_plan text;
    owned_links integer;
begin
    -- Anonymous links remain available through the public link generator.
    if new.user_id is null then
        return new;
    end if;

    perform pg_advisory_xact_lock(hashtextextended(new.user_id::text, 0));

    select lower(coalesce(plan, 'free'))
      into current_plan
      from public.profiles
     where id = new.user_id;

    if coalesce(current_plan, 'free') not in ('premium', 'pro', 'paid') then
        select count(*)
          into owned_links
          from public.links
         where user_id = new.user_id;

        if owned_links >= 5 then
            raise exception 'FREE_LINK_LIMIT: El plan Gratis permite hasta 5 enlaces.'
                using errcode = 'check_violation';
        end if;
    end if;

    return new;
end;
$$;

create or replace function public.enforce_lintro_premium_link_edit()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
declare
    current_plan text;
begin
    if new.user_id is null then
        return new;
    end if;

    select lower(coalesce(plan, 'free'))
      into current_plan
      from public.profiles
     where id = new.user_id;

    if coalesce(current_plan, 'free') not in ('premium', 'pro', 'paid') then
        raise exception 'PREMIUM_REQUIRED: Editar enlaces requiere el plan Premium.'
            using errcode = '42501';
    end if;

    return new;
end;
$$;

drop trigger if exists links_enforce_free_limit on public.links;
create trigger links_enforce_free_limit
before insert on public.links
for each row execute function public.enforce_lintro_link_insert_limit();

drop trigger if exists links_enforce_premium_edit on public.links;
create trigger links_enforce_premium_edit
before update on public.links
for each row execute function public.enforce_lintro_premium_link_edit();
