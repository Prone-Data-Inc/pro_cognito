-- Run once in Supabase: SQL Editor > New query > paste > Run.
-- Row Level Security is on with no policies, so only the server (service role key) can read or write.

create table if not exists waitlist_businesses (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  business_name text not null,
  contact_name text not null,
  sector text not null,
  company_size text not null,
  budget_range text not null,
  city text not null,
  country text not null,
  phone text not null unique,
  email text
);

create table if not exists waitlist_users (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  name text not null,
  profession text not null,
  status_views text not null,
  age_range text not null,
  city text not null,
  country text not null,
  phone text not null unique
);

-- Language the person signed up in ('en' or 'fr'), so you can contact them in it.
alter table waitlist_businesses add column if not exists language text not null default 'en';
alter table waitlist_users add column if not exists language text not null default 'en';

create table if not exists otp_codes (
  id bigint generated always as identity primary key,
  created_at timestamptz not null default now(),
  phone text not null,
  ip_hash text not null,
  code_hash text not null,
  attempts int not null default 0
);
create index if not exists otp_codes_phone_idx on otp_codes (phone, created_at);
create index if not exists otp_codes_ip_idx on otp_codes (ip_hash);

alter table waitlist_businesses enable row level security;
alter table waitlist_users enable row level security;
alter table otp_codes enable row level security;

-- One phone number gets one place on the list: as a business or as a person, never both.
create or replace function phone_is_registered(p_phone text)
returns boolean language sql stable as $$
  select exists (select 1 from waitlist_businesses where phone = p_phone)
      or exists (select 1 from waitlist_users where phone = p_phone)
$$;

create or replace function refuse_registered_phone()
returns trigger language plpgsql as $$
begin
  perform pg_advisory_xact_lock(hashtext(new.phone)); -- two sign-ups at once cannot both pass
  if phone_is_registered(new.phone) then
    raise unique_violation using message = 'phone already registered';
  end if;
  return new;
end $$;

drop trigger if exists one_place_per_phone on waitlist_businesses;
create trigger one_place_per_phone before insert on waitlist_businesses
  for each row execute function refuse_registered_phone();
drop trigger if exists one_place_per_phone on waitlist_users;
create trigger one_place_per_phone before insert on waitlist_users
  for each row execute function refuse_registered_phone();

-- Records a new code unless the number is already registered or a rate limit is hit. The lock stops parallel requests slipping past the limits.
drop function if exists request_otp(text, text, text, int); -- earlier version
create or replace function request_otp(
  p_phone text, p_ip_hash text, p_code_hash text, p_phone_limit int, p_ip_limit int, p_daily_limit int
)
returns text language plpgsql as $$
begin
  perform pg_advisory_xact_lock(hashtext('request_otp'));
  delete from otp_codes where created_at < now() - interval '24 hours';

  -- No code is sent, so a registered number never costs anything again.
  if phone_is_registered(p_phone) then return 'registered'; end if;

  if exists (select 1 from otp_codes where phone = p_phone and created_at > now() - interval '60 seconds') then
    return 'cooldown';
  end if;
  -- Only the last 24 hours are left in the table, so these are daily limits.
  if (select count(*) from otp_codes where phone = p_phone) >= p_phone_limit then return 'phone_limit'; end if;
  if (select count(*) from otp_codes where ip_hash = p_ip_hash) >= p_ip_limit then return 'ip_limit'; end if;
  if (select count(*) from otp_codes) >= p_daily_limit then return 'daily_limit'; end if;

  insert into otp_codes (phone, ip_hash, code_hash) values (p_phone, p_ip_hash, p_code_hash);
  return 'ok';
end $$;

-- Checks the latest code: valid for 10 minutes and at most 5 guesses.
create or replace function verify_otp(p_phone text, p_code_hash text)
returns boolean language plpgsql as $$
declare
  stored text;
begin
  update otp_codes set attempts = attempts + 1
  where id = (
      select id from otp_codes
      where phone = p_phone and created_at > now() - interval '10 minutes'
      order by id desc limit 1
    )
    and attempts < 5
  returning code_hash into stored;

  return coalesce(stored = p_code_hash, false);
end $$;

revoke all on waitlist_businesses, waitlist_users, otp_codes from anon, authenticated;
revoke execute on function request_otp(text, text, text, int, int, int), verify_otp(text, text) from public, anon, authenticated;
revoke execute on function phone_is_registered(text) from public, anon, authenticated;
grant execute on function phone_is_registered(text) to service_role;
grant all on waitlist_businesses, waitlist_users, otp_codes to service_role;
grant execute on function request_otp(text, text, text, int, int, int), verify_otp(text, text) to service_role;
