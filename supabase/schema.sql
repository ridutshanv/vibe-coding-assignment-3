-- ShiftSync — Supabase / Postgres schema
-- Run this in the Supabase SQL Editor (see docs/assignment-03-fullstack/deployment-guide.md).
-- Safe to re-run: it drops and recreates the ShiftSync tables.

-- Extensions ---------------------------------------------------------------
create extension if not exists "pgcrypto";  -- for gen_random_uuid()

-- Clean slate (child tables first) ----------------------------------------
drop table if exists swap_requests cascade;
drop table if exists availability cascade;
drop table if exists shifts cascade;
drop table if exists workers cascade;
drop table if exists businesses cascade;

-- Businesses ---------------------------------------------------------------
create table businesses (
    id          uuid primary key default gen_random_uuid(),
    name        text not null,
    type        text,
    timezone    text default 'Australia/Sydney',
    created_at  timestamptz not null default now()
);

-- Workers ------------------------------------------------------------------
-- Data minimisation: we only store name, mobile, role and max_hours.
create table workers (
    id            uuid primary key default gen_random_uuid(),
    business_id   uuid references businesses(id) on delete cascade,
    name          text not null,
    mobile        text not null,
    role          text,
    max_hours     int  default 38,
    consent_given boolean not null default false,
    consent_at    timestamptz,
    created_at    timestamptz not null default now()
);

-- Shifts -------------------------------------------------------------------
create table shifts (
    id                 uuid primary key default gen_random_uuid(),
    business_id        uuid references businesses(id) on delete cascade,
    shift_date         date not null,
    start_time         time not null,
    end_time           time not null,
    role               text,
    assigned_worker_id uuid references workers(id) on delete set null,
    status             text not null default 'draft'
                       check (status in ('draft', 'published', 'swap_requested')),
    notes              text,
    created_at         timestamptz not null default now()
);

-- Availability -------------------------------------------------------------
create table availability (
    id          uuid primary key default gen_random_uuid(),
    worker_id   uuid references workers(id) on delete cascade,
    day_of_week text not null
                check (day_of_week in ('Mon','Tue','Wed','Thu','Fri','Sat','Sun')),
    available   boolean not null default true,
    unique (worker_id, day_of_week)
);

-- Swap requests ------------------------------------------------------------
create table swap_requests (
    id           uuid primary key default gen_random_uuid(),
    shift_id     uuid references shifts(id) on delete cascade,
    requester_id uuid references workers(id) on delete cascade,
    reason       text,
    status       text not null default 'pending'
                 check (status in ('pending', 'approved', 'rejected')),
    created_at   timestamptz not null default now()
);

-- Indexes ------------------------------------------------------------------
create index idx_workers_business on workers(business_id);
create index idx_shifts_business  on shifts(business_id);
create index idx_shifts_date      on shifts(shift_date);
create index idx_availability_worker on availability(worker_id);
create index idx_swaps_shift      on swap_requests(shift_id);

-- Seed data ----------------------------------------------------------------
-- A demo business with a couple of workers and a partly-published roster so
-- the calendar grid looks alive immediately.
insert into businesses (id, name, type, timezone)
values ('11111111-1111-1111-1111-111111111111', 'The Corner Cafe', 'Cafe', 'Australia/Sydney');

insert into workers (id, business_id, name, mobile, role, max_hours, consent_given, consent_at)
values
  ('22222222-2222-2222-2222-222222222222', '11111111-1111-1111-1111-111111111111',
   'Alex Taylor', '0412 345 678', 'Barista', 25, true, now()),
  ('33333333-3333-3333-3333-333333333333', '11111111-1111-1111-1111-111111111111',
   'Sam Nguyen', '0498 765 432', 'Floor', 30, true, now());

insert into shifts (business_id, shift_date, start_time, end_time, role, assigned_worker_id, status)
values
  ('11111111-1111-1111-1111-111111111111', current_date,                '07:00', '12:00', 'Barista',
   '22222222-2222-2222-2222-222222222222', 'published'),
  ('11111111-1111-1111-1111-111111111111', current_date + 1,            '12:00', '17:00', 'Floor',
   '33333333-3333-3333-3333-333333333333', 'published'),
  ('11111111-1111-1111-1111-111111111111', current_date + 2,            '08:00', '14:00', 'Barista',
   null, 'draft');

insert into availability (worker_id, day_of_week, available)
values
  ('22222222-2222-2222-2222-222222222222', 'Mon', true),
  ('22222222-2222-2222-2222-222222222222', 'Tue', true),
  ('22222222-2222-2222-2222-222222222222', 'Wed', false),
  ('33333333-3333-3333-3333-333333333333', 'Thu', true),
  ('33333333-3333-3333-3333-333333333333', 'Fri', true);
