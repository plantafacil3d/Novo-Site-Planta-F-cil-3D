-- Vídeo do topo da página `/afiliados`: no lugar da foto grande, a miniatura de um vídeo do YouTube
-- com um botão de play (o vídeo toca ali mesmo). Opcional, com um texto curto de incentivo abaixo.
--
-- `topo_exibe` diz o que o administrador quer no topo:
--   'video' (padrão) → o vídeo, quando há link; sem link, a foto.
--   'foto'           → sempre a foto, mesmo com vídeo cadastrado (o link fica guardado).
--
-- Só acrescenta colunas na linha única `afiliacao_pagina`: as policies e permissões dela já valem
-- (anon só lê; só o administrador atualiza).

alter table public.afiliacao_pagina
  -- Só links do YouTube, por https e sem espaço (bloqueia `javascript:` e afins).
  add column video_url text check (
    char_length(video_url) <= 300
    and video_url ~ '^https://(www\.|m\.)?(youtube\.com|youtu\.be)/[^\s]+$'
  ),
  add column video_texto text check (char_length(video_texto) between 1 and 160),
  add column topo_exibe text not null default 'video' check (topo_exibe in ('video', 'foto'));
