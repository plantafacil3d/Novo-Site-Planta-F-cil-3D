# Changelog do design system

Registre toda decisão que muda token, regra de UX ou catálogo. Mais recente primeiro.

Formato: `AAAA-MM-DD · o quê · por quê`

## 2026-12-09 (portfólio em inglês)

- `/portfolio` passou a ser só em inglês, escrito à mão, e marcado para o tradutor do site não traduzir (`translate="no"` + `notranslate`). Por quê: pedido do usuário; o objetivo é o público internacional, e ele preferiu não mexer no tradutor (que continua igual no resto do site).
- `Button` (`avisoNovaAba`), `Modal` (`labelFechar`), `VisualizadorDeVideo` (`labelFechar`) e `Lightbox` (`textos`) ganharam props opcionais para os textos embutidos; o padrão continua em português, então nenhuma outra página muda.

## 2026-12-07 (portfólio: seção "Na prática")

- Nova seção `SoftwaresNaPratica` em `/portfolio`, logo depois de "Softwares que eu domino": um vídeo por software (Unreal Engine 5, SketchUp, Archicad), na cor da marca. Por quê: pedido do usuário, para mostrar o resultado de cada ferramenta a quem não a conhece.
- `CaixaDeVideo` saiu de dentro de `EmMovimento` para arquivo próprio e é reaproveitada pelas duas seções, em vez de duplicar.

## 2026-12-04 (portfólio do Herkullys: `/portfolio`)

- Página nova `/portfolio` (aba "Portfólio" no menu e no rodapé), reconstruída da página em HTML aprovada pelo usuário (pasta "PORTFOLIO PARA O SITE"). Layout, seções e textos iguais ao HTML; cabeçalho e rodapé são os do site.
- **Fontes do site** (Poppins nos títulos, Inter no texto), no lugar da Plus Jakarta Sans e da JetBrains Mono do HTML. Por quê: pedido do usuário.
- **Exceção de paleta, pedida pelo usuário** ("as cores podem variar um pouco, até porque são portfólios"): mesma solução da landing do curso Unreal (2026-09-27). Tokens escopados à classe `.tema-portfolio` em `views/portfolio/theme.css` (`--pf-*`); `src/styles/tokens.css` não mudou. Inclui o azul de prancha do detalhamento técnico e as cores das marcas dos softwares.
- **Acessibilidade:** o verde dos rótulos no HTML (`#16a34a`) dava 3,1:1 sobre o fundo; virou `--pf-green-text` (5,0:1). O cinza de texto secundário passou a ser o `--gray-500` do site (4,8:1). **Exceção aceita pelo usuário (2026-12-04):** nesta página o verde vivo (`--pf-green`) também pode ser texto sobre fundo claro, em destaques curtos e grandes, como os números da faixa logo abaixo do topo (269K, 7,4M, 38, 5+), inteiros em verde como no HTML (2,3:1, abaixo do AA). Por quê: o usuário conferiu no navegador, achou bem legível e quer o visual do portfólio como está. Vale só para `/portfolio`; no resto do site a regra continua (verde vivo sobre claro só como preenchimento). Texto corrido e rótulos pequenos seguem em `--pf-green-text`.
- As três pranchas do detalhamento viraram arquivos SVG em `public/images/portfolio/pranchas/` (antes, desenho inline no HTML). O aviso "Pranchas acima são ilustrativas para esta prévia" saiu: era lembrete interno da prévia.
- Ícones novos no registro: `download`, `eye`, `mail` (Lucide) e `linkedin` (SVG próprio em `ui/icons/brand.tsx`).

## 2026-11-26 (fotos: `Foto` no lugar do `next/image`)

- Componente novo `Foto` (`components/shared/`) usado por todas as imagens; ESLint proíbe `next/image` direto. Por quê: os registros do Supabase mostraram a mesma foto baixada até 46 vezes por dia (uma por tamanho gerado, e de novo após cada deploy). Agora a original vem de `/fotos/...` e sai do Supabase uma vez só. Visual, tamanhos e qualidade iguais.
- **Sem token novo.**

## 2026-11-25 (produtos: categorias e ambientes editáveis)

- Categorias e ambientes dos produtos deixam de ser lista fixa: o administrador cria e apaga pelo `EditorDeOpcoes`, dentro do formulário de produto (sem janela flutuante). Ambientes viram "(opcional)". Por quê: pedido do usuário, que quer liberdade para montar as próprias listas.
- **Sem token novo.**

## 2026-11-25 (produtos recomendados: Loja e "Decore como no projeto")

- Página `/loja` e seção "Decore como no projeto" (página do projeto, entre as variações e os relacionados), seguindo `referencias/mockup-loja.html` e o print da seção. Card novo `ProdutoCard` (foto quadrada, rótulo, nome, "Ver oferta ↗"), sem preço e sem nome de loja. Seção com fundo `tint`, como pede o escopo.
- Filtros da Loja **na horizontal** (mockup), com os mesmos campos e visual dos filtros de `/projetos`. Por quê: a Loja tem só três filtros; a coluna lateral deixaria a grade estreita.
- `Carousel` `desktopColumns` aceita `6`. `Button` com `target="_blank"` vira `<a>` simples mesmo para endereço do próprio site. Por quê: o "Ver oferta" passa por `/ir/produto/...` para anotar o clique, e o pré-carregamento do `next/link` contaria cliques falsos. Ícone novo `arrow-up-right` (↗).
- Cadastro de produto em página própria (`/admin/produtos/novo` e `/editar`), não em janela flutuante; na aba Decoração, o formulário abre dentro da aba. Por quê: pedido do usuário, janela flutuante foge do padrão do painel (o cadastro de projetos é página).
- **Sem token novo.**

## 2026-11-25 (variações do projeto: "Mesmo projeto, outros terrenos")

- Seção nova na página do projeto, depois de "Gostou deste projeto?", igual a `referencias/Projeto variações.png` (medida no print, que estava em zoom de 125%). Card próprio da seção (`features/projetos/components/VariacoesDoProjeto.tsx`, não é o `ProjectCard`): foto 4:3 com a medida do terreno num `Badge`, "P18 · Terreno 12×30m", "3 Quartos · 2 Vagas · 190 m²", preço e "Ver detalhes" baixo (33px; o card inteiro é o link, então o alvo de toque é o card). O projeto aberto tem borda `--color-primary`, selo branco "Você está vendo" e "Projeto atual" no lugar do botão. Do menor para o maior terreno; no computador 4 por vez, com setas e arraste pelo mouse; no celular, faixa de deslizar.
- Token novo: `--sage-700` / `--color-accent-muted` (#4b7a5e, verde discreto do rótulo sobre fundo claro; 4,6:1 sobre `--color-subtle`). Por quê: o `accent` só serve em fundo escuro. É uma família própria ("sálvia"), não um tom da escala `--green-*`, porque é bem mais apagado.
- Tokens novos de espaçamento entre letras: `--tracking-eyebrow` (0,12em, o valor que o `Eyebrow` já usava solto) e `--tracking-eyebrow-light` (0,065em).
- `cn` agora conhece os tamanhos de fonte `caption`, `label` e `comment` e os espaçamentos `eyebrow`/`eyebrow-light`. Por quê: o tailwind-merge achava que `text-label` era cor e apagava a cor do elemento (o texto do botão sumia).
- Arrumação depois da aprovação do visual (o usuário pediu "tudo padronizado"): os ajustes que estavam só na tela viraram opções oficiais dos componentes: `Badge` `surface` e `size` `md`; `Button` `size` `sm`; `Eyebrow` `tone` (`onDark`/`onLight`); `Section` `eyebrow` e `contentSpacing`; `Carousel` `dragToScroll` e `desktopColumns`. Nada mudou no visual dos componentes que já existiam.

## 2026-11-20 (selos em cartão menos quadrados)

- Os cartões Compra segura / Entrega imediata / Suporte ficavam estreitos (~180px) e quadrados: o site tem 1200px de largura, menos que o print. No `xl`, a coluna de informações do topo passa a 6/11 da largura (fotos 5/11) e o cartão fica mais justo (`p-3`, `gap-2.5`, cartões com `gap-2`): ~200px por cartão, o texto quebra em 3, 3 e 4 linhas como em `referencias/adicionar isso.png`. Por quê: pedido do usuário.

## 2026-11-20 (projetos complementares em destaque, com ícone)

- "Projetos complementares" passa para a `SecaoDestacada` e vira cartões com ícone colorido, preço em destaque e "Comprar" preto, como `referencias/padrão projetos complementares.png`. A descrição fica em uma linha e abre pela setinha quando é longa. Por quê: o usuário quis o mesmo destaque das outras seções.
- O ícone é escolhido no cadastro, entre 12 (os 5 do print + luminotécnico, paisagismo, interiores, climatização, gás, orçamento e documento, o padrão). Banco: migration `complementares_icone` (coluna `icone` + leitura pública só dela).
- Componente novo `IconeEmBloco` (`ui/`) e tokens `--tile-*` / `--color-tile-*`. O `FeatureItem` `card` passou a usá-lo, e o token `--color-feature-icon-bg` (criado hoje, mesmo verde) saiu. Ícones novos no `Icon`: calculator, droplet, flame, landmark, lightbulb, snowflake.

## 2026-11-20 (celular: prévias, depoimentos e obras sem faixa de deslizar)

- No celular, a pedido do usuário (referências `versão celular (1)` e `(2)`): "Prévias do projeto" vira uma coluna com todas as fotos à mostra e centralizadas; os prints de "O que nossos clientes dizem" ficam em 2 colunas; "Do projeto à obra" mostra a 1ª foto na largura toda e as outras em 2 colunas. Por quê: na faixa de deslizar não dava para ver quantas fotos havia e a foto ficava fora do centro. Os comentários dos depoimentos continuam na faixa. Computador sem mudança.

## 2026-11-20 (topo da página do projeto: prova social e selos em cartão)

- Faixa nova `ProvaSocial` ("★★★★★ 4,9 · 128 clientes já compraram este projeto"), abaixo de "Adicionar aos favoritos", configurada na aba Marketing (quantidade de clientes e nota decimal; textos fixos; avatares sorteados por projeto, estáveis). Opcional: sem quantidade, some. Banco: migration `marketing_prova_social` (`prova_social_clientes`, `prova_social_nota`). Cache de `buscarProjeto` em `v4`.
- Selos "Compra segura / Entrega imediata / Suporte especializado" viram 3 cartões lado a lado dentro da coluna de compra (`FeatureItem` `tone="card"`, variante nova); a coluna lateral de selos no `xl` saiu e galeria e informações ficam em duas metades iguais, como `referencias/imagem aberta para Ia entender como vai ficar.png`. "Entrega imediata" usa o ícone `zap` (novo no `Icon`), também na página inicial (decisão do usuário).
- Tokens novos: `--violet-50` / `--color-highlight-subtle` (fundo lilás, medido) e `--color-feature-icon-bg` (`--avatar-green`, o verde do quadrado do ícone no layout; depois trocado pelo `IconeEmBloco`). `Avatar` ganhou o tom `highlight` (círculo "+").

## 2026-11-20 (Galeria completa com 8 fotos)

- A grade da "Galeria completa" mostra só as 8 primeiras fotos (2 fileiras de 4, como `referencias/Seção 5.jpeg`); clicar abre a tela cheia com todas. Saiu a etapa de 3 colunas (tablet): com 8 fotos a última fileira ficava pela metade. Por quê: o usuário achou a galeria longa demais.

## 2026-11-20 (seção "Do projeto à obra": obras de clientes)

- Componente novo `ObrasDeClientes` (`features/projetos/components/`), logo depois dos depoimentos: mosaico de até 5 fotos de obras de clientes (1 grande + 4), cada uma com selo opcional de situação e cidade. Layout copiado de `referencias/Seção 4.png`. Feito de uma vez (visual + cadastro + banco), a pedido do usuário. As classes da faixa do celular saíram de `DepoimentosDeClientes` para `faixaNoCelular.ts`, agora usadas pelas duas seções (sem mudança visual).
- Tokens novos: `--green-300` (#8ff08d, medido no layout) e o semântico `--color-accent-on-inverse` (texto verde sobre fundo escuro ou foto). Por quê: o `--color-accent` é mais escuro que o verde do layout; o fundo do selo reaproveita `--color-overlay-strong`.
- Aba Marketing: grupo "Obras de clientes" (limite de 5 fotos, decisão do usuário; ao clicar, abre o visualizador só com elas). Banco (migration `marketing_obras`): papel `obra` em `projeto_arquivos` (+ leitura pública só de projeto publicado) e coluna `obras_clientes` (jsonb, até 5 legendas `{ arquivoId, etapa, cidade }`) em `projetos`. Cache de `buscarProjeto` na versão `v3`.

## 2026-11-20 (Prévias sem marca d'água)

- Saiu a marca d'água "PRÉVIA · PLANTA FÁCIL 3D" de cima das fotos de "Prévias do projeto", a pedido do usuário; o token `--color-watermark`, que só ela usava, foi removido.

## 2026-11-20 (aba "Marketing": prints leves e menos texto)

- Prints de clientes passam a ser reduzidos no navegador para **800 px de largura**, WebP 80% (perfil `REDUCAO_DE_IMAGEM.print`; `reduzirImagem` ganhou `medida: 'largura'`). Por quê: são só conversas, 2400 px era exagero. Largura e não lado maior: 800 no lado maior deixaria um print de celular com 369 px de largura, menos que os ~530 px do cartão de 264 px em tela nítida. O script das fotos antigas segue a mesma regra na pasta `depoimento`.
- Componente novo `Dica` (`ui/`): ícone "i" com balão. A aba Marketing troca a descrição do painel, as dicas dos grupos, a dica do campo de arquivo, os rótulos visíveis e o contador dos comentários por `Dica` e placeholders. Por quê: o usuário achou a tela poluída e pediu as explicações em tooltip. As outras abas não mudaram.

## 2026-11-20 (aba "Marketing" do cadastro: depoimentos funcionando de verdade)

- Aba nova **"Marketing"** no cadastro de projeto, logo depois de "Prévias do Projeto" (10 abas), opcional. Dois grupos: "Prints de clientes", com envio de fotos igual ao das prévias (2400 px, WebP, reordenar), e "Comentários", uma lista compacta (estrelas, comentário, nome, cidade-estado) com "Adicionar comentário". Componente novo `NotaEmEstrelas` (só do cadastro): rádios escondidos desenhados como estrelas, sem token novo (`--color-rating`). Por quê: o usuário pediu "um campozinho bem facinho e bem compacto" para preencher cada comentário.
- "Compra verificada" passa a aparecer **sempre**, em todos os comentários (decisão do usuário); o campo `compraVerificada` saiu. O risco de selo de compra verificada em comentário escrito pelo admin foi avisado antes.
- Banco (migration `marketing_depoimentos`): papel `depoimento` em `projeto_arquivos` (+ leitura pública só de projeto publicado) e coluna `comentarios_clientes` (jsonb, lista de até 30) em `projetos`. Dados de teste do dev e `public/teste-depoimentos/` removidos.
- O cache de `buscarProjeto` ganhou versão na chave (`v2`): o cache guardado tinha o formato antigo de `ProjetoDetalhe` (sem `depoimentos`) e quebrava o build.

## 2026-11-20 (seção "O que nossos clientes dizem": depoimentos, fase do visual)

- Novo componente `DepoimentosDeClientes` (`features/projetos/components/`), logo depois de "Prévias do projeto": uma fileira de prints de conversa (WhatsApp, SketchUp, Instagram...) e, abaixo, cartões de comentário com estrelas. Layout copiado de `referencias/seção 2.png`, medido no print: moldura 854px, cartões de print 264×467px, de comentário 358,7×218px, avatares de 30 e 36px, nomes 13px, legendas 11px, texto de comentário 14,4px (as larguras de texto conferem em ~1px). Por quê: mostrar prova social (prints reais de clientes) na página do projeto. Nesta fase só o visual: textos e prints de teste aparecem só no `npm run dev` (recortes do próprio layout em `public/teste-depoimentos/`, ignorados pelo Git); o cadastro e o banco vêm depois da aprovação.
- Componentes novos: `Avatar` (`ui/`), `SecaoDestacada` (`layout/`, tirada de `PreviasDoProjeto`, que passou a usá-la sem mudar nada no visual) e o ícone `star`. Por quê: avatar com iniciais e moldura com selo se repetem em 2 telas; um primitivo e um container, não cópias.
- Tokens novos: cores do avatar (`--avatar-green/blue/amber`, `--instagram-orange/rose/purple`, semânticos `--color-avatar-*`), `--color-rating` (estrelas, `--amber-500`, igual ao layout), `--color-verified` (`--green-700`; o layout usa `#17913d`, que dá 4,0:1 sobre branco, abaixo de AA; o tom mais escuro passa com 4,8:1), `--shadow-soft` (sombra larga e suave, medida no layout) e 3 tamanhos de texto (`--text-caption` 11px, `--text-label` 13px, `--text-comment` 14,4px). Por quê: o layout usa uma escala de texto 1px menor que a do site, e nesses tamanhos os comentários quebram em 2 linhas como no layout (com 16px quebravam em 3). Nenhum tamanho existente mudou.
- Regras de exibição: sem nenhum print, a seção inteira some; sem comentários, só a fileira de baixo some. Interpretação do pedido do usuário ("se eu não botei nenhum print... esse campo inteiro fica oculto"); a confirmar na fase do cadastro.
- O selo da referência diz "NOVO · DEPOIMENTOS"; ficou só "DEPOIMENTOS", pelo mesmo motivo de "Prévias do projeto" (o usuário tirou o "NOVO ·" lá).
- "Compra verificada" é opcional por comentário (`compraVerificada`), não fixo: o selo afirma que a compra foi real. Fica pendente conversar com o usuário sobre comentários escritos por ele (ver o relato da sessão).
- Ajuste pedido pelo usuário (mesmo dia): os cartões de print **não têm mais cabeçalho** (avatar, nome e "origem · cidade"). O que entra no cartão é só a foto do print, que o admin sobe, e o print de WhatsApp já mostra quem falou. O cartão mantém borda, arredondamento (`--radius-highlight`) e sombra; a foto enche o cartão até a borda, em proporção fixa 9:16 (≈ a altura de antes, 469px contra 467px do layout). `PrintDeCliente` perdeu `nome` e `detalhe`; o cadastro dos prints será só envio de foto, como nas Prévias (sem campo de texto por print).

## 2026-11-20 (seção "Prévias do projeto" e destaque de seção)

- Novo componente `PreviasDoProjeto` (`features/projetos/components/`), entre "O que está incluso" e os complementares. Layout copiado de uma referência enviada pelo usuário: moldura tracejada violeta com selo "NOVO · PRÉVIAS DO PROJETO", cartões em grade de 2 colunas (faixa deslizante no celular) e marca d'água "PRÉVIA · PLANTA FÁCIL 3D". Por quê: mostrar plantas e detalhamentos antes da compra. Nesta fase só o visual (fotos de teste só em `npm run dev`); o cadastro e o banco vêm depois da aprovação.
- Tokens novos: primitivo `--violet-600` (`#7c3aed`) e semânticos `--color-highlight`, `--color-highlight-fg`, `--color-watermark` e `--radius-highlight` (20px). Por quê: o violeta e a marca d'água não existiam na paleta; os valores foram medidos pixel a pixel no print do usuário (violeta `#7b3aec` no print, arredondado para o `#7c3aed` padrão; cinza da marca `#eef0ef` ≈ `--gray-100`). O usuário forneceu a cor, então não é decisão de marca inventada.
- Correção do selo "NOVO · PRÉVIAS DO PROJETO" (usuário viu o selo "descentralizado na vertical"): o selo ficava ~3px acima do centro da linha tracejada; agora fica centrado nela (`-top-px` + `-translate-y-1/2`, não depende de fonte). Tamanho e padding do selo continuam `text-xs tracking-wide py-0.5`: medido com a **Poppins real** (página de teste com a fonte do Google), dá 205px de largura (layout: 204px) e texto centrado. Sem token novo.
- Lição (2026-11-20): o `npm run dev` do usuário estava rodando com a **fonte reserva** (tipo Arial) no lugar da Inter/Poppins — o CSS local só tinha os `@font-face` "Inter Fallback" e "Poppins Fallback", e o título ficava mais fino que no site no ar. Medir tamanho, espaçamento ou centralização de texto nessa situação dá resultado errado (a primeira "correção" do selo, calibrada na fonte reserva, deixaria o texto ~1px baixo na Poppins real e foi desfeita). Antes de medir texto, confirme que a fonte real carregou (`document.fonts` com `Poppins 700 → loaded`).
- Fase 2 (mesmo dia): a seção passou a ser alimentada de verdade. O selo ficou só "PRÉVIAS DO PROJETO" (saiu o "NOVO ·", pedido do usuário; a moldura tracejada e o selo continuam, então o destaque deixou de ser "Novo": os tokens `--color-highlight*` e `--radius-highlight` mantêm o nome). Nova aba "Prévias do Projeto" no cadastro (`EtapaPrevias`, opcional, depois de "Arquivos de Exemplo"; o cadastro passou a ter 9 abas). Dados: papel novo `previa` em `projeto_arquivos` (mesma tabela e bucket público das demais imagens), com migration que aceita o papel e o libera na leitura pública. Compressão: perfil de planta (2400 px, WebP 0,90, máx. 2 MB), como a planta humanizada, por causa do texto pequeno dos desenhos; `scripts/reduzir-fotos-storage.mjs` trata a pasta `previa` com o mesmo limite. Por quê: o usuário aprovou o visual e pediu a seção funcionando, opcional por projeto e seguindo a otimização das outras imagens.

## 2026-10-17 (idioma automático pelo navegador + russo no seletor)

- `SeletorDeIdioma` ganhou o russo (`ru`, "Русский"), agora com 9 idiomas. Nova bandeira `flag-ru` no registro do `Icon` (SVG próprio, mesmo estilo das outras). Por quê: pedido do usuário.
- Na primeira visita, o idioma vem do navegador da pessoa (`idiomaPreferido`, em `services/translate`); idioma não oferecido cai em inglês, robôs de busca ficam em português, e a escolha manual no seletor sempre vence. Sem mudança visual além do código do idioma (ex.: EN) que o seletor já mostrava.
- Menu "Sobre" virou "Sobre nós": o Google traduzia a palavra solta como "On".
- Sem token novo.

## 2026-10-13 (vídeo da galeria no mesmo visual do Lightbox)

- Novo componente `VisualizadorDeVideo` (`shared/`): o vídeo do "Assistir vídeo" abre em `Modal` `immersive` (fundo escurecido e desfocado), com o botão de fechar fora de cima do vídeo e o player limpo, sem os controles do YouTube. Por quê: pedido do usuário, para o vídeo seguir o padrão dos visualizadores de foto.
- `VideoBanner` ("Conheça o projeto em detalhes") passou a usar o mesmo `VisualizadorDeVideo`, no lugar do `Modal` com moldura. Por quê: pedido do usuário, para os dois botões de vídeo da página terem o mesmo visual.
- `embedDeVideo` ganhou a opção `mute` (padrão `true` com `hideControls`, então o uso do curso Unreal não mudou). Por quê: o modo limpo mutava o vídeo porque autoplay sem clique só toca mudo; aqui o vídeo abre depois de um clique, então toca com som.

## 2026-10-13 (Lightbox sem caixa fixa, estilo Airbnb, com fundo escurecido e desfocado)

- `Lightbox` deixou de usar a caixa de proporção fixa (4:3 / 16:9): cada foto cresce até encostar na altura ou na largura da tela, mantendo a proporção. Por quê: foto em pé aparecia pequena, espremida entre faixas pretas, mesmo com tela sobrando.
- `Modal` ganhou a opção `immersive` (extensão compatível; os demais usos seguem idênticos): tela cheia sem moldura, com a página de trás escurecida e desfocada. Por quê: o usuário não quer fundo branco como o do Airbnb (cansa a vista) e prefere o fundo escuro com a página desfocada, para não tirar o foco da foto.
- Token novo: `--color-overlay-strong` (`rgb(11 20 16 / 0.75)`), um tom acima do `--color-overlay`, porque o desfoque deixa o fundo mais claro e a foto precisa de contraste.
- `VisualizadorPlantaFullscreen` (plantas) ganhou o mesmo visual (`Modal` `immersive`, sem caixa quadrada/16:9, contador no topo), mas continua um componente à parte: o `Lightbox` não tem zoom por scroll/pinça nem o giro de 90° no celular, funções que as plantas precisam e que o usuário pediu antes.
- Novo componente `AreaComZoom` (`shared/`): zoom (pinça e scroll), arrastar com zoom e deslizar o dedo para trocar de foto, a pedido do usuário ("em todos os lightbox"). Por quê num componente só: `Lightbox` e `VisualizadorPlantaFullscreen` precisavam do mesmo comportamento, e a lógica de gestos que só existia nas plantas passou a viver em um único lugar (migrou de eventos de toque para Pointer Events, então mouse e dedo seguem o mesmo caminho).
- Slide ao deslizar o dedo: a foto acompanha o dedo e, ao trocar, a atual sai deslizando e a nova entra pelo lado oposto (`AreaComZoom`, prop `entrada`). Tokens novos: `--animate-entrar-pela-direita` e `--animate-entrar-pela-esquerda` (250 ms, `--ease-standard`). Só a foto atual se move durante o arraste (a vizinha não é baixada antes da hora), por isso o lado de onde o dedo puxou fica com o fundo desfocado até a troca.
- Novo componente `SetasDoVisualizador` (`shared/`): no celular as setas saem de cima da foto e ficam fixas na base da tela, juntas, como o contador e o "Fechar" no topo; a partir de `lg` voltam às laterais. Por quê: sobre a foto elas atrapalhavam a visão e pareciam se mexer junto com ela. Também tirou a cópia do mesmo trecho que existia no `Lightbox` e nas plantas.
- `ShareButton` ganhou a variante `visualizador` (extensão compatível: o uso do topo da página não mudou) e o tipo `DadosDeCompartilhamento`; `Lightbox` e `VisualizadorPlantaFullscreen` ganharam a prop opcional `compartilhar`, que mostra o botão no canto inferior direito, a pedido do usuário. Por quê a variante: o botão padrão (32px, branco, balão abaixo) destoava dos controles escuros de 44px e o balão sairia da tela colado na base. Sem token novo. O espaço de baixo reservado para as setas também passa a valer quando só há o botão de compartilhar.
- Plantas e fotos agora têm cantos arredondados (`rounded-lg`): a imagem usa seu tamanho real em vez de `fill`, o que permite arredondar a própria foto.
- Contador "3 de 48" foi para o topo (alinhado ao botão de fechar). Vale para todos os usos do `Lightbox`: galeria do topo, `GaleriaCompleta` e mosaico do curso Unreal.

## 2026-09-28 (correção: texto traduzido parecia "selecionado" ao passar o mouse)

- Usuário reportou que, com o site traduzido, passar o mouse por cima de um texto fazia ele parecer selecionado. Causa: o Google embrulha todo trecho traduzido num `<font>` e, ao passar o mouse por cima, aplica a classe `.goog-text-highlight` (o "grifado" que mostra o texto original) — já estava com fundo/borda/sombra zerados, mas faltava travar o próprio hover.
- `styles/globals.css`: `.goog-text-highlight` ganhou `pointer-events: none`, e todo `<font>` (só existe na página por causa do Google) também — o hover (e o clique) passa direto para quem está por trás (link, botão etc.), então nada para de funcionar, só o Google deixa de "ouvir" o mouse nesse texto.
- Sem token novo.

## 2026-09-28 (seletor de idioma + tradução automática via Google Translate)

- Novo componente `SeletorDeIdioma` (`features/idioma/components/`), no `Header`: dropdown com a mesma técnica de `popover` nativo do `DropdownMenu` (posição calculada perto do botão, fecha com Esc/clique fora), mas com gatilho próprio (bandeira + código do idioma) em vez do botão ⋮ — por isso não reaproveitou o `DropdownMenu` em si, só a técnica.
- 5 bandeiras novas no registro do `Icon` (`flag-fr`, `flag-it`, `flag-de`, `flag-jp`, `flag-cn`), no mesmo estilo SVG das 3 que já existiam (`flag-us`, `flag-br`, `flag-es`). Motivo: a referência que o usuário trouxe usava emoji de bandeira (🇫🇷🇮🇹🇩🇪🇯🇵🇨🇳), mas o próprio catálogo já registra que emoji de bandeira não renderiza como cor no Chrome/Windows (vira sigla) — os 8 idiomas precisavam do mesmo tratamento SVG.
- `SeletorDeIdioma` e o botão fica com `notranslate`/`translate="no"`: o Google Translate não deve tentar traduzir o próprio controle que troca de idioma.
- Sem token novo (reaproveita `border`, `surface`, `subtle`, `fg`/`fg-muted`).

## 2026-09-28 (ícone de carrinho e abas Complementares/Interiores ocultados)

- `Header` perdeu o ícone/link de carrinho (`/carrinho`) — rota que nem existia; o contador (`carrinhoQuantidade`) nunca era usado por quem monta o header. Motivo: o site não vai trabalhar com checkout interno por enquanto.
- `navegacaoPrincipal` (`features/site/config.ts`) perdeu "Complementares" e "Interiores" — some do menu do cabeçalho e do rodapé (`navegacaoRodape` reaproveita a mesma lista). Motivo: essas frentes não estão em uso no momento.
- `HomeView` também perdeu a seção "Projetos Complementares" e o banner "Interiores" (usuário confirmou que queria as duas coisas fora, não só o menu).
- Só ocultado, não apagado: as páginas `/complementares` e `/interiores` continuam existindo, só não tem mais nenhum link pra elas no site.
- Sem token novo.

## 2026-09-28 (logo do painel admin deixa de ser provisório)

- `Logo` (`tone="inverse"`, só o painel admin) trocou o ícone de casa + nome em texto pelo logotipo oficial de verdade, usando `images/sobre/logo-fundo-escuro.png` (versão clara já existia no repo, só não estava ligada a nenhum componente). `tagline` ("Painel do administrador") virou uma linha abaixo do logo, em vez de ao lado do nome.
- Resolve a limitação registrada desde a criação do componente: a arte oficial padrão tinha texto preto, ilegível no fundo escuro do painel; a versão clara fecha essa lacuna.
- Sem token novo.

## 2026-09-28 (unificação dos selos de ícone, landing do curso Unreal Engine 5.6)

- Usuário pediu que **todos** os selos quadrados de ícone da página seguissem o mesmo padrão: fundo em gradiente rosa vivo (`.curso-btn-brilho`) + ícone branco por dentro — o padrão que já estava em `AudienceSection`, `CourseBenefitsGrid`, `WhatYoullLearnSection` (selo do topo) e `CourseHighlightCards` (que já usava esse gradiente, só que com `Icon` diretamente, sem a classe). Os que ainda usavam o padrão antigo (fundo escuro `--course-accent-deep` + ícone rosa) foram convertidos:
  - `WhatYoullLearnSection`: selo de cada bloco de aprendizado (Introdução, Iluminação...).
  - `ProjectsMosaicSection`: selo do cartão sobreposto ao mosaico.
  - `CoursePricingSection`: selo no topo do card de preço (sobre o `--course-card-bg` claro — o gradiente rosa também funciona bem em fundo claro).
  - `CourseHighlightSection`: o quadrado com o "u" itálico do cartão "Unreal Engine" (fundo lilás) — mesma cor do resto agora, só o "u" continua branco em vez de rosa.
  - Raio da borda também padronizado para `rounded-xl` nesses quatro (estavam em `rounded-md`).
- Fora do escopo (não são selos quadrados, não mudaram): o pill `UnrealEngineBadge` ("Unreal Engine 5.6" no topo da seção de destaque) já é branco sobre gradiente, só que num pill largo com texto ao lado, não um quadrado — mantém seu próprio gradiente (`--course-badge-from/to`), decisão já registrada em 2026-09-27. Ícones soltos sem fundo (selos de confiança do Hero, marcadores da lista "Conteúdo do curso", selos do rodapé do preço) não são "selos quadrados" e não entraram na mudança. O círculo de play sobre o vídeo (`VideoEmbed`) é branco sólido com ícone escuro — elemento de player, não um selo de conteúdo.
- Sem token novo: reaproveita `.curso-btn-brilho`, já existente desde 2026-09-27.
- **Ajuste no mesmo dia:** tentei levar os dois cartões logo abaixo do Hero (`CourseHighlightCards`: "Crie interações nos seus projetos" e "Um curso 100% aprimorado") para o `.curso-btn-brilho` também — eles alternavam entre o gradiente rosa do botão e o roxo do selo "Unreal Engine 5.6" (`--course-badge-from/to`), sem o brilho da classe. **Revertido**: usuário só queria o desenho do ícone branco (que já estava branco nos dois, `text-white`, sem mudar) — as duas cores de fundo diferentes (rosa num cartão, roxo no outro) eram propositais e deviam continuar. Voltou ao gradiente condicional por `index % 2`, como era antes desta rodada.

## 2026-09-28 (seção "O que está incluso no curso?", landing do curso Unreal Engine 5.6)

- Mesmo pedido do item anterior (recorte de referência pronto, feito pelo próprio usuário, pedindo aparência idêntica) aplicado à `CourseBenefitsGrid`:
  - Eyebrow trocado do pill genérico (`SectionEyebrow`) para texto plano — aqui a referência mostra um cinza claro neutro, não o dourado da seção anterior, então reaproveitou `--course-fg-muted` (sem token novo).
  - Título com peso misto (`titleBefore` normal + `titleStrong` negrito), substituindo a string única em negrito total.
  - Selo do ícone trocou do padrão escuro+rosa (`--course-accent-deep` + ícone rosa) para `.curso-btn-brilho` (gradiente rosa vivo + ícone branco), igual à seção "Para quem é o curso?" — a referência mostra o mesmo quadrado rosa cheio nas duas seções.
  - Cada item perdeu a borda/fundo de card (`rounded-lg border ... bg-[...] p-6`): a referência mostra os 7 itens soltos direto no fundo da seção, só ícone + texto, sem caixa ao redor.
  - Ícones/emoji corrigidos para bater com a referência: "Mais de 60 horas..." usa `video` (era `play`) + 🎬; "Acesso" usa `lock-open` (era `clock`) + 🔓; "100% on-line" usa `globe` (era `smartphone`) + 🌐; "Suporte exclusivos" usa `trophy` (era `headphones`) + 🏆. Dois ícones novos no registro do `Icon`: `globe`, `trophy` (lucide-react).
  - Pequenos ajustes de texto para bater com a referência: "mercado Fantástico" (era "futurístico"), "Duas cenas Realistas: Piano House e House G2" (era "House 02", sem os dois-pontos), emoji das bandeiras trocado por texto "US BR ES" no item de idiomas.
  - Sem componente novo.

## 2026-09-28 (seção "Para quem é o curso?", landing do curso Unreal Engine 5.6)

- Usuário mandou um recorte de outra página pedindo aparência idêntica para essa seção (`AudienceSection`), mantendo o texto que já existia. Diferenças da referência aplicadas:
  - O texto acima do título ("O curso é para você? 👇") não é o pill genérico (`SectionEyebrow`) — é texto plano num dourado apagado. Token novo, só usado aqui: `--course-eyebrow` (`#c9a26a`), amostragem visual da referência (sem ferramenta de pixel disponível no momento — valor aproximado, ajustar se o usuário achar diferente no navegador).
  - Título com peso misto (`Para quem é` negrito + `o curso?` peso normal), mesmo padrão já usado em `destaqueMercado`/`curriculoIntro` (`titleStrong`/`titleAfter` em vez de string única).
  - Os dois parágrafos, que antes tinham o mesmo peso/cor, agora seguem a referência: o primeiro em `font-semibold` (branco), o segundo sem peso extra (`--course-fg-muted`).
  - Os 5 itens do público-alvo (Começando, Arquitetos, Engenheiros, Freelancer 3D, 3D artistas) viraram cards (`rounded-lg border border-[var(--course-border)] bg-[var(--course-bg-elevated)] p-6`, mesmo padrão de `CourseBenefitsGrid`/`TestimonialCard`), em vez de ícone + rótulo soltos. O selo do ícone trocou do padrão escuro+rosa (`--course-accent-deep` + `--course-accent`, usado no resto da página) para `.curso-btn-brilho` (gradiente rosa vivo + ícone branco) — a referência mostra o quadrado rosa cheio, igual ao selo já criado para "O que você vai aprender".
  - Ajuste no mesmo dia: a primeira versão deixou a borda rosa fixa no card "Arquitetos" (achando que era destaque estático da referência). Usuário corrigiu: é hover — a borda rosa aparece ao passar o mouse, em qualquer card, não um destaque fixo num item só. Trocado para `hover:border-[var(--course-accent)]` nos 5 cards (removido o campo `featured` que tinha acabado de entrar em `publicoAlvoItens`).
  - Sem componente novo: tudo em `className` local de `AudienceSection`, seguindo os padrões acima.

## 2026-09-27 (landing do curso Unreal Engine 5.6, parceiro DVIZ)

- **Exceção de paleta, pedida pelo usuário:** a página `/3d-unreal` (`views/curso-unreal-5/`) é a landing de venda de um curso de um parceiro (DVIZ) e precisa reproduzir as cores exatas da página de vendas original do parceiro — preto + magenta/roxo —, diferente da paleta preto+verde do resto do site. Em vez de mexer em `src/styles/tokens.css` (que vale para o site inteiro), os tokens ficam **escopados** à classe `.tema-curso-ue5` em `views/curso-unreal-5/theme.css`: `--course-bg`, `--course-bg-elevated`, `--course-border`, `--course-accent`, `--course-accent-deep`, `--course-accent-strong`, `--course-card-bg`, `--course-fg`, `--course-fg-muted`. Valores extraídos por amostragem de pixel direta na imagem de referência do parceiro.
- O verde do preço e do CTA de oferta **não** ganhou primitivo novo: reaproveita o `--green-500` global (`--color-accent`/`Button variant="accent"`), que já batia com o verde da imagem.
- Extensão compatível: `Accordion` ganhou `tone` (`default` padrão, `inverse` novo — fundo `bg-inverse`/texto `fg-inverse`, para a seção de FAQ com fundo escuro). Segue o mesmo padrão já usado em `Button`, `IconButton`, `FeatureItem` e `Section`.
- Extensão compatível: `CheckList` ganhou `markerClassName` (opcional) para sobrescrever a cor do círculo do check — a landing usa magenta em vez do `bg-accent` verde padrão.
- Ícones novos no registro do `Icon`: `lock-open`, `languages`, `monitor-play`, `video`, `wrench`, `rocket`, `smartphone`, `gift`.
- Conteúdo (módulos do curso, depoimentos, FAQ, preço) transcrito da imagem de referência enviada pelo usuário. Pendente: 6 dos 7 itens do accordion "Destaque-se no mercado" e as respostas do FAQ apareciam fechados na imagem — o texto ficou com `// TODO: confirmar com o parceiro (DVIZ)` onde não havia informação em nenhuma outra parte da página. Fotos, vídeos (YouTube) e o link de checkout também são placeholders — pasta reservada em `public/images/curso-unreal-5/` para o usuário subir os arquivos reais manualmente (ver comentário no topo de `data.ts`).
- **Ajuste no mesmo dia (cor do botão principal):** usuário mandou um recorte da referência mostrando que o botão de destaque ("Garantir Minha Vaga Agora") é um **gradiente** rosa→magenta (`#ff4fa8` → `#b3116d`) com um brilho (`box-shadow` desfocado na mesma cor) atrás dele, diferente do roxo sólido (`#e179ff`) usado na primeira versão. Como `--course-accent` é consumido em vários componentes (ícones, números dos módulos, destaques de texto), só o valor do token mudou (`#e179ff` → `#ff4fa8`) e a correção se propagou sozinha. Novo par `--course-accent-from`/`--course-accent-to` (gradiente) e classe `.curso-btn-brilho` (gradiente + brilho), aplicada só no botão do hero — os outros CTAs da página não são rosa na referência (verde no preço, escuro sólido nos dois "Entrar agora na turma").
- **Ajuste no mesmo dia (selo "Unreal Engine 5.6" e accordion "Destaque-se no mercado"):** novo recorte da referência mostrou que esse selo específico não é o pill escuro genérico (`SectionEyebrow`, que os outros selos da página realmente usam) — é um selo próprio com gradiente rosa→roxo mais escuro (`--course-badge-from` `#d61d83` → `--course-badge-to` `#8121a0`, diferente do gradiente do botão) e o "u" itálico do logotipo da Unreal Engine. Componente novo, local à página: `UnrealEngineBadge`. O cartão "Unreal Engine" (mais abaixo, fundo lilás) ganhou o mesmo "u" no lugar do ícone genérico `box`, por ser o mesmo logotipo.
  - O accordion dessa seção também não é o `bg-inverse` (preto-azulado) padrão do `tone="inverse"`: é um cinza-chumbo (`--course-accordion-bg` `#484952`) e usa seta (`chevron`) em vez de +/−. Viraram duas props novas do `Accordion` (`icon: 'plus-minus' | 'chevron'` e `className`, esta para o `[&_details]:bg-[...]` sobrescrever a cor quando nenhum `tone` bate). O primeiro item ("Sem tempo?") também vem aberto por padrão na referência — `Accordion` ganhou `items[].defaultOpen`, que só define o atributo `open` nativo do `<details>`.
  - Fundo da seção corrigido de branco puro (`bg-page`) para `bg-subtle` (`--gray-50`, `#f5f8f6`): a referência mostrou um branco levemente acinzentado, e o token já existente bateu sem precisar de valor novo.

## 2026-09-25 (card de projeto compacto, em teste)

- Nova prop `density` no `ProjectCard` (`compact`, padrão, em teste; `default`, card anterior mantido no código sem uso). Por quê: usuário trouxe uma referência visual de outro card, mais compacto, e pediu para testar sem apagar o atual — pode querer voltar. Variante nasceu dentro do próprio componente (regra da skill: variação vive no componente, não em duplicata) em vez de um `ProjectCard2` novo.
- ~~No `compact`, o rodapé passou a usar o `PriceTag` de verdade~~ — **desatualizado, ver ajuste abaixo.**
- Sem componente novo, sem ícone novo.
- **Ajuste no mesmo dia:** usuário comparou com a foto de referência e apontou 3 diferenças, corrigidas no `compact`:
  1. O canto superior esquerdo passou a mostrar `projectCode` (nova prop, código real do projeto, ex.: "PF-05", vem de `projeto.codigo`) em vez de `badge` (selo "Mais vendido"/"Lançamento"/"Similar") — que deixa de aparecer nessa densidade. A linha de texto do `code` (código manual/YouTube) acima do título também some no `compact`, só continua no `default`. `projectCode` precisou ser propagado até `ProjetosDestaque`, `ProjetosRelacionados` e, para os favoritos, um novo campo em `CardFavorito` (preenchido em `PainelFavoritosView`) — `GradeFavoritos` é client e não pode buscar `projeto.codigo` sozinho.
  2. Especificações agora em duas listas (`divide-x divide-border`) em vez de um grid único, para dar a linha vertical entre as colunas que a foto mostra.
  3. O bullet anterior estava errado: o rodapé do `compact` **não** usa o `PriceTag` — a foto pede o selo de desconto alinhado à direita na linha do riscado (`justify-between`) e o preço atual sozinho embaixo, layout que o `PriceTag` não produz (ele junta preço atual + selo). Voltou a montar o preço à mão, como o `default` já fazia (mesmo motivo de 2026-09-24: layout específico não cabe no componente compartilhado para um uso só). `PriceTag` deixou de ser importado em `ProjectCard.tsx`, mas continua em uso normal em `ProjetoHero`, `BarraCompraMobile` e `CTABanner`.
  - Sem token novo nos 3 pontos: reaproveita `divide-border` (mesmo `--color-border` já usado na borda do card), `Badge discount` e a escala de espaçamento do Tailwind.

## 2026-09-25 (logotipo oficial)

- Usuário está testando variantes do logotipo oficial em `public/images/logo/` (fundo transparente). `Logo` (`components/shared/`) usa a imagem no `tone="default"` (Header, Footer), no lugar do ícone de casa + nome + tagline. `logo_01.png` (mais quadrada, ícone + texto em 3 linhas) foi a primeira testada; trocada por `logo_02.png` (faixa horizontal, ícone + texto em 1 linha) no mesmo dia, a pedido do usuário.
- Ainda no mesmo dia: usuário pediu uma logo diferente para celular. `Logo_03.png` (ícone + texto em 2 linhas, mais compacta na largura que a `02`) entrou como teste só abaixo do breakpoint `sm`; `logo_02.png` continua de `sm` para cima.
- `tone="inverse"` (só o painel admin, fundo escuro) continua com o ícone provisório: as variantes enviadas têm texto preto, ilegível em fundo escuro. Falta uma versão clara para fechar essa parte.

## 2026-09-25 (hover na seção "Sobre o projeto")

- Pedido do usuário: a foto e os três blocos (`Ambientes`, `Indicado para`, `Aplicações`) do `SobreProjeto` pareciam "estáticos" — sem nenhuma reação ao passar o mouse. Sem token nem componente novo: a foto ganhou o mesmo zoom leve (`group-hover:scale-105`) já usado em `ProjectCard`, `MediaGallery` e `VideoBanner`; cada bloco ganhou o mesmo destaque de fundo do hover do `Accordion` (FAQ) — `hover:bg-tint`, com `-m-3`/`p-3` para o fundo aparecer sem mexer no espaçamento entre os blocos.

## 2026-09-25 (botão "Ver em tela cheia" + zoom por scroll na planta humanizada)

- Corrigido/completado: `GaleriaPlantaHumanizada` abria o `VisualizadorPlantaFullscreen` (tela cheia com zoom) só por um botão invisível cobrindo a imagem inteira, e só no celular (`lg:hidden`) — no desktop não havia como ampliar. Trocado por um botão visível, em todos os breakpoints. Componente `VisualizadorPlantaFullscreen` também foi registrado agora em `components.md` (existia sem entrada no catálogo).
- Ajuste no mesmo dia: a primeira versão usou o `Button` "Ver em tela cheia" do `MediaGallery` (preto sólido, com texto). O usuário achou que chamava atenção demais sobre a planta ("essa coisona preta"), poluindo a imagem — diferente de uma foto, a planta tem fundo claro e poucos elementos, então o preto sólido competia com o próprio conteúdo. Trocado por `IconButton` (ícone `maximize`, tom `surface` padrão), mesmo estilo discreto das setas que já ficam sobre essa imagem.
- Ajuste no mesmo dia: o zoom por scroll do mouse crescia sempre a partir do centro da imagem, ignorando onde o mouse estava. Usuário pediu para o zoom seguir a direção do ponteiro (mesmo comportamento do Google Maps: o ponto sob o cursor fica fixo, e o resto da imagem "cresce" a partir dele). Ajustado o cálculo de `deslocamento` em `aoRolarMouse` para ancorar no ponteiro em vez do centro.
- Novo: zoom por scroll do mouse no `VisualizadorPlantaFullscreen`, pedido pelo usuário ("um Lightbox com zoom no scroll do mouse") para a galeria de plantas humanizadas. Como o botão agora abre também no desktop, o giro de 90° (pensado só para a tela vertical do celular) passou a valer só até `lg`; a partir daí a planta aparece sem giro (`lg:aspect-video`) e o zoom já nasce pelo scroll, sem precisar de pinça.
- Sem token novo.

## 2026-09-24 (alinhamento preço/botão no ProjectCard)

- Corrigido: no `ProjectCard`, a linha "preço atual + botão Ver detalhes" usava `items-end` (base alinhada). Voltou para `items-center` (centralizado verticalmente), como era antes do desconto existir.
- Por quê: o usuário comparou com uma versão salva do site (antes do recurso de desconto) e notou que o preço ficava mais bem alinhado com o botão. O `items-end` tinha sido escolhido quando riscado + selo + preço + botão dividiam a mesma linha (precisava alinhar pela base para caber). Isso já não existe: riscado + selo agora ficam numa linha própria acima (ver entrada "selo de desconto com texto branco"), então a linha do preço atual com o botão voltou a ter só os dois elementos de sempre, sem motivo para não centralizar.

## 2026-09-24 (aviso "Promoção por tempo limitado")

- Novo aviso no topo da página do projeto (`ProjetoHero`): ícone de relógio + "Promoção por tempo limitado!", só quando há desconto ativo (`preco.desconto`). Fica entre o preço e a linha "Pagamento facilitado • Acesso imediato" (ajustado no mesmo dia: nasceu acima do preço, o usuário pediu para descer para essa posição). Não aparece no `ProjectCard` da vitrine — pedido explícito do usuário, que trouxe uma referência visual de outro site só para esse ponto da página.
- Sem componente novo: é `className` pontual (texto + `Icon`), como manda a regra de "só promover a variante/componente quando repetir numa segunda tela" — hoje só existe na página do projeto. Se o aviso passar a aparecer em mais um lugar (ex.: `BarraCompraMobile`), promover para um componente compartilhado nessa hora.
- Sem token novo: reaproveita `--color-danger-solid` (`--red-600`) como cor do texto e do ícone. Por quê: a referência do usuário era um vermelho-alaranjado vivo de aviso urgente, e o site já tem essa cor no papel de "atenção urgente" — dá 5,6:1 de contraste sobre branco (passa AA), mais vivo que `--color-danger-fg` (`--red-800`, criado para texto sobre fundo `-subtle`, mais escuro e menos parecido com a referência).
- Ícone novo no registro: `clock` (lucide-react).

## 2026-09-24 (selo de desconto com texto branco)

- Componente novo: `PriceTag` (shared) — preço com desconto (original riscado + preço atual + selo verde), usado no card da vitrine, no topo da página do projeto, na faixa de compra do celular e no banner "Gostou deste projeto?". Detalhes em `components.md`.
- Token novo: `--color-badge-discount-bg`/`-fg` (`--green-700`/`--white`), e o primitivo `--green-700` (`#15803d`) que o token aponta. Variante nova do `Badge`: `discount`.
- Por quê: o usuário pediu o selo de desconto com texto branco (como no Mercado Livre) sobre o verde vivo da marca (`--green-500`), testando direto no navegador. Esse par só dá 2,3:1 de contraste — falha o mínimo de acessibilidade do site (4,5:1). Em vez de aceitar o contraste baixo ou trocar para texto escuro (perdendo o efeito pedido), criamos um verde mais escuro só para esse selo: `--green-700` dá 5:1 com texto branco, passa AA e continua verde, só um tom mais fechado que o `accent` vivo usado nas outras tags (Mais vendido, Lançamento), que **não mudam**.
- Nota: `--green-700` **tinha sido removido** da paleta em 2026-09-20 (simplificação para preto + verde vivo, ver entrada "paleta preto + verde vivo"). Reintroduzido agora com um propósito único e documentado (não é o mesmo uso de antes), para não repetir a mistura de tons que motivou a remoção.
- Ajuste no mesmo dia: usuário achou o primeiro tom (`#15803d`, 5,0:1) escuro demais e pediu algo mais claro, "com mais vida". Clareado para `#15853f` (4,7:1) — o tom mais claro que ainda passa o mínimo de acessibilidade (4,5:1) com texto branco; não dá para clarear mais sem cair abaixo do mínimo. Valor final não é mais o Tailwind `green-700` padrão (`#15803d`); é um tom próprio, calculado para esse limite.
- Correção de layout no mesmo dia: no `ProjectCard`, o selo de desconto estava quebrando para uma terceira linha própria (riscado / selo sozinho / atual + botão), deixando o card mais alto do que devia. Causa: o preço divide a linha com o botão "Ver detalhes"; sobra só ~88px de largura ali, e riscado + selo juntos (~130px) não cabem. Corrigido montando o preço à mão no `ProjectCard` (sem passar pelo `PriceTag`): riscado + selo numa linha cheia (largura do card inteiro, sem disputar espaço com o botão), preço atual ao lado do botão embaixo, como já era antes do desconto existir. `PriceTag` continua igual (selo ao lado do preço atual) nos outros três lugares, onde há espaço de sobra.

## 2026-09-23 (loading da página de um projeto)

- Corrigido: ao clicar num projeto a partir da home, aparecia por um instante a grade de cards da listagem (`ProjetosSkeleton`) em vez de um "em branco" da própria página. Causa: `/projetos/[slug]` não tinha `loading.tsx` próprio, então herdava o da rota pai `/projetos` (regra do App Router: sem `loading.tsx` no segmento, usa o do ancestral mais próximo).
- Componente novo: `ProjetoDetalheSkeleton` (feature `projetos`), usado em `views/projetos/ProjetoCarregando.tsx` e no novo `app/(site)/projetos/[slug]/loading.tsx`. Sem token novo.

## 2026-09-23 (biblioteca central de arquivos de exemplo)

- Resolvida a rota `/admin/biblioteca`, pendente desde 2026-09-21: a aba "Arquivos de Exemplo" do cadastro de projeto agora recebe uma biblioteca de verdade (antes sempre vazia). Feature nova `features/biblioteca-exemplos/`, tela em `views/admin/BibliotecaAdminView.tsx`. Detalhes em `components.md`.
- Componentes novos: `FormularioEnvioBiblioteca` e `TabelaBibliotecaAdmin` (feature biblioteca-exemplos), `BibliotecaAdminSkeleton`.
- Componente **movido**: `MensagensDeArquivo` saiu de `features/cadastro-projeto/components/` para `components/shared/`. Por quê: passou a ser usado por duas features (cadastro de projeto e biblioteca) sem nenhuma regra de domínio — exatamente o critério de promoção da skill `arquitetura` §2 ("só promova para camada compartilhada quando houver reuso real"). Comportamento e aparência idênticos, só mudou de pasta; os 3 usos em `cadastro-projeto` foram atualizados para importar do novo caminho.
- Menu do painel (`AdminShell`) ganhou o item "Biblioteca" (ícone `layers`, já existia no registro — sem ícone novo).
- Decisão: a coluna "Ações" da `TabelaBibliotecaAdmin` usa `IconButton` (não `DropdownMenu`, como a `TabelaProjetosAdmin`). Por quê: um arquivo da biblioteca só tem uma ação possível (excluir) — não há "editar" nem "publicar/rascunho" para desambiguar; um menu de um item só é atrito a mais, sem ganho de acessibilidade.
- Decisão: o aviso de exclusão (`DialogoDeConfirmacao`) muda de texto quando algum arquivo selecionado está em uso — avisa em quantos projetos e que o vínculo some de todos ao confirmar, já que a exclusão da biblioteca é definitiva (regra de negócio do usuário: "avisar antes, se o arquivo estiver em uso"). Sem componente novo: é conteúdo dinâmico nas mesmas props (`descricao`, `itens`) que a `TabelaProjetosAdmin` já usa.
- Sem token novo: a tabela e o formulário de envio reaproveitam os tokens de `Table`, `Badge`, `FileInput` e `Alert` já documentados.
- Pendente (fora do escopo desta rodada, registrado no plano): o arquivo de exemplo é público por regra de negócio (bucket próprio, sem parede de autenticação), mas a página pública do projeto ainda não existe de verdade — o site público lê de uma lista em memória, sem ligação com os projetos reais do Supabase (mesma pendência já registrada em 2026-09-21/22 para "Ver no site"). Nenhuma seção de download foi criada lá ainda.

## 2026-09-22 (menu de ações e edição de projetos no painel)

- Componente novo: `DropdownMenu` (ui) — menu de contexto (botão ⋮) para as ações de uma linha da `TabelaProjetosAdmin`: Editar projeto, Salvar como rascunho ↔ Publicar projeto, Excluir. Detalhes em `components.md`.
- Decisão: o painel do `DropdownMenu` usa o `popover` nativo do navegador (mesma família do `<dialog>` já usado no `Modal`), em vez de um portal React com listeners manuais de clique-fora/Esc. Por quê: a `Table` tem `overflow-x-auto` (que também recorta a vertical), e um painel `absolute` comum seria cortado nas linhas perto da borda; o `popover` renderiza na _top layer_ do navegador e já fecha sozinho com Esc e clique fora, sem código extra — o mesmo raciocínio que já levou o `Modal` a usar `<dialog>` nativo.
- Ícones novos: `more-vertical` (botão ⋮; não confundir com `move-vertical`, ícone diferente já registrado) e `pencil` (Editar projeto).
- Resolvida a rota `/admin/projetos/[id]/editar`, citada como pendente em 2026-09-21: reaproveita o `FormularioProjeto` existente (já previsto para criar e editar), agora carregando o cadastro completo do banco (`buscarProjetoParaEditar`) e salvando como atualização (`projetoId` inicial no `useFormularioProjeto`, para o primeiro "Salvar" não duplicar o projeto).
- Resolvida a dívida da `TabelaProjetosAdmin`: o banner de aviso, que copiava as classes do `Alert` à mão, agora usa o componente `Alert` diretamente (citada como pendente em 2026-09-21).
- Confirmação de sucesso após editar: a listagem lê `?salvo=1` (fora do schema de paginação/busca, para não "grudar" nos links) e mostra um `Alert` de sucesso. Não é um sistema de toast novo (esse continua no backlog) — reaproveita o mesmo padrão de estado-na-URL que a busca e a paginação já usam.
- Sem token novo: o `DropdownMenu` reaproveita `--shadow-md` (já documentado em `tokens.md` como "sombra de card em hover, dropdown"), `--color-border`, `--color-surface`, `--color-subtle` e `--color-danger-fg` (o item "Excluir" só muda a cor do texto — vermelho sólido continua exclusivo do `Button danger` dentro do `DialogoDeConfirmacao`).
- Pendente: "Ver no site" na coluna Ações continua sem existir (mesmo motivo de 2026-09-21: o site público ainda lê a lista em memória).

## 2026-09-21 (exclusão de projetos no painel)

- Componente novo: `DialogoDeConfirmacao` (shared) — última parada antes de uma ação sem volta. Detalhes em `components.md`.
- Token novo: `--color-danger-hover: var(--red-800)`, o hover do botão destrutivo. Por quê: os tokens de perigo já existiam, mas faltava o tom de hover, e a paleta não tem `--red-700`. Reaproveitar o vermelho escuro que já está lá evita um primitivo novo só para isso. Branco sobre `#c62828` dá 5,6:1 e sobre `#8e1c1c` dá 9,0:1 — os dois passam AA.
- Variante nova: `Button` `danger` (vermelho sólido). Regra de uso: só para **confirmar** o que não tem volta, nunca para abrir o caminho até lá. Por quê: se cada linha da tabela tivesse um botão vermelho, vinte linhas virariam uma parede de alerta e o vermelho perderia o sentido — o botão de excluir na linha é `ghost`, e o vermelho aparece só dentro da confirmação.
- Extensão compatível: `Modal` ganhou `tone` (`inverse` padrão, `surface` nova). Por quê: o `Modal` nasceu para foto e vídeo em tela cheia e a moldura era sempre escura, fundo errado para um diálogo de texto. O padrão é `inverse`, então `Lightbox`, `MediaGallery` e `VideoBanner` seguem idênticos.
- Decisão: no diálogo, "Cancelar" vem antes de "Confirmar" no HTML. Por quê: o `showModal()` dá foco ao primeiro elemento focável, então quem abre e aperta Enter sai sem estragar nada.
- Sem ícone novo: o botão de excluir usa o `trash` que já existe.
- Pendente: a coluna "Ações" da `TabelaProjetosAdmin` ainda não tem "Editar" (a rota não existe) nem "Ver no site" (o site público ainda lê da lista em memória, então o link daria 404). A cópia das classes do `Alert` na mesma tabela também continua lá.

## 2026-09-21 (cadastro de projeto recriado, só interface)

- O `FormularioProjeto` da etapa anterior (2 seções numa página só, ligado ao Supabase) foi **apagado** e o cadastro foi recriado em `features/cadastro-projeto/`, com 7 abas e todas as regras do briefing. Por enquanto **nada é gravado nem enviado**: é para o usuário aprovar o visual antes da etapa do banco e do Storage. Detalhes em `components.md`.
- Componentes novos em `ui/`: `FileInput` (área tracejada para escolher arquivos) e `Alert` (aviso success/error/warning/info). Extensões compatíveis: `Tabs` ganhou `orientation="vertical"`, aba controlada (`value`/`onValueChange`), marcador por aba (`status`) e `footer`; `Field` ganhou `counter`. Ícones novos: `upload`, `trash`, `circle-check`, `circle-alert`.
- Sem token novo: borda tracejada em `--color-border-strong`, marcador "completa" em `--color-accent` com check `--color-fg` (só preenchimento, como manda `ux-rules.md`), avisos nos tokens `notification-*`.
- Decisão: menu de abas como `Tabs` vertical em vez de um componente novo (`Stepper`). Por quê: a necessidade é a de abas com marcador; estender o `Tabs` evita duplicar o que já existe. A galeria pública, que também usa `Tabs`, foi conferida e segue igual.
- Decisão: marcador "Opcional" nas abas 5 e 6 enquanto vazias, em vez de check. Por quê: um check numa aba que ninguém tocou passaria a impressão de que ela foi preenchida.
- Decisão: erros de campo só aparecem ao sair do campo (e, depois de "Salvar", em todos), como diz `ux-rules.md`; o aviso "Faltam informações em…" acompanha o estado atual e some sozinho quando não sobra pendência.
- Pendente: o link "Enviar arquivos" (aba 5) aponta para `/admin/biblioteca`, página que ainda não existe. A `TabelaProjetosAdmin` ainda tem uma cópia das classes do `Alert`.

## 2026-09-20 (cadastro de projeto no painel)

- Componentes novos: `Textarea` e `Field` (ui) e `FormularioProjeto` (feature admin), com as etapas 1 e 2 do cadastro. Detalhes em `components.md`. O botão "Cadastrar Projeto" deixou de ser só visual.
- Sem token novo. Erro de campo usa `--color-danger-fg` (como o `FormularioLogin`), não `--color-danger`, que é o tom sólido de borda e não garante contraste AA como texto.
- Decisão: sem ícone novo; o botão "Salvar rascunho" usa o `check` que já existe.
- Decisão: `Field` não clona nem injeta nada no campo; quem monta o formulário liga o campo ao erro com `aria-describedby`. Por quê: mantém o `Field` simples e o `Input`/`Select`/`Textarea` independentes dele.
- Pendente: `Stepper` (passo a passo) e o campo de vídeo do YouTube entram com as etapas seguintes; sem elas o formulário fica numa página só.

## 2026-09-20 (listagem `/projetos`)

- Primeira tela de listagem: filtros, paginação e estados de loading, vazio e erro. Componentes novos: `Select`, `Checkbox`, `Chip`, `Skeleton` (ui); `Pagination` (navigation); `CollapsiblePanel`, `EmptyState`, `ErrorState` (shared); `FormularioDeFiltros`, `FiltrosAplicados`, `ProjetosSkeleton` (feature). Todos saíram do backlog. Detalhes em `components.md`. Ícones novos: `chevron-down`, `sliders`.
- Variante: `ProjetosDestaque` ganhou `className` (colunas da grade). A listagem divide a tela com os filtros e usa 2 colunas em `lg` e 3 em `xl`.
- Sem token novo. `Skeleton` usa `--color-border` (o `--color-subtle` some sobre o branco); `ErrorState` usa os tokens de notificação de erro, não `danger` direto (regra de acoplamento de `tokens.md`).
- Decisão: `Select` é o `<select>` nativo em vez de lista personalizada. Por quê: no celular abre o seletor do sistema, o teclado e o leitor de tela já funcionam, e nada de JavaScript a manter.
- Decisão: filtros num formulário GET (`next/form`) que aplica com um botão ("Aplicar filtros"), em vez de filtrar a cada clique. Por quê: o estado fica na URL (link compartilhável, botão "voltar" certo, Google enxerga as páginas) e o servidor busca só uma página por vez. Como não filtra ao digitar, não precisa de _debounce_; ele passa a valer se um dia houver busca ao vivo.
- Decisão: no celular os filtros ficam recolhidos atrás do botão "Filtros (N)", e as etiquetas dos filtros ativos ficam sempre visíveis fora do painel. Por quê: os filtros ocupam uma tela inteira e empurrariam os projetos para baixo.
- Decisão: páginas com filtro ou ordem diferente da padrão saem do Google (`noindex, follow`); só a lista sem filtro e suas páginas numeradas são indexadas, cada uma com canonical próprio. Por quê: evitar milhares de combinações quase iguais.
- Pendente: o filtro "fachada" pedido pelo usuário ainda não existe. Falta definir se é um tipo de projeto (só a fachada, sem plantas) ou outra coisa; nasce como mais uma opção em `tiposDeProjeto` (`features/projetos/catalogo.ts`).

## 2026-09-20 (paginação e volume de dados)

- Regra nova em `ux-rules.md` (Listas e paginação): nenhuma lista que pode crescer aparece inteira; catálogo com páginas numeradas e número na URL, 12 cards por página em grade e 20 linhas em tabela do admin.
- `Pagination` continua no backlog, mas agora é obrigatório na primeira listagem (`/projetos`). Sem token novo.
- Por quê: o site é um marketplace e pode chegar a milhares de projetos. Buscar tudo de uma vez sobrecarregaria banco, rede e navegador, e o painel do admin sofre o mesmo. Melhor definir a regra antes de ligar o banco. As regras de dados estão em `arquitetura` §3.1 e os limites de segurança em `seguranca` §8.1.
- Decisão: "Carregar mais" só em listas privadas e curtas; no catálogo público, páginas numeradas, por serem melhores para o Google e para o botão "voltar".

## 2026-09-20 (página do projeto)

- Primeira leva de componentes para a página `/projetos/[slug]`: `IconButton`, `Modal`, `Accordion` (ui); `Breadcrumb`, `Tabs` (navigation); `MediaGallery`, `Lightbox`, `Carousel`, `VideoBanner`, `CheckList`, `JsonLd` (shared). Saem do backlog: Modal, Tabs, Breadcrumb e Carrossel/Galeria. Detalhes em `components.md`.
- Variantes novas: `FeatureItem layout="stack"`, `FavoriteButton variant="button"`, `CTABanner variant="card"` (com preço). O `Button` de link externo passou a incluir "(abre em uma nova aba)" para leitor de tela; vale também para o WhatsApp da home.
- Sem token novo. Verde vivo continua só como preenchimento (círculo do check, selo "Mais vendido", botão sobre fundo escuro); aba ativa e botão de compra em `--color-primary`.
- Decisão: `Modal` usa `<dialog>` nativo e `Accordion` usa `<details>` nativo, em vez de biblioteca ou JavaScript próprio. Por quê: foco, Esc e teclado já vêm prontos, e o texto do FAQ fica no HTML para o Google.
- Decisão: a referência mostra o botão flutuante do WhatsApp; o usuário decidiu **não incluir por enquanto**.
- Pendente (conteúdo, não de design): fotos, vídeo e link de checkout são de exemplo; os textos do FAQ e do "Importante saber" (`features/projetos/conteudo.ts`) são provisórios e precisam de revisão do cliente.

## 2026-09-20 (tokens de estado)

- Novas famílias de estado `-solid/-subtle/-border/-fg` para success, warning, danger e **info** (azul `--blue-600`), mais `draft-*` (rascunho, neutro) e gerais `border-strong`, `link`, `overlay`, `bg-disabled`, `fg-disabled`. Por quê: só havia uma cor sólida por estado, sem fundo suave nem texto AA.
- `--color-success/warning/danger` mantidos como atalhos de `-solid`; único uso hoje: `Input` invalid. Sem quebra.
- Decisão: componentes de feedback terão token próprio (`notification-*`, `badge-*`) apontando para os semânticos, criados junto com o componente. Por quê: trocar o vermelho do erro de formulário não pode mudar a notificação.
- Criados já os tokens de componente `--color-notification-{success|error|warning|info}-{bg|border|fg|icon}` e `--color-badge-{draft|success|error|warning|info}-{bg|fg}`, apontando para os semânticos de estado. Por quê: pedido do usuário para deixar documentado, mesmo sem uso ainda (exceção consciente à regra de "não criar por antecipação"; os componentes `Notification` e `Badge` de status ainda não existem).
- Azul do `info` (`--blue-600`, `#1d6fb8`) confirmado pelo usuário. Pendente (marca): cinza do `rascunho`, ainda proposta.

## 2026-09-20 (paleta preto + verde vivo)

- Marca é preto e branco e minimalista; o verde entra só para dar vida. `--color-primary` passa de verde-floresta para `--black-900` (hover `--gray-700`): botões, `Badge solid`, preços, ícones, "Ver todos" e logo sobre fundo claro ficam pretos.
- `--color-accent` passa de `--lime-400` para `--green-500` (`#22c55e`, verde vivo); novo `--color-accent-hover` (`--green-600`, `#16a34a`). `--color-ring` passa a `--green-600`: o anel lima dava 1,8:1 sobre branco, o novo dá 3,3:1 e passa também sobre preto.
- `--color-inverse` (banners) passa de `--green-900` para `--gray-900`: quase preto, para o site ler como preto e branco com uma única cor. `--green-100` (tint) clareado e refrescado para `#e7f8ec`.
- Primitivos removidos: `--green-900`, `--green-700`, `--lime-400`. Novo: `--green-500`, `--gray-700`; `--green-600` mudou de valor. `--success-600` fica verde-escuro de propósito (texto de sucesso precisa de AA).
- Verde vivo sobre branco dá 2,3:1: só como preenchimento (selo, sublinhado), nunca como texto. Por isso preços e ícones em fundo claro ficam pretos.
- `Button`: nova variante `accent` (verde vivo, texto preto) para fundo escuro, onde o preto sumiria; `whatsapp` reutiliza o mesmo estilo e perde a borda clara. `CTABanner inverse` passa a usar `accent` por padrão. Caixa do canto do hero passa a `bg-accent`.
- Ajuste no mesmo dia: `--color-inverse` passa de `--gray-900` para o novo primitivo `--black-800` (`#141d20`, preto com leve tom azul-petróleo, escolhido pelo usuário testando no navegador; o neutro `#141414` foi testado e descartado). `--gray-900` continua só como cor do texto (`#14201a`). Primitivo separado porque texto e fundo de banner evoluem de forma independente: mexer em um não pode repintar o outro. Só o `CTABanner` usa `--color-inverse`; o hero (`--color-inverse-strong`, `--black-900`) não mudou.
- Header, rodapé, `MobileMenu` e `MainNav` passaram de fundo escuro (`--color-inverse`/`--color-inverse-strong`) para claro (`--color-page` + borda `--color-border`), e o `Logo` ganhou a prop `tone` (`inverse` padrão, `default` para fundo claro). Feito antes desta rodada e registrado aqui depois. Por quê: a marca é preto e branco minimalista; o escuro fica só no hero e nos banners.
- Contraste: `--gray-500` (texto secundário) falhava AA sobre `--green-100` (4,1:1) e `--gray-50` (4,2:1) e passava por pouco sobre branco (4,5:1); afetava subtítulo e descrições da seção "Por que escolher". Escurecido de `#6b7a72` para `#627068` (aprovado pelo usuário): 5,2:1 no branco, 4,9:1 no `--gray-50`, 4,7:1 no `--green-100`. Impacto: todo `text-fg-muted` (links do rodapé e do menu, subtítulos, especificações do card, slogan do logo, placeholder) fica um pouco mais escuro.
- Paleta aprovada pelo usuário na home no mesmo dia (visual profissional, sem cansar). Sem validação do cliente/Figma ainda. Para deixar o verde mais suave ou mais forte, ajustar `--green-500` em `tokens.css`.

## 2026-09-20

- `SKILL.md` §2: explicitado por que existem componentes de UI e variantes (projeto escalável) e a regra de crescimento: variante só quando uma tela pede, dentro do `cva` do componente, registrada em `components.md` e neste changelog. Sem mudança de token, componente ou código.

## 2026-09-19 (home)

- Primeira leva de componentes para a home: `Button`, `Icon`, `Badge`, `Eyebrow`, `Input` (ui); `Header`, `Footer`, `Section`, `MainNav`, `MobileMenu`, `SkipLink`; `Logo`, `SearchBar`, `ProjectCard`, `MediaCard`, `FavoriteButton`, `CategoryTile`, `FeatureItem`, `CTABanner` (shared). Registrados em `components.md`.
- Biblioteca de ícones: `lucide-react`, encapsulada em `ui/Icon.tsx`. Marcas (WhatsApp, Instagram, YouTube, Facebook) como SVG próprio em `ui/icons/brand.tsx`.
- Novos: `Button` variante `secondary-inverse` (contorno claro para fundo escuro) e `MediaCard` (não estava no catálogo; a home tem cards de complementares só com imagem, título e preço) e `Eyebrow` (o rótulo em caixa alta se repete 3×, então virou componente, como manda `tokens.md`).
- `CategoryTile` não usa `Chip`: é só um link, sem estado de seleção. `Chip` volta ao backlog.
- Variante `whatsapp` do `Button` usa `--color-primary` + borda clara. Branco sobre `--green-600` dá ~4,3:1 (falha AA em texto pequeno), então o verde-claro não vira fundo em repouso. Se faltar destaque sobre a faixa escura, propor token `--color-whatsapp` (decisão de marca: confirmar).
- Sem novos tokens de cor, raio, sombra ou tipografia. Fotos de exemplo (Unsplash) são temporárias.

## 2026-09-19

- Criação da skill `design-system`: tokens (3 níveis), regras de UX e catálogo inicial. Baseada na referência visual da home (preto-esverdeado, verde, verde-limão, branco).
- Valores de cor, fonte e escala são **aproximados**; pendente confirmação do usuário/Figma.
- Estilização (Tailwind, CSS Modules...) ainda não definida; tokens em CSS variables para funcionar com qualquer uma.

## 2026-09-19 (Tailwind)

- Estilização definida: **Tailwind v4** (config em CSS). Tokens em `src/styles/tokens.css`; primitivos em `:root`, semânticos em `@theme`.
- Paleta padrão do Tailwind desligada; só existem as cores do design system.
- Tokens semânticos renomeados para virarem classes limpas: `color-bg-*` → `color-page/subtle/tint/inverse`, `color-text*` → `color-fg*`, `color-action-primary*` → `color-primary*`, `color-focus-ring` → `color-ring`. Sem impacto: ainda não havia código consumidor.
- `--color-success` separado do verde dos botões (novo primitivo `--success-600`).
- Espaçamento: adotada a escala padrão do Tailwind (removidos os `--space-*`).
- Fontes definidas: Poppins (títulos) + Inter (texto).

## 2026-09-20 (painel do administrador)

- Novos componentes: `Table` e `SidebarNav`. Variantes novas do `Badge` (`success`, `draft`), prop `hideLabel` no `Checkbox` e `defaultValue` no `SearchBar`. Ícones novos: copy, dashboard, file-pen, folder, chart, log-out.
- Nenhum token novo: os tokens de badge e de notificação que já existiam cobriram o painel.
- Layout do painel separado do site (route groups `(site)` e `admin`), porque o painel usa menu lateral e não tem cabeçalho nem rodapé públicos.

## 2026-10-12 (planta humanizada no celular)

- `GaleriaPlantaHumanizada`: no celular a planta já aparece girada 90° e "em pé", ocupando a largura toda, para não obrigar a abrir a tela cheia (a planta ficava pequena na caixa 4:3). A caixa usa a proporção real da imagem; a partir de `lg` volta à caixa 4:3 sem giro. Botão de tela cheia e setas continuam.
- `MediaGallery`: o botão "Ver em tela cheia" (preto, com texto) virou só o ícone (`IconButton`), igual ao da planta humanizada. Por quê: pedido do usuário, o texto poluía a foto; agora as duas galerias usam o mesmo botão discreto.

## 2026-11-26 (página de afiliados)

- `Section` ganhou `width` (`narrow`), `align` (`center`) e `id`; `Tabs` ganhou `appearance="segmented"`; `Icon` ganhou `circle-x`. Por quê: o layout de afiliados enviado pelo usuário usa cabeçalho centralizado sobre uma coluna de ~820px e um seletor de idiomas em pílula. Estender os componentes existentes evitou criar seção e abas novas. Nenhum token novo: as cores do HTML já existiam como tokens.

## 2026-12-08 (player de vídeo sem título do YouTube)

- `VisualizadorDeVideo`: o título e a logo do YouTube ficavam por cima do vídeo nos primeiros segundos (e enquanto o mouse estava em cima), e o YouTube não deixa desligar. Agora o player é mais alto que a moldura e essas faixas ficam fora da vista; a miniatura cobre a tela preta até o vídeo tocar. Por quê: pedido do usuário, aprovado para todos os vídeos do site.
