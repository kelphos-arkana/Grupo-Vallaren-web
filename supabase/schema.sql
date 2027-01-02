-- Grupo Vallaren: esquema inicial seguro para Supabase.
-- Ejecutar en SQL Editor DESPUÉS de crear el proyecto.
-- No se crean cuentas de clientes. El primer administrador se invita desde
-- Authentication > Users y su app_metadata.role debe establecerse como "admin"
-- desde un entorno de confianza (nunca desde el navegador).

create extension if not exists pgcrypto;

create or replace function public.is_vallaren_admin()
returns boolean
language sql
stable
as $$
  select coalesce((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin', false);
$$;

create table if not exists public.categories (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  slug text not null unique,
  description text not null default '',
  sort_order integer not null default 0,
  is_published boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.products (
  id uuid primary key default gen_random_uuid(),
  category_id uuid references public.categories(id) on delete set null,
  name text not null,
  slug text not null unique,
  short_description text not null default '',
  description text not null default '',
  image_path text,
  is_published boolean not null default false,
  sort_order integer not null default 0,
  internal_cost numeric(12,2),
  internal_price numeric(12,2),
  internal_notes text not null default '',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.requests (
  id uuid primary key default gen_random_uuid(),
  product_name text not null,
  sector text not null default '',
  quantity text not null default '',
  unit text not null default '',
  specifications text not null default '',
  delivery_location text not null default '',
  contact_name text not null,
  company text not null default '',
  email text not null,
  phone text not null default '',
  status text not null default 'new'
    check (status in ('new','reviewing','quoted','won','closed')),
  admin_notes text not null default '',
  created_at timestamptz not null default now()
);

create table if not exists public.quotes (
  id uuid primary key default gen_random_uuid(),
  request_id uuid references public.requests(id) on delete set null,
  reference text unique,
  amount numeric(12,2),
  currency text not null default 'MXN',
  status text not null default 'draft'
    check (status in ('draft','sent','accepted','rejected','expired')),
  valid_until date,
  notes text not null default '',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.categories enable row level security;
alter table public.products enable row level security;
alter table public.requests enable row level security;
alter table public.quotes enable row level security;

drop policy if exists "Public can read published categories" on public.categories;
create policy "Public can read published categories"
on public.categories for select to anon, authenticated
using (is_published = true);

drop policy if exists "Admins manage categories" on public.categories;
create policy "Admins manage categories"
on public.categories for all to authenticated
using (public.is_vallaren_admin())
with check (public.is_vallaren_admin());

drop policy if exists "Public can read published products" on public.products;
create policy "Public can read published products"
on public.products for select to anon, authenticated
using (
  is_published = true
  and exists (
    select 1 from public.categories c
    where c.id = products.category_id and c.is_published = true
  )
);

drop policy if exists "Admins manage products" on public.products;
create policy "Admins manage products"
on public.products for all to authenticated
using (public.is_vallaren_admin())
with check (public.is_vallaren_admin());

drop policy if exists "Anyone can submit a request" on public.requests;
create policy "Anyone can submit a request"
on public.requests for insert to anon, authenticated
with check (
  length(trim(contact_name)) between 2 and 120
  and length(trim(email)) between 5 and 254
  and length(trim(product_name)) between 2 and 200
);

drop policy if exists "Admins read and manage requests" on public.requests;
create policy "Admins read and manage requests"
on public.requests for all to authenticated
using (public.is_vallaren_admin())
with check (public.is_vallaren_admin());

drop policy if exists "Admins manage quotes" on public.quotes;
create policy "Admins manage quotes"
on public.quotes for all to authenticated
using (public.is_vallaren_admin())
with check (public.is_vallaren_admin());

-- Buckets: imágenes de catálogo públicas; documentos de clientes privados.
insert into storage.buckets (id, name, public)
values ('product-images', 'product-images', true)
on conflict (id) do nothing;

insert into storage.buckets (id, name, public)
values ('request-attachments', 'request-attachments', false)
on conflict (id) do nothing;

drop policy if exists "Public reads product images" on storage.objects;
create policy "Public reads product images"
on storage.objects for select to anon, authenticated
using (bucket_id = 'product-images');

drop policy if exists "Admins manage product images" on storage.objects;
create policy "Admins manage product images"
on storage.objects for all to authenticated
using (bucket_id = 'product-images' and public.is_vallaren_admin())
with check (bucket_id = 'product-images' and public.is_vallaren_admin());

drop policy if exists "Admins manage request attachments" on storage.objects;
create policy "Admins manage request attachments"
on storage.objects for all to authenticated
using (bucket_id = 'request-attachments' and public.is_vallaren_admin())
with check (bucket_id = 'request-attachments' and public.is_vallaren_admin());

-- Separar el catálogo público de los datos internos de coste/precio.
-- La tabla products no se concede a anon; el sitio consulta solo esta vista.
drop view if exists public.catalog_products;
create view public.catalog_products
with (security_barrier = true)
as
select
  p.id,
  p.category_id,
  c.name as category_name,
  c.slug as category_slug,
  p.name,
  p.slug,
  p.short_description,
  p.description,
  p.image_path,
  p.sort_order
from public.products p
join public.categories c on c.id = p.category_id
where p.is_published = true and c.is_published = true;

revoke all on public.products from anon;
grant select, insert, update, delete on public.products to authenticated;
grant select on public.catalog_products to anon, authenticated;
grant select on public.categories to anon, authenticated;
grant insert on public.requests to anon, authenticated;
grant select, insert, update, delete on public.requests to authenticated;
grant select, insert, update, delete on public.quotes to authenticated;
