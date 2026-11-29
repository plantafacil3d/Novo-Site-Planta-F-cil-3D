// Textos fixos da página de afiliados (regras e perguntas). Para mudar, edite aqui.

import type { ItemDeRegra } from '@/features/afiliados'

export const introducaoDasRegras =
  'Ao participar do programa de afiliados da Planta Fácil 3D, você concorda em seguir estas regras. Nosso objetivo é manter uma divulgação transparente, profissional e alinhada com as características reais dos produtos.'

export const permitido: ItemDeRegra[] = [
  {
    texto:
      'Divulgar os projetos em Instagram, Facebook, TikTok, YouTube, Pinterest, WhatsApp, sites, blogs e outros canais de comunicação.',
  },
  {
    texto:
      'Apresentar os projetos como produtos divulgados em parceria comercial com a Planta Fácil 3D. Essa comunicação não significa que o afiliado seja proprietário da marca ou representante oficial da empresa.',
  },
  {
    texto:
      'Utilizar imagens, vídeos e materiais promocionais oficiais disponibilizados pela Planta Fácil 3D para promover os projetos, respeitando os limites de uso descritos neste regulamento.',
  },
  {
    texto:
      'Criar vídeos, análises, apresentações, demonstrações e conteúdos próprios sobre os projetos, desde que as informações sejam verdadeiras e correspondam ao produto anunciado.',
  },
  {
    texto:
      'Compartilhar preços e condições comerciais oficiais disponibilizados na página do produto.',
  },
]

export const proibido: ItemDeRegra[] = [
  {
    destaque: 'Promessas enganosas:',
    texto:
      'é expressamente proibido oferecer, prometer ou anunciar qualquer benefício, serviço, material ou vantagem que não esteja especificado na descrição do produto. Não prometa entregas, projetos complementares, alterações, personalizações ou serviços que não estejam incluídos na compra.',
  },
  {
    destaque: 'Informações falsas:',
    texto:
      'é proibido apresentar informações incorretas sobre dimensões, características, ambientes, materiais, conteúdo ou qualquer outro detalhe do projeto.',
  },
  {
    destaque: 'Uso indevido da marca:',
    texto:
      'é proibido utilizar o nome, logotipo ou identidade visual da Planta Fácil 3D de maneira ilegítima, criar páginas que se passem por canais oficiais da empresa ou transmitir a impressão de que você é proprietário ou representante oficial da marca sem autorização.',
  },
  {
    destaque: 'Alteração de ofertas:',
    texto:
      'é proibido modificar preços, criar descontos não autorizados ou oferecer condições comerciais diferentes das disponibilizadas oficialmente.',
  },
  {
    destaque: 'Propaganda enganosa:',
    texto:
      'é proibido utilizar imagens ou vídeos que representem características inexistentes no projeto anunciado, induzindo o comprador ao erro.',
  },
  {
    destaque: 'Práticas abusivas:',
    texto:
      'é proibido utilizar spam, informações falsas, anúncios fraudulentos ou qualquer estratégia que prejudique a reputação da Planta Fácil 3D.',
  },
]

export const introducaoDosMateriais =
  'A Planta Fácil 3D permite que seus afiliados utilizem pequenos trechos dos vídeos publicados em seu canal oficial do YouTube, exclusivamente para fins de divulgação comercial, criação de anúncios e produção de conteúdos promocionais dos projetos.'

export const materiaisPermitido: ItemDeRegra[] = [
  {
    texto:
      'Utilizar pequenos cortes e trechos dos vídeos oficiais para ilustrar anúncios e publicações comerciais.',
  },
  {
    texto:
      'Editar esses trechos, combinando-os com textos, narrações, legendas, chamadas promocionais e outros elementos próprios.',
  },
  {
    texto:
      'Utilizar fotografias e imagens disponibilizadas nas páginas dos projetos no site para ilustrar anúncios, publicações e materiais de divulgação.',
  },
  {
    texto:
      'Criar vídeos promocionais próprios utilizando esses materiais, desde que sejam respeitadas as características reais do produto.',
  },
]

export const materiaisProibido: ItemDeRegra[] = [
  {
    texto:
      'Baixar e republicar vídeos completos do canal oficial da Planta Fácil 3D em outros canais, páginas ou perfis.',
  },
  { texto: 'Utilizar vídeos completos como se fossem conteúdos próprios.' },
  { texto: 'Reproduzir integralmente os vídeos em canais pessoais, comerciais ou de terceiros.' },
  {
    texto: 'Distribuir, vender ou disponibilizar os vídeos originais como materiais independentes.',
  },
]

export const perguntasFrequentes = [
  {
    title: 'Quem pode se afiliar?',
    content:
      'O programa foi pensado para arquitetos, e também pode receber designers de interiores, engenheiros e estudantes da área.',
  },
  {
    title: 'Preciso pagar para participar?',
    content: 'Não. A afiliação é gratuita.',
    defaultOpen: true,
  },
  {
    title: 'Quanto recebo por venda?',
    content:
      'Cada produto tem uma comissão específica. Na hora de se afiliar, você confere quanto vai receber por venda. O dono do produto pode alterar o preço, e a comissão aumenta ou diminui conforme essa mudança.',
  },
  {
    title: 'Como e quando recebo?',
    content:
      'Você precisa ter uma conta cadastrada na Hotmart ou em outra plataforma, de acordo com o produto escolhido. Os pagamentos são automáticos: após a venda, a própria plataforma paga a Planta Fácil 3D e o afiliado.',
  },
  {
    title: 'Posso fazer anúncios pagos com meu link?',
    content:
      'Sim. Você pode criar anúncios para divulgar os projetos, desde que siga as Regras gerais do programa de afiliados.',
  },
]
