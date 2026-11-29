import type { ProdutoLigado } from '@/features/produtos-cadastro'

export type EtapaId =
  | 'informacoes'
  | 'imagens'
  | 'plantaHumanizada'
  | 'caracteristicas'
  | 'itens'
  | 'exemplos'
  | 'previas'
  | 'marketing'
  | 'complementares'
  | 'variacoes'
  | 'decoracao'
  | 'entrega'

/** Situação de uma aba no menu: completa, com pendência ou opcional ainda sem conteúdo. */
export type SituacaoDaEtapa = 'complete' | 'pending' | 'optional'

export type SimNao = '' | 'sim' | 'nao'

/**
 * Arquivo escolhido no formulário. `arquivo` existe quando acabou de ser enviado pelo usuário;
 * um arquivo que já estava salvo (na edição) vem sem ele, só com os dados de exibição.
 */
export type ArquivoEscolhido = {
  id: string
  nomeArquivo: string
  /** Em bytes. */
  tamanho: number
  /** Tipo MIME informado pelo navegador (pode vir vazio em alguns sistemas). */
  tipo: string
  arquivo?: File
}

export type ImagemProjeto = ArquivoEscolhido & {
  /** Endereço da prévia (local enquanto não enviada). */
  url: string
}

/** Uma linha da lista "Informações da planta" de um pavimento. Números ficam como texto digitado
 *  (a conversão mora em `rules.ts`/`schemas.ts`, igual ao resto do formulário). */
export type ItemDaPlanta = {
  id: string
  nome: string
  /** Só o número, vírgula decimal (ex.: "24,36"); vazio = sem metragem. O "m²" é só de exibição. */
  metragem: string
  /** Número desenhado na imagem (ex.: "3"); vazio = sem bolinha. */
  numeroBolinha: string
}

/** Um cartão de pavimento na aba "Planta humanizada". */
export type PavimentoProjeto = {
  id: string
  /** '' = sem nome customizado: a tela mostra o padrão calculado pela posição ("Pavimento N"). */
  nome: string
  imagem: ImagemProjeto | null
  itens: ItemDaPlanta[]
}

export type AnexoProjeto = ArquivoEscolhido

export type EntregaComplementar = '' | 'link' | 'pdf'

export type ComplementarProjeto = {
  id: string
  titulo: string
  /** Texto digitado, em reais (ex.: "1.299,90"). */
  valor: string
  descricao: string
  entrega: EntregaComplementar
  link: string
  /** Link de venda (Hotmart ou outra plataforma), opcional; não é o link de entrega. */
  checkoutUrl: string
  /** Ícone escolhido (valor de `iconesDeComplementar`, catalogo.ts); '' = o padrão (documento). */
  icone: string
  pdf: AnexoProjeto | null
}

/** Um comentário da aba Marketing (cartão com estrelas na página pública). Escrito pelo admin. */
export type ComentarioDoCadastro = {
  id: string
  /** Estrelas, de 1 a 5. */
  nota: number
  texto: string
  nome: string
  /** Cidade e estado, como deve aparecer (ex.: "São Luís-MA"). */
  cidade: string
}

/** Legenda de uma foto de obra de cliente (aba Marketing). Os dois campos são opcionais. */
export type LegendaDaObra = {
  /** '' = sem situação; senão um valor de `etapasDaObra` (catalogo.ts). */
  etapa: string
  /** Cidade e estado, como deve aparecer (ex.: "Teresina-PI"). */
  cidade: string
}

/** Outro projeto ligado a este como variação (aba "Variações"): o que a aba mostra dele. */
export type ProjetoVinculado = {
  id: string
  /** "Código do projeto" digitado no cadastro; sem ele, o PF-xxxx automático. */
  codigo: string
  titulo: string
  /** Rascunho não aparece no site, mesmo ligado. */
  publicado: boolean
}

/**
 * Tudo que o formulário guarda. Números e preços ficam como texto digitado; a conversão e a
 * conferência são feitas em `schemas.ts`. O formulário nasce vazio (`dadosVazios`).
 */
export type DadosProjeto = {
  // 1. Informações Gerais
  titulo: string
  /** Código manual digitado pelo admin, sempre em maiúsculas: liga o projeto a um vídeo do YouTube. */
  codigoYoutube: string
  precoNormal: string
  precoPromocional: string
  categoria: string
  estilo: string
  resumo: string
  descricao: string
  ambientes: string
  indicadoPara: string
  aplicacoes: string
  perfilTerreno: string
  /** Digitado como número (capacidade de pessoas); vira "Até N pessoas" na página pública. */
  familiaCapacidade: string
  tags: string[]
  videoUrl: string
  checkoutUrl: string
  // 2. Imagens
  imagemPrincipal: ImagemProjeto | null
  imagens: ImagemProjeto[]
  // 2.1 Planta humanizada (aba própria, opcional). Nome diferente de `pavimentos` (abaixo, o
  // número de pavimentos do imóvel, aba Características) para não colidir com ele.
  plantaHumanizada: PavimentoProjeto[]
  // 3. Características
  larguraTerreno: string
  profundidadeTerreno: string
  areaConstruida: string
  quartos: string
  suites: string
  suiteMaster: string
  banheiros: string
  lavabo: string
  vagas: string
  pavimentos: string
  piscina: SimNao
  areaGourmet: SimNao
  // 4. Itens incluídos
  itens: string[]
  // 5. Arquivos de exemplo (ids da biblioteca)
  arquivosExemplo: string[]
  // 5.1 Prévias do projeto (aba própria, opcional): fotos de plantas e detalhamentos que a página
  // pública mostra antes da compra. Sem nenhuma, a seção não aparece no site.
  imagensPrevia: ImagemProjeto[]
  // 5.2 Marketing (aba própria, opcional): seção "O que nossos clientes dizem" da página pública.
  // Sem nenhum print, a seção inteira não aparece; sem comentários, só a fileira deles some.
  imagensDepoimento: ImagemProjeto[]
  comentariosClientes: ComentarioDoCadastro[]
  // Seção "Do projeto à obra" (também na aba Marketing): até 5 fotos de obras de clientes e a
  // legenda de cada uma, pelo id da foto. Sem fotos, a seção não aparece.
  imagensObra: ImagemProjeto[]
  legendasObra: Record<string, LegendaDaObra>
  // Faixa "N clientes já compraram este projeto" (também na aba Marketing), no topo da página.
  // Texto digitado, como os outros números. Sem clientes, a faixa não aparece.
  provaSocialClientes: string
  /** Nota de 1 a 5 com uma casa decimal (ex.: "4,9"); vazio = sem estrelas nem nota. */
  provaSocialNota: string
  // 6. Complementares
  complementares: ComplementarProjeto[]
  // 6.1 Variações do projeto (aba própria, opcional): projetos ligados À MÃO. Os de mesmo
  // `codigoYoutube` entram sozinhos e não ficam aqui.
  variacoesManuais: ProjetoVinculado[]
  // 6.2 Produtos (aba própria, opcional): produtos do cadastro geral ligados a este projeto, na
  // ordem da seção "Decore como no projeto". Gravados junto com o projeto.
  produtosLigados: ProdutoLigado[]
  // 7. Entrega
  entregaArquivos: AnexoProjeto[]
  entregaLink: string
}

/** Arquivo da biblioteca de exemplos do arquiteto (aba 5), para marcar nos checkboxes. */
export type ArquivoDeExemplo = {
  id: string
  nome: string
  tipoMime: string
  tamanhoBytes: number
}

export type ModoSalvar = 'rascunho' | 'completo'

/** Erros de uma etapa: mensagem por campo (`titulo`, `plantaHumanizada.0.imagem`, ...). */
export type ErrosDaEtapa = Record<string, string>

// ── Arquivos ─────────────────────────────────────────────────────────────────────────────────────

/** Para que serve o arquivo no projeto. Decide o tipo aceito, a pasta e se o acesso é público. */
export type PapelDoArquivo =
  | 'principal'
  | 'galeria'
  | 'planta'
  | 'previa'
  | 'depoimento'
  | 'obra'
  | 'entrega'
  | 'complementar_pdf'

/** O que a conferência precisa saber de um arquivo (um `File` do navegador já se encaixa). */
export type MetaArquivo = { nomeArquivo: string; tamanho: number; tipo: string }

/** Arquivo como viaja para o servidor: sem o `File` (que não vai na ação) e com o aviso se já foi gravado. */
export type ArquivoDoPayload = MetaArquivo & { id: string; salvo: boolean }

type DadosComArquivos<A extends MetaArquivo> = Omit<
  DadosProjeto,
  | 'imagemPrincipal'
  | 'imagens'
  | 'imagensPrevia'
  | 'imagensDepoimento'
  | 'imagensObra'
  | 'plantaHumanizada'
  | 'entregaArquivos'
  | 'complementares'
> & {
  imagemPrincipal: A | null
  imagens: A[]
  imagensPrevia: A[]
  imagensDepoimento: A[]
  imagensObra: A[]
  plantaHumanizada: (Omit<PavimentoProjeto, 'imagem'> & { imagem: A | null })[]
  entregaArquivos: A[]
  complementares: (Omit<ComplementarProjeto, 'pdf'> & { pdf: A | null })[]
}

/** Dados vistos pela conferência (`schemas.ts`): só o que ela lê dos arquivos. As variações só
 *  contam (na tela são projetos; no payload, ids), por isso aceitam qualquer um dos dois. */
export type DadosValidaveis = Omit<
  DadosComArquivos<MetaArquivo>,
  'variacoesManuais' | 'produtosLigados'
> & {
  variacoesManuais: readonly unknown[]
  produtosLigados: readonly unknown[]
}

/** O que o formulário envia ao servidor para gravar. Das variações, só os ids. */
export type PayloadProjeto = Omit<
  DadosComArquivos<ArquivoDoPayload>,
  'variacoesManuais' | 'produtosLigados'
> & {
  variacoesManuais: string[]
  /** Ids dos produtos da aba Produtos, na ordem da seção. */
  produtosLigados: string[]
}

// ── Gravação ─────────────────────────────────────────────────────────────────────────────────────

/** O projeto pronto para o banco: números de verdade, preços em centavos, vazio virou `null`. */
export type CadastroGravavel = {
  titulo: string
  codigoYoutube: string | null
  categoria: string | null
  estilo: string | null
  precoCentavos: number | null
  precoPromocionalCentavos: number | null
  resumo: string | null
  descricao: string | null
  ambientes: string | null
  indicadoPara: string | null
  aplicacoes: string | null
  perfilTerreno: string | null
  familiaCapacidade: number | null
  tags: string[]
  videoUrl: string | null
  checkoutUrl: string | null
  larguraM: number | null
  profundidadeM: number | null
  areaConstruidaM2: number | null
  quartos: number | null
  suites: number | null
  suiteMaster: number | null
  banheiros: number | null
  lavabo: number | null
  vagas: number | null
  pavimentos: number | null
  piscina: boolean | null
  areaGourmet: boolean | null
  itens: string[]
  entregaLink: string | null
  /** Comentários da aba Marketing, na ordem da tela (coluna `comentarios_clientes`, jsonb). */
  comentariosClientes: ComentarioGravavel[]
  /** Legendas das fotos de obras (coluna `obras_clientes`, jsonb), na ordem das fotos. */
  obrasClientes: ObraGravavel[]
  /** Faixa de prova social (colunas `prova_social_clientes` e `prova_social_nota`). */
  provaSocialClientes: number | null
  provaSocialNota: number | null
}

/** Um comentário pronto para gravar: textos sem espaços nas pontas. */
export type ComentarioGravavel = Omit<ComentarioDoCadastro, 'id'>

/** Legenda de uma foto de obra pronta para gravar, ligada à foto pelo id do arquivo. Vazio = `null`. */
export type ObraGravavel = { arquivoId: string; etapa: string | null; cidade: string | null }

export type ComplementarGravavel = {
  id: string
  titulo: string | null
  valorCentavos: number | null
  descricao: string | null
  entrega: 'link' | 'pdf' | null
  link: string | null
  checkoutUrl: string | null
  /** `null` = ícone padrão. */
  icone: string | null
  ordem: number
}

/** Uma linha de `pavimento_itens`, pronta para gravar. */
export type ItemDaPlantaGravavel = {
  id: string
  nome: string
  metragemM2: number | null
  numeroBolinha: number | null
  ordem: number
}

/** Um pavimento pronto para gravar (`projeto_pavimentos`); a imagem viaja à parte, como arquivo. */
export type PavimentoGravavel = {
  id: string
  /** `null` = sem nome customizado. */
  nome: string | null
  ordem: number
  itens: ItemDaPlantaGravavel[]
}

export type ProjetoCriado = { id: string; codigo: string; slug: string }

/** Um arquivo gravado, com tudo que a tela de edição precisa (nome, tamanho e o papel dele). */
export type ArquivoCompletoDoBanco = {
  id: string
  papel: PapelDoArquivo
  complementarId: string | null
  /** Pavimento a que a imagem pertence (só o papel `planta`). */
  pavimentoId: string | null
  caminho: string
  nomeOriginal: string
  tamanhoBytes: number
  tipoMime: string
  ordem: number
}

/** Um pavimento como está gravado (linha de `projeto_pavimentos` + seus `pavimento_itens`). */
export type PavimentoDoBanco = {
  id: string
  nome: string | null
  ordem: number
  itens: ItemDaPlantaGravavel[]
}

/** O projeto como está gravado, para carregar a tela de edição: dados, complementares e arquivos. */
export type CadastroCompletoDoBanco = CadastroGravavel & {
  id: string
  /** Endereço público do projeto (parte final do link). Em rascunho acompanha o título; publicado,
   *  fica fixo (skill `arquitetura`: URLs estáveis, ver `references/stack.md`). */
  slug: string
  complementares: ComplementarGravavel[]
  /** Cartões de pavimento da aba "Planta humanizada". Nome diferente de `pavimentos` (herdado de
   *  `CadastroGravavel`: o número de pavimentos do imóvel) para não colidir com ele. */
  plantaHumanizada: PavimentoDoBanco[]
  arquivos: ArquivoCompletoDoBanco[]
  /** Ids dos arquivos da biblioteca vinculados a este projeto (aba 5). */
  arquivosExemplo: string[]
  /** Projetos ligados à mão (aba "Variações"), dos dois lados do par. */
  variacoesManuais: ProjetoVinculado[]
}

/** Um arquivo do projeto original e como ele fica na cópia (id novo, ligado aos itens novos). */
export type ArquivoACopiar = {
  origem: ArquivoCompletoDoBanco
  id: string
  complementarId: string | null
  pavimentoId: string | null
  /** Número no nome da imagem (galeria, plantas...); `null` nos papéis sem número. */
  numero: number | null
}

/** Tudo que a duplicação grava: o cadastro e os itens com ids novos, e os arquivos a copiar. */
export type PlanoDeCopia = {
  cadastro: CadastroGravavel
  complementares: ComplementarGravavel[]
  pavimentos: PavimentoGravavel[]
  arquivos: ArquivoACopiar[]
}

/** Os dados do cadastro que entram no nome e no texto alternativo das imagens. */
export type DadosDoNomeDaImagem = Pick<
  CadastroGravavel,
  'categoria' | 'larguraM' | 'profundidadeM' | 'quartos' | 'suites' | 'suiteMaster'
>

/** Um arquivo que já está gravado (linha em `projeto_arquivos`). */
export type ArquivoGravado = {
  id: string
  papel: PapelDoArquivo
  complementarId: string | null
  pavimentoId: string | null
  caminho: string
  tamanhoBytes: number
  ordem: number
}

export type NovoArquivoProjeto = {
  id: string
  projetoId: string
  papel: PapelDoArquivo
  complementarId: string | null
  pavimentoId: string | null
  caminho: string
  nomeOriginal: string
  tamanhoBytes: number
  tipoMime: string
  ordem: number
}

/** O que o servidor lê do projeto gravado para decidir se pode publicar. */
export type EstadoParaPublicar = {
  entregaLink: string | null
  complementares: { id: string; entrega: 'link' | 'pdf' | null }[]
  /** Cada pavimento cadastrado precisa ter uma imagem entre os `arquivos` abaixo. */
  plantaHumanizada: { id: string }[]
  arquivos: { papel: PapelDoArquivo; complementarId: string | null; pavimentoId: string | null }[]
}

/** Resposta das ações do servidor: ou deu certo (com o que a ação devolve) ou vem a mensagem do problema. */
export type ResultadoCadastro<T extends object = object> =
  ({ ok: true; mensagem: string } & T) | { ok: false; mensagem: string }

/** Resultado de UM item dentro de uma ação em lote: mesmo formato de `ResultadoCadastro`, com o id do
 *  item para o chamador casar a resposta com o arquivo que a gerou. */
export type ResultadoDoItem<T extends object = object> = { id: string } & ResultadoCadastro<T>
