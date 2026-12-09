/** Converte um link do YouTube ou do Vimeo no endereço de embed (para usar em `<iframe>`). */
export type EmbedOptions = {
  hideControls?: boolean
  /**
   * Começa sem som. Padrão: `true` com `hideControls` (autoplay sem clique só toca mudo). Passe
   * `false` quando o vídeo abre depois de um clique do usuário e pode tocar com som.
   */
  mute?: boolean
  /**
   * Origem da página (`window.location.origin`). Liga a API do player do YouTube, para a página
   * saber quando o vídeo começa a tocar (`postMessage`).
   */
  origem?: string
}

/**
 * Além de ocultar a barra de controles, tira o "cartão" de marca do YouTube (título, avatar do
 * canal, compartilhar, assistir mais tarde, vídeo sugerido e logo do YouTube) que aparece quando o
 * autoplay não pega por causa do som — navegadores só deixam autoplay tocar sem interação do
 * usuário se o vídeo começar mudo.
 */
function aplicarModoLimpo(params: URLSearchParams, mute: boolean): void {
  params.set('controls', '0')
  if (mute) params.set('mute', '1')
  params.set('modestbranding', '1')
  params.set('rel', '0')
  params.set('iv_load_policy', '3')
  params.set('disablekb', '1')
  params.set('playsinline', '1')
}

function ligarApi(params: URLSearchParams, origem: string | undefined): void {
  if (!origem) return
  params.set('enablejsapi', '1')
  params.set('origin', origem)
}

const CODIGO_YOUTUBE = /^[A-Za-z0-9_-]{11}$/
const HOSTS_YOUTUBE = new Set(['youtube.com', 'www.youtube.com', 'm.youtube.com', 'youtu.be'])

/**
 * Código de 11 letras do vídeo num link do YouTube (`watch?v=`, `youtu.be/`, `shorts/`, `embed/`,
 * `live/`), ou `null` se o link não é de um vídeo do YouTube.
 */
export function codigoDoYoutube(link: string): string | null {
  let url: URL
  try {
    url = new URL(link.trim())
  } catch {
    return null
  }
  if (url.protocol !== 'https:' || !HOSTS_YOUTUBE.has(url.hostname.toLowerCase())) return null

  const partes = url.pathname.split('/').filter(Boolean)
  const codigo =
    url.hostname.toLowerCase() === 'youtu.be'
      ? partes[0]
      : partes[0] === 'watch'
        ? url.searchParams.get('v')
        : ['shorts', 'embed', 'live'].includes(partes[0] ?? '')
          ? partes[1]
          : null
  return codigo && CODIGO_YOUTUBE.test(codigo) ? codigo : null
}

/**
 * Miniatura que o próprio YouTube gera para o vídeo. `maxresdefault` (1280px) nem sempre existe;
 * `hqdefault` (480px) existe sempre e serve de reserva.
 */
export function miniaturaDoYoutube(codigo: string, tamanho: 'grande' | 'reserva'): string {
  const arquivo = tamanho === 'grande' ? 'maxresdefault' : 'hqdefault'
  return `https://i.ytimg.com/vi/${codigo}/${arquivo}.jpg`
}

export function embedDeVideo(url: string, options?: EmbedOptions): string {
  try {
    const alvo = new URL(url)
    const host = alvo.hostname.toLowerCase().replace(/^www\.|^m\.|^player\./, '')
    const hideControls = options?.hideControls
    const mute = options?.mute ?? true

    if (host === 'youtu.be') {
      const id = alvo.pathname.slice(1)
      const params = new URLSearchParams()
      params.set('autoplay', '1')
      if (hideControls) aplicarModoLimpo(params, mute)
      ligarApi(params, options?.origem)
      return `https://www.youtube.com/embed/${id}?${params.toString()}`
    }
    if (host === 'youtube.com') {
      const id = alvo.searchParams.get('v') ?? alvo.pathname.split('/').pop()
      const params = new URLSearchParams()
      params.set('autoplay', '1')
      if (hideControls) aplicarModoLimpo(params, mute)
      ligarApi(params, options?.origem)
      return `https://www.youtube.com/embed/${id}?${params.toString()}`
    }
    if (host === 'vimeo.com') {
      const id = alvo.pathname.split('/').pop()
      const params = new URLSearchParams()
      params.set('autoplay', '1')
      if (hideControls) params.set('controls', '0')
      return `https://player.vimeo.com/video/${id}?${params.toString()}`
    }
    return url
  } catch {
    return url
  }
}
