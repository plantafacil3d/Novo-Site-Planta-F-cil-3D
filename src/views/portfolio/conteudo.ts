/**
 * Conteúdo do portfólio (`/portfolio`), copiado da página aprovada pelo Herkullys (pasta
 * "PORTFOLIO PARA O SITE") e traduzido para o inglês a pedido dele: o público são recrutadores de
 * língua inglesa, então a página é só em inglês e o tradutor do site não mexe nela (ver
 * `PortfolioView`). Regras que vieram com ela: não alterar os textos sem ele pedir; nunca
 * "self-taught"; local só "Brazil"; WhatsApp sempre o do Planta Fácil 3D, com a mensagem em inglês.
 */

import type { IconName } from '@/components/ui/Icon'
import { urlWhatsapp } from '@/features/site'

const pasta = '/images/portfolio'

export const fotos = {
  avatar: `${pasta}/avatar.jpg`,
  sobre: `${pasta}/sobre.jpg`,
  trabalhando: `${pasta}/trabalhando.jpg`,
  citacao: `${pasta}/citacao-retrato.jpg`,
  contato: `${pasta}/contato_pb.jpg`,
  fachadaRender: `${pasta}/fachada_render.jpg`,
  fachadaTecnica: `${pasta}/fachada_tecnica.jpg`,
  qrWhatsapp: `${pasta}/qr_whatsapp.png`,
} as const

/** Currículo em inglês (botões "Download résumé" e "Résumé"). */
export const curriculo = '/arquivos/Herkullys_Silva_Resume_Canada.pdf'

export const email = 'arquiteto.herkullys@gmail.com'
export const linkedin = 'https://www.linkedin.com/in/herkullys-de-sousa-silva/'
export const canalYoutube = 'https://www.youtube.com/@plantafacil3d/videos'

/**
 * Número do WhatsApp do Planta Fácil 3D escrito por extenso (com o 9; o link `wa.me` usa o cadastro
 * antigo, sem ele). O mesmo do currículo. Mostrado no contato para quem prefere ver o número.
 */
export const telefone = '+55 (99) 99207-6875'

/** WhatsApp do Planta Fácil 3D (nunca o pessoal), com a mensagem pronta em inglês. */
export const whatsapp = urlWhatsapp(
  "Hi Herkullys, I saw your portfolio and I'd like to talk about an opportunity on our team.",
)

/** Vídeo de fundo do topo: tour do projeto P18. */
export const videoDoTopo = { codigo: 'ZlYG3uCnbuA', inicio: 12 } as const

export const tagsDoTopo = [
  'Construction documents',
  'BIM · Archicad · IFC',
  'Unreal Engine 5',
  'Virtual tours',
]

export type Numero = {
  valor: number
  casas?: number
  sufixo?: string
  legenda: string
}

export const numeros: Numero[] = [
  { valor: 269, sufixo: 'K', legenda: 'YouTube subscribers' },
  { valor: 7.4, casas: 1, sufixo: 'M', legenda: 'views on the most-watched tour' },
  { valor: 38, legenda: 'projects presented on video' },
  { valor: 5, sufixo: '+', legenda: 'years designing (since 2021)' },
]

export const fatos = [
  { rotulo: 'Degree', valor: 'Architecture and Urbanism · 2021' },
  { rotulo: 'Based in', valor: 'Brazil' },
  { rotulo: 'Seeking', valor: 'Architectural Designer · BIM' },
  { rotulo: 'Available', valor: 'Relocation to Canada or the US' },
]

export type Etapa = {
  numero: string
  icone: IconName
  titulo: string
  texto: string
  ferramenta: string
}

export const etapas: Etapa[] = [
  {
    numero: '01',
    icone: 'pencil',
    titulo: 'Concept',
    texto: 'Design brief, site analysis and a preliminary massing study.',
    ferramenta: 'SketchUp',
  },
  {
    numero: '02',
    icone: 'box',
    titulo: 'BIM model',
    texto: 'Parametric modeling, quantity takeoffs and coordination via IFC.',
    ferramenta: 'Archicad · IFC',
  },
  {
    numero: '03',
    icone: 'layout-grid',
    titulo: 'Construction documents',
    texto: 'Floor plans, sections, elevations, construction details and sheets for the job site.',
    ferramenta: 'Archicad · AutoCAD',
  },
  {
    numero: '04',
    icone: 'eye',
    titulo: 'Visualization',
    texto: 'Photorealistic renders, animations and real-time virtual tours.',
    ferramenta: 'Unreal Engine 5 · Twinmotion',
  },
]

export type TipoDeProjeto = 'sobrado' | 'terrea'

export const filtrosDeProjeto: { valor: TipoDeProjeto | 'todos'; rotulo: string }[] = [
  { valor: 'todos', rotulo: 'All' },
  { valor: 'sobrado', rotulo: 'Two-story' },
  { valor: 'terrea', rotulo: 'Single-story' },
]

export type ProjetoDoPortfolio = {
  codigo: string
  titulo: string
  detalhes: string
  tipo: TipoDeProjeto
}

export const projetos: ProjetoDoPortfolio[] = [
  {
    codigo: 'EwvPemppoJM',
    titulo: 'Small modern two-story house',
    detalhes: '3 bedrooms · 10×20 m lot',
    tipo: 'sobrado',
  },
  {
    codigo: 'p3jDfKvp8p4',
    titulo: 'Small modern house',
    detalhes: '2 bedrooms · pool',
    tipo: 'terrea',
  },
  {
    codigo: '-CyYjD9HjdE',
    titulo: 'Modern house, 170 m²',
    detalhes: '3 bedrooms · garage',
    tipo: 'terrea',
  },
  {
    codigo: 'ZlYG3uCnbuA',
    titulo: 'Modern single-story house',
    detalhes: '3 bedrooms · 12×25 m lot',
    tipo: 'terrea',
  },
  {
    codigo: 'qOgGFec2jBg',
    titulo: 'Modern two-story house',
    detalhes: '4 bedrooms · 7×25 m lot',
    tipo: 'sobrado',
  },
  {
    codigo: 'Sa_sqHYesbk',
    titulo: 'Compact two-story house',
    detalhes: '4 bedrooms · 7×20 m lot',
    tipo: 'sobrado',
  },
]

export const vantagensDoModeloUnico = [
  'One model: floor plan, sections, takeoffs and render',
  'Consistent dimensions between the drawing and the image',
  'Fast revisions, without redoing the visualization',
]

export type Prancha = {
  arquivo: string
  titulo: string
  codigo: string
  largura: number
  altura: number
  alt: string
  /**
   * Recorte da imagem quando ela não cabe inteira no espaço: proporção da moldura e o ponto que
   * fica visível (classes do Tailwind, ex.: `aspect-3/2 object-cover object-top`).
   */
  enquadramento?: string
}

export const pranchas: Prancha[] = [
  {
    arquivo: `${pasta}/pranchas/planta-baixa.png`,
    titulo: 'Floor plan',
    codigo: 'ARQ-01 · Ground floor',
    largura: 925,
    altura: 1137,
    alt: 'Dimensioned ground-floor plan with a two-car garage, TV room, kitchen with island, laundry, bathroom, pool and permeable area, showing areas, levels and section and elevation markers',
  },
  {
    arquivo: `${pasta}/pranchas/fachada-frontal-01.jpg`,
    titulo: 'Front elevation',
    codigo: 'FAC-01 · 1:50',
    largura: 1600,
    altura: 1289,
    enquadramento: 'aspect-3/2 object-cover object-top',
    alt: 'Rendered front elevation at 1:50: gable roof, brick cladding, tall glazed window, stone walls, balcony with glass railing and planter, with dimensions and material callouts',
  },
  {
    arquivo: `${pasta}/pranchas/quadro-de-esquadrias.svg`,
    titulo: 'Door and window schedule',
    codigo: 'ESQ-01 · BIM',
    largura: 620,
    altura: 300,
    alt: 'Door and window schedule generated from the BIM model: windows J1 and J2, doors P1 and P2 and glass door PV1, with sizes, sill heights and quantities',
  },
]

/**
 * Fotos ilustrativas da casa da fachada frontal, na galeria abaixo das pranchas. Todas em pé (3:4),
 * 1344×1800, reduzidas dos originais da pasta "FOTOS ILUSTRATIVAS".
 */
export const fotosDaCasa = [
  {
    src: `${pasta}/fotos/casa-01.jpg`,
    alt: 'Two-story house with a gable roof, exposed brick band, tall glazed window, balcony with glass railing and covered garage',
  },
  {
    src: `${pasta}/fotos/casa-02.jpg`,
    alt: 'Low-angle view of the facade: metal roof with skylights, glass balcony and exposed brick pillar next to the tall window',
  },
  {
    src: `${pasta}/fotos/casa-03.jpg`,
    alt: 'Perspective view of the house from the street, with a garden, stepping-stone path across the lawn and slatted gate',
  },
  {
    src: `${pasta}/fotos/casa-04.jpg`,
    alt: 'Entrance detail: wooden door, exposed brick wall, white canopy and planter',
  },
  {
    src: `${pasta}/fotos/casa-05.jpg`,
    alt: 'Straight-on front facade with garage, glass balcony, exposed brick and a tall window reaching the roof',
  },
]

/** Vídeo rolando pelas pranchas de projetos, em "Detalhamento técnico". */
export const videoDasPranchas = {
  codigo: 'XNZMVWyZf5Y',
  titulo: 'Drawing sheets in motion',
  detalhes: 'Scrolling through the details',
} as const

export const entregas = [
  { titulo: 'Dimensioned floor plans', texto: 'Layout, dimensions, areas and levels' },
  { titulo: 'Sections and elevations', texto: 'Heights, materials, roofing' },
  { titulo: 'Construction details', texto: 'Walls, doors and windows, waterproofing' },
  { titulo: 'Quantity takeoffs', texto: 'Schedules extracted from BIM' },
]

export const fluxoBim = [
  {
    chave: '01 · AUTHORING',
    titulo: 'Archicad',
    texto: 'Parametric model with walls, slabs, doors and windows, zones and properties.',
  },
  {
    chave: '02 · EXCHANGE',
    titulo: 'IFC / OpenBIM',
    texto: 'IFC export for coordination between disciplines and clash detection.',
  },
  {
    chave: '03 · TEAM',
    titulo: 'Revit and others',
    texto: 'Ready for the workflows of firms in Canada and the US that use Revit every day.',
  },
]

export type VideoEmDestaque = { codigo: string; titulo: string; detalhes: string }

export const videoPrincipal: VideoEmDestaque = {
  codigo: 'EwvPemppoJM',
  titulo: 'Modern two-story house · 3 bedrooms · 10×20 m lot',
  detalhes: '7.4M views · Unreal Engine 5',
}

export const videosLaterais: VideoEmDestaque[] = [
  {
    codigo: 'p3jDfKvp8p4',
    titulo: 'Modern house · 2 bedrooms',
    detalhes: '2.9M views',
  },
  { codigo: '-CyYjD9HjdE', titulo: 'Modern house · 170 m²', detalhes: '2M views' },
]

/** `cor` é o nome da variável de `theme.css` com a cor da marca. */
export type Software = {
  nome: string
  icone: string
  cor: string
  nivel: string
  dominio: number
  texto: string
}

export const softwares: Software[] = [
  {
    nome: 'Archicad',
    icone: `${pasta}/softwares/archicad.svg`,
    cor: '--pf-tool-archicad',
    nivel: 'Advanced',
    dominio: 93,
    texto: 'BIM, construction documents, IFC.',
  },
  {
    nome: 'SketchUp',
    icone: `${pasta}/softwares/sketchup.svg`,
    cor: '--pf-tool-sketchup',
    nivel: 'Advanced',
    dominio: 92,
    texto: 'Design studies and 3D modeling.',
  },
  {
    nome: 'Unreal Engine 5',
    icone: `${pasta}/softwares/unrealengine.svg`,
    cor: '--pf-tool-unreal',
    nivel: 'Advanced',
    dominio: 98,
    texto: 'Real-time tours, renders and animations.',
  },
  {
    nome: 'Twinmotion',
    icone: `${pasta}/softwares/twinmotion.svg`,
    cor: '--pf-tool-twinmotion',
    nivel: 'Advanced',
    dominio: 88,
    texto: 'Quick presentations and videos.',
  },
  {
    nome: 'AutoCAD',
    icone: `${pasta}/softwares/autocad.svg`,
    cor: '--pf-tool-autocad',
    nivel: 'Proficient',
    dominio: 65,
    texto: '2D drafting and revisions.',
  },
]

/**
 * "Na prática": um vídeo por software, depois de "Softwares que eu domino". `software` é o `nome`
 * de um item de `softwares` (de lá vêm o ícone e a cor da marca).
 * PROVISÓRIO: os códigos e textos abaixo são temporários; trocar pelos vídeos que o Herkullys escolher.
 */
export type VideoDeSoftware = VideoEmDestaque & {
  software: string
  texto: string
  /** Diferencial: o vídeo já toca mudo no cartão e o cartão ganha o selo. */
  destaque?: boolean
}

export const videosDeSoftware: VideoDeSoftware[] = [
  {
    software: 'Unreal Engine 5',
    codigo: 'Y5UlcMs_BE4',
    titulo: 'Real-time virtual tour',
    detalhes: 'Unreal Engine 5',
    texto:
      'Clients walk through the house before it is built, with real lighting, materials and furniture.',
    destaque: true,
  },
  {
    software: 'SketchUp',
    codigo: 'nHAEPGiO4Yw',
    titulo: 'Design study and 3D modeling',
    detalhes: 'SketchUp',
    texto: 'Massing and design studies, quick to adjust together with the client.',
  },
  {
    software: 'Archicad',
    codigo: 'tuqkhGRHX7Q',
    titulo: 'From BIM model to drawing sheets',
    detalhes: 'Archicad · BIM',
    texto:
      'A single model produces floor plans, sections, takeoffs and the construction documents.',
  },
]
