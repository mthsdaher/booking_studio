-- Booking Platform Database Schema (Supabase PostgreSQL)
-- Aligns with PRD v1.0 – November 2025

-- Enable UUID support
create extension if not exists "uuid-ossp";

-- Profiles extend Supabase auth.users
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text unique not null,
  full_name text,
  avatar_url text,
  timezone text default 'America/Sao_Paulo',
  notification_preferences jsonb default jsonb_build_object(
    'email', true,
    'inApp', true,
    'reminderTime', '1h'
  ),
  ai_preferences jsonb default jsonb_build_object(
    'enabled', true,
    'suggestTimes', true,
    'naturalLanguage', true
  ),
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- Appointments managed by authenticated users
create table if not exists public.appointments (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  title text not null,
  description text,
  start_time timestamptz not null,
  end_time timestamptz not null,
  location text,
  type text default 'meeting',
  status text default 'scheduled',
  color text default '#3B82F6',
  created_by_ai boolean default false,
  ai_context jsonb default '{}'::jsonb,
  metadata jsonb default '{}'::jsonb,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- Invites issued for collaborative scheduling
create table if not exists public.invites (
  id uuid primary key default uuid_generate_v4(),
  appointment_id uuid not null references public.appointments(id) on delete cascade,
  email text not null,
  invited_user_id uuid references public.profiles(id) on delete set null,
  status text default 'pending',
  invited_by uuid references public.profiles(id) on delete set null,
  message text,
  responded_at timestamptz,
  created_at timestamptz default now(),
  unique(appointment_id, email)
);

-- Reminders generated automatically or via AI
create table if not exists public.reminders (
  id uuid primary key default uuid_generate_v4(),
  appointment_id uuid not null references public.appointments(id) on delete cascade,
  user_id uuid not null references public.profiles(id) on delete cascade,
  reminder_time timestamptz not null,
  message text,
  channel text default 'email',
  sent boolean default false,
  sent_at timestamptz,
  error text,
  created_at timestamptz default now()
);

-- Change history for auditing and timeline UI
create table if not exists public.appointment_history (
  id uuid primary key default uuid_generate_v4(),
  appointment_id uuid not null references public.appointments(id) on delete cascade,
  user_id uuid not null references public.profiles(id),
  action text not null,
  changes jsonb,
  created_at timestamptz default now()
);

-- AI interactions for analytics and quality tracking
create table if not exists public.ai_interactions (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  interaction_type text not null,
  input text not null,
  output jsonb,
  success boolean default true,
  feedback_rating integer,
  feedback_comment text,
  created_at timestamptz default now()
);

-- Helpful indexes
create index if not exists idx_appointments_user_id on public.appointments(user_id);
create index if not exists idx_appointments_start_time on public.appointments(start_time);
create index if not exists idx_appointments_status on public.appointments(status);
create index if not exists idx_appointments_user_start on public.appointments(user_id, start_time);
create index if not exists idx_invites_appointment_id on public.invites(appointment_id);
create index if not exists idx_invites_email on public.invites(email);
create index if not exists idx_invites_user_id on public.invites(invited_user_id);
create index if not exists idx_reminders_appointment_id on public.reminders(appointment_id);
create index if not exists idx_reminders_user_id on public.reminders(user_id);
create index if not exists idx_reminders_time_sent on public.reminders(reminder_time) where not sent;

-- Update updated_at automatically
create or replace function public.update_updated_at_column()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

drop trigger if exists update_profiles_updated_at on public.profiles;
create trigger update_profiles_updated_at
  before update on public.profiles
  for each row execute function public.update_updated_at_column();

drop trigger if exists update_appointments_updated_at on public.appointments;
create trigger update_appointments_updated_at
  before update on public.appointments
  for each row execute function public.update_updated_at_column();

-- Default reminder generation from notification preferences
create or replace function public.create_default_reminder()
returns trigger as $$
declare
  user_prefs jsonb;
  reminder_minutes integer := 60;
begin
  select notification_preferences into user_prefs
  from public.profiles
  where id = new.user_id;

  if coalesce((user_prefs->>'email')::boolean, false)
     or coalesce((user_prefs->>'inApp')::boolean, false) then
    insert into public.reminders (appointment_id, user_id, reminder_time, channel)
    values (
      new.id,
      new.user_id,
      new.start_time - (reminder_minutes || ' minutes')::interval,
      case
        when (user_prefs->>'email')::boolean and (user_prefs->>'inApp')::boolean then 'both'
        when (user_prefs->>'email')::boolean then 'email'
        else 'inApp'
      end
    );
  end if;

  return new;
end;
$$ language plpgsql;

drop trigger if exists create_appointment_reminder on public.appointments;
create trigger create_appointment_reminder
  after insert on public.appointments
  for each row execute function public.create_default_reminder();

-- Log appointment lifecycle
create or replace function public.log_appointment_changes()
returns trigger as $$
begin
  if tg_op = 'INSERT' then
    insert into public.appointment_history (appointment_id, user_id, action, changes)
    values (new.id, new.user_id, 'created', to_jsonb(new));
  elsif tg_op = 'UPDATE' then
    insert into public.appointment_history (appointment_id, user_id, action, changes)
    values (
      new.id,
      new.user_id,
      case
        when new.status = 'cancelled' then 'cancelled'
        when old.start_time != new.start_time or old.end_time != new.end_time then 'rescheduled'
        else 'updated'
      end,
      jsonb_build_object('old', to_jsonb(old), 'new', to_jsonb(new))
    );
  end if;
  return new;
end;
$$ language plpgsql;

drop trigger if exists log_appointment_changes_trigger on public.appointments;
create trigger log_appointment_changes_trigger
  after insert or update on public.appointments
  for each row execute function public.log_appointment_changes();

-- Row Level Security policies
alter table public.profiles enable row level security;
alter table public.appointments enable row level security;
alter table public.invites enable row level security;
alter table public.reminders enable row level security;
alter table public.appointment_history enable row level security;
alter table public.ai_interactions enable row level security;

drop policy if exists "Profiles are self accessible" on public.profiles;
create policy "Profiles are self accessible"
  on public.profiles for select
  using (auth.uid() = id);

drop policy if exists "Profiles self update" on public.profiles;
create policy "Profiles self update"
  on public.profiles for update
  using (auth.uid() = id);

drop policy if exists "Appointments owned by user" on public.appointments;
create policy "Appointments owned by user"
  on public.appointments for select
  using (auth.uid() = user_id);

drop policy if exists "Appointments invite visibility" on public.appointments;
create policy "Appointments invite visibility"
  on public.appointments for select
  using (
    exists (
      select 1
      from public.invites
      where invites.appointment_id = appointments.id
        and (invites.email = auth.email() or invites.invited_user_id = auth.uid())
    )
  );

drop policy if exists "Appointments insert by owner" on public.appointments;
create policy "Appointments insert by owner"
  on public.appointments for insert
  with check (auth.uid() = user_id);

drop policy if exists "Appointments update by owner" on public.appointments;
create policy "Appointments update by owner"
  on public.appointments for update
  using (auth.uid() = user_id);

drop policy if exists "Appointments delete by owner" on public.appointments;
create policy "Appointments delete by owner"
  on public.appointments for delete
  using (auth.uid() = user_id);

drop policy if exists "Invites visible to stakeholders" on public.invites;
create policy "Invites visible to stakeholders"
  on public.invites for select
  using (
    exists (
      select 1
      from public.appointments
      where appointments.id = invites.appointment_id
        and appointments.user_id = auth.uid()
    )
    or invites.email = auth.email()
    or invites.invited_user_id = auth.uid()
  );

drop policy if exists "Invites creation by organizer" on public.invites;
create policy "Invites creation by organizer"
  on public.invites for insert
  with check (
    exists (
      select 1
      from public.appointments
      where appointments.id = appointment_id
        and appointments.user_id = auth.uid()
    )
  );

drop policy if exists "Invites response by guest" on public.invites;
create policy "Invites response by guest"
  on public.invites for update
  using (
    invites.email = auth.email()
    or invites.invited_user_id = auth.uid()
  )
  with check (
    invites.email = auth.email()
    or invites.invited_user_id = auth.uid()
  );

drop policy if exists "Reminders visible to owner" on public.reminders;
create policy "Reminders visible to owner"
  on public.reminders for select
  using (auth.uid() = user_id);

drop policy if exists "Reminders insert by owner" on public.reminders;
create policy "Reminders insert by owner"
  on public.reminders for insert
  with check (
    auth.uid() = user_id
    and exists (
      select 1 from public.appointments
      where appointments.id = appointment_id
        and appointments.user_id = auth.uid()
    )
  );

drop policy if exists "Appointment history visibility" on public.appointment_history;
create policy "Appointment history visibility"
  on public.appointment_history for select
  using (
    exists (
      select 1
      from public.appointments
      where appointments.id = appointment_history.appointment_id
        and appointments.user_id = auth.uid()
    )
  );

drop policy if exists "AI interactions owned by user" on public.ai_interactions;
create policy "AI interactions owned by user"
  on public.ai_interactions for select
  using (auth.uid() = user_id);

drop policy if exists "AI interactions insert by user" on public.ai_interactions;
create policy "AI interactions insert by user"
  on public.ai_interactions for insert
  with check (auth.uid() = user_id);

