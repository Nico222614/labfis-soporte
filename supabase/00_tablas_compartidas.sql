-- ============================================================================
-- SIGELAB — ESQUEMA COMPARTIDO (TABLAS MAESTRAS)
-- ============================================================================

-- 1. TABLA DE PERFILES
create table if not exists public.perfiles (
  id uuid primary key references auth.users(id) on delete cascade,
  nombre text not null check (char_length(trim(nombre)) >= 3),
  correo text not null unique,
  codigo_institucional text unique,
  rol text not null default 'estudiante'
    check (rol in ('estudiante', 'docente', 'tecnico', 'admin')),
  created_at timestamptz not null default now()
);

alter table public.perfiles enable row level security;

revoke all on table public.perfiles from anon;
grant select, insert, update on table public.perfiles to authenticated;

drop policy if exists "perfiles_read_own" on public.perfiles;
create policy "perfiles_read_own" on public.perfiles
for select to authenticated using ((select auth.uid()) = id);

drop policy if exists "perfiles_insert_own" on public.perfiles;
create policy "perfiles_insert_own" on public.perfiles
for insert to authenticated with check ((select auth.uid()) = id);

drop policy if exists "perfiles_update_own" on public.perfiles;
create policy "perfiles_update_own" on public.perfiles
for update to authenticated using ((select auth.uid()) = id);


-- 2. CATÁLOGO DE LABORATORIOS Y AULAS
create table if not exists public.laboratorios (
  id uuid primary key default gen_random_uuid(),
  codigo text not null unique,
  nombre text not null,
  ubicacion text not null default 'Edificio E20 - FIS',
  capacidad integer not null default 30 check (capacidad > 0),
  estado text not null default 'Disponible'
    check (estado in ('Disponible', 'En mantenimiento', 'Cerrado')),
  created_at timestamptz not null default now()
);

alter table public.laboratorios enable row level security;

-- Lectura abierta (incluye anon para el módulo de reporte anónimo de daños - Grupo 5)
grant select on table public.laboratorios to anon, authenticated;

drop policy if exists "laboratorios_read_all" on public.laboratorios;
create policy "laboratorios_read_all" on public.laboratorios
for select to anon, authenticated using (true);


-- 3. CATÁLOGO DE EQUIPOS Y RECURSOS
create table if not exists public.equipos (
  id uuid primary key default gen_random_uuid(),
  codigo_inventario text not null unique,
  nombre text not null,
  tipo text not null
    check (tipo in ('Computadora', 'Proyector', 'Laptop', 'Cable/Adaptador', 'Periférico', 'Otro')),
  laboratorio_id uuid references public.laboratorios(id) on delete set null,
  estado text not null default 'Operativo'
    check (estado in ('Operativo', 'Prestado', 'Dañado', 'En reparación', 'Baja')),
  created_at timestamptz not null default now()
);

alter table public.equipos enable row level security;

grant select on table public.equipos to anon, authenticated;

drop policy if exists "equipos_read_all" on public.equipos;
create policy "equipos_read_all" on public.equipos
for select to anon, authenticated using (true);


-- ============================================================================
-- DATASET INICIAl
-- ============================================================================
insert into public.laboratorios (codigo, nombre, ubicacion) values
  ('E20/P3/01',   'Aula E20/P3/01',            'Edificio E20 - Piso 3'),
  ('E20/P3/02',   'Aula E20/P3/02',            'Edificio E20 - Piso 3'),
  ('E20/P3/03',   'Aula E20/P3/03',            'Edificio E20 - Piso 3'),
  ('E20/P3/04',   'Aula E20/P3/04',            'Edificio E20 - Piso 3'),
  ('E20/P3/05',   'Aula E20/P3/05',            'Edificio E20 - Piso 3'),
  ('E20/P3/06',   'Aula E20/P3/06',            'Edificio E20 - Piso 3'),
  ('E20/P3/07',   'Aula E20/P3/07',            'Edificio E20 - Piso 3'),
  ('E20/P3/08',   'Aula E20/P3/08',            'Edificio E20 - Piso 3'),
  ('E20/P3/09',   'Aula E20/P3/09',            'Edificio E20 - Piso 3'),
  ('LAB-FIS-P3',  'LABORATORIO FIS (PISO 3)',  'Edificio E20 - Piso 3'),

  ('E20/P4/01',   'Aula E20/P4/01',            'Edificio E20 - Piso 4'),
  ('E20/P4/02',   'Aula E20/P4/02',            'Edificio E20 - Piso 4'),
  ('LAB-ADA',     'LABORATORIO ADA',           'Edificio E20 - Piso 4'),
  ('LAB-TURING',  'LABORATORIO ALAN TURING',   'Edificio E20 - Piso 4'),
  ('LAB-SMART',   'LABORATORIO SMARTLAB',      'Edificio E20 - Piso 4'),
  ('LAB-LUDO',    'LABORATORIO LUDOLAB',       'Edificio E20 - Piso 4'),

  ('E20/P5/01',   'Aula E20/P5/01',            'Edificio E20 - Piso 5'),
  ('E20/P5/02',   'Aula E20/P5/02',            'Edificio E20 - Piso 5'),
  ('E20/P5/03',   'Aula E20/P5/03',            'Edificio E20 - Piso 5'),
  ('E20/P5/04',   'Aula E20/P5/04',            'Edificio E20 - Piso 5'),
  ('E20/P5/05',   'Aula E20/P5/05',            'Edificio E20 - Piso 5'),
  ('E20/P5/06',   'Aula E20/P5/06',            'Edificio E20 - Piso 5'),
  ('E20/P5/07',   'Aula E20/P5/07',            'Edificio E20 - Piso 5'),
  ('E20/P5/08',   'Aula E20/P5/08',            'Edificio E20 - Piso 5'),
  ('E20/P5/09',   'Aula E20/P5/09',            'Edificio E20 - Piso 5')
on conflict (codigo) do nothing;

-- Equipos de ejemplo enlazados a los laboratorios y aulas
insert into public.equipos (codigo_inventario, nombre, tipo, laboratorio_id)
select 'LABFIS-PC-01', 'Estación PC-01', 'Computadora', id from public.laboratorios where codigo = 'LAB-ADA'
on conflict (codigo_inventario) do nothing;

insert into public.equipos (codigo_inventario, nombre, tipo, laboratorio_id)
select 'LABFIS-PC-02', 'Estación PC-02', 'Computadora', id from public.laboratorios where codigo = 'LAB-ADA'
on conflict (codigo_inventario) do nothing;

insert into public.equipos (codigo_inventario, nombre, tipo, laboratorio_id)
select 'LABFIS-PC-03', 'Estación PC-01 SmartLab', 'Computadora', id from public.laboratorios where codigo = 'LAB-SMART'
on conflict (codigo_inventario) do nothing;

insert into public.equipos (codigo_inventario, nombre, tipo, laboratorio_id)
select 'LABFIS-LAP-01', 'Laptop Préstamo #1', 'Laptop', id from public.laboratorios where codigo = 'LAB-TURING'
on conflict (codigo_inventario) do nothing;

insert into public.equipos (codigo_inventario, nombre, tipo, laboratorio_id)
select 'LABFIS-PRY-01', 'Proyector Epson Aula 1', 'Proyector', id from public.laboratorios where codigo = 'E20/P3/01'
on conflict (codigo_inventario) do nothing;