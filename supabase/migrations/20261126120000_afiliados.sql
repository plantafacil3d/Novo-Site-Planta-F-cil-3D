-- Programa de afiliados: página pública `/afiliados` e menu "Afiliados" do painel.
--
-- O administrador cadastra "idiomas do material" (ex.: Português, English): cada um vira um botão
-- do seletor da página e tem seus links de afiliação (título + link). O link é gravado exatamente
-- como foi cadastrado; "Afiliar-me" abre direto nele.
--
-- `afiliacao_pagina` tem uma linha só: a foto do topo escolhida no painel (sem foto, o site usa a
-- foto padrão). A foto fica no bucket público dos projetos, pasta `afiliados/`; o banco guarda só o
-- caminho e o código monta a URL.
--
-- Só acrescenta: nenhuma tabela, coluna ou policy existente muda.

create table public.afiliacao_idiomas (
  id uuid primary key default gen_random_uuid(),
  nome text not null check (char_length(nome) between 1 and 40),
  -- Posição do botão na página (menor primeiro).
  ordem integer not null default 0 check (ordem between 0 and 1000),
  criado_em timestamptz not null default now(),
  atualizado_em timestamptz not null default now()
);

-- "Português" não entra duas vezes (o cadastro avisa antes; o índice garante).
create unique index afiliacao_idiomas_nome_idx on public.afiliacao_idiomas (lower(nome));
create index afiliacao_idiomas_ordem_idx on public.afiliacao_idiomas (ordem, criado_em);

create table public.afiliacao_links (
  id uuid primary key default gen_random_uuid(),
  idioma_id uuid not null references public.afiliacao_idiomas (id) on delete cascade,
  titulo text not null check (char_length(titulo) between 1 and 150),
  -- Só http(s) e sem espaço: bloqueia `javascript:` e afins.
  url text not null check (char_length(url) <= 2000 and url ~ '^https?://[^\s]+$'),
  ordem integer not null default 0 check (ordem between 0 and 1000),
  criado_em timestamptz not null default now()
);

create index afiliacao_links_idioma_idx on public.afiliacao_links (idioma_id, ordem);

create table public.afiliacao_pagina (
  id smallint primary key default 1 check (id = 1),
  foto_caminho text check (foto_caminho ~ '^afiliados/[0-9a-f-]{36}\.(webp|jpg|png)$'),
  atualizado_em timestamptz not null default now()
);

insert into public.afiliacao_pagina (id) values (1);

-- ── Permissões ──────────────────────────────────────────────────────────────────────────────────

alter table public.afiliacao_idiomas enable row level security;
alter table public.afiliacao_links enable row level security;
alter table public.afiliacao_pagina enable row level security;

revoke all on public.afiliacao_idiomas, public.afiliacao_links, public.afiliacao_pagina
  from anon, authenticated;

grant select, insert, update, delete on public.afiliacao_idiomas to authenticated;
grant select, insert, update, delete on public.afiliacao_links to authenticated;
-- A linha da página é única e já existe: o painel só lê e atualiza.
grant select, update on public.afiliacao_pagina to authenticated;

-- O site (sem sessão) só lê: é conteúdo público da página.
grant select on public.afiliacao_idiomas, public.afiliacao_links, public.afiliacao_pagina to anon;

create policy "administrador gerencia idiomas de afiliacao" on public.afiliacao_idiomas
  for all to authenticated
  using (exists (select 1 from public.administradores a where a.user_id = (select auth.uid())))
  with check (exists (select 1 from public.administradores a where a.user_id = (select auth.uid())));

create policy "administrador gerencia links de afiliacao" on public.afiliacao_links
  for all to authenticated
  using (exists (select 1 from public.administradores a where a.user_id = (select auth.uid())))
  with check (exists (select 1 from public.administradores a where a.user_id = (select auth.uid())));

create policy "administrador le a pagina de afiliados" on public.afiliacao_pagina
  for select to authenticated
  using (exists (select 1 from public.administradores a where a.user_id = (select auth.uid())));

create policy "administrador atualiza a pagina de afiliados" on public.afiliacao_pagina
  for update to authenticated
  using (exists (select 1 from public.administradores a where a.user_id = (select auth.uid())))
  with check (exists (select 1 from public.administradores a where a.user_id = (select auth.uid())));

-- Como nas outras tabelas, a leitura pública vale só para `anon`.
create policy "publico le idiomas de afiliacao" on public.afiliacao_idiomas
  for select to anon
  using (true);

create policy "publico le links de afiliacao" on public.afiliacao_links
  for select to anon
  using (true);

create policy "publico le a pagina de afiliados" on public.afiliacao_pagina
  for select to anon
  using (true);
