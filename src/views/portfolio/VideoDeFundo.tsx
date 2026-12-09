'use client'

import { useEffect, useRef, useState } from 'react'

type VideoDeFundoProps = {
  codigo: string
  inicio?: number
  titulo: string
  /** Classe que posiciona o vídeo. Padrão: `pf-hero-video` (fundo do topo). */
  className?: string
}

const ORIGEM_DO_PLAYER = 'https://www.youtube-nocookie.com'

/**
 * Vídeo do YouTube tocando mudo, sem controles nem legenda, em loop (no topo e no detalhamento).
 * Entra 600ms depois da página (a foto de capa aparece antes) e surge com um fade quando já está
 * tocando. Pausa quando sai da tela ou quando a aba fica escondida (poupa dados móveis e deixa a
 * página leve) e continua de onde parou quando a pessoa volta. Com "reduzir movimento" ligado no
 * sistema, fica só a foto.
 */
export function VideoDeFundo({
  codigo,
  inicio = 0,
  titulo,
  className = 'pf-hero-video',
}: VideoDeFundoProps) {
  const quadro = useRef<HTMLIFrameElement>(null)
  const [src, setSrc] = useState<string | null>(null)
  const [visivel, setVisivel] = useState(false)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const params = new URLSearchParams({
      autoplay: '1',
      mute: '1',
      loop: '1',
      playlist: codigo,
      controls: '0',
      modestbranding: '1',
      playsinline: '1',
      rel: '0',
      start: String(inicio),
      cc_load_policy: '0',
      iv_load_policy: '3',
      enablejsapi: '1',
      origin: window.location.origin,
    })
    const espera = window.setTimeout(
      () => setSrc(`https://www.youtube-nocookie.com/embed/${codigo}?${params.toString()}`),
      600,
    )
    return () => window.clearTimeout(espera)
  }, [codigo, inicio])

  function aoCarregar() {
    const janela = quadro.current?.contentWindow
    if (!janela) return
    // Desliga a legenda: alguns vídeos ligam sozinhos a legenda automática.
    const comando = (func: string, args: unknown[] = []) =>
      janela.postMessage(JSON.stringify({ event: 'command', func, args }), ORIGEM_DO_PLAYER)
    janela.postMessage(JSON.stringify({ event: 'listening' }), ORIGEM_DO_PLAYER)
    for (const tempo of [300, 1200, 2500, 4500]) {
      window.setTimeout(() => {
        comando('unloadModule', ['captions'])
        comando('unloadModule', ['cc'])
        comando('setOption', ['captions', 'track', {}])
      }, tempo)
    }
    window.setTimeout(() => setVisivel(true), 1500)
  }

  // Pausa fora da tela ou com a aba escondida; volta a tocar quando reaparece.
  useEffect(() => {
    const iframe = quadro.current
    if (!src || !iframe) return
    let naTela = true
    let pausado = false
    const enviar = (func: 'playVideo' | 'pauseVideo') =>
      iframe.contentWindow?.postMessage(
        JSON.stringify({ event: 'command', func, args: [] }),
        ORIGEM_DO_PLAYER,
      )
    const atualizar = () => {
      const deveTocar = naTela && document.visibilityState === 'visible'
      if (deveTocar === !pausado) return
      pausado = !deveTocar
      enviar(deveTocar ? 'playVideo' : 'pauseVideo')
    }
    // Se a pessoa saiu antes de o player ficar pronto, a pausa se perdeu: repete quando ele carrega.
    let repetir: number | undefined
    const aoCarregarPlayer = () => {
      repetir = window.setTimeout(() => {
        if (pausado) enviar('pauseVideo')
      }, 1500)
    }
    const observador = new IntersectionObserver(([entrada]) => {
      naTela = entrada?.isIntersecting ?? true
      atualizar()
    })
    observador.observe(iframe)
    iframe.addEventListener('load', aoCarregarPlayer)
    document.addEventListener('visibilitychange', atualizar)
    return () => {
      window.clearTimeout(repetir)
      observador.disconnect()
      iframe.removeEventListener('load', aoCarregarPlayer)
      document.removeEventListener('visibilitychange', atualizar)
    }
  }, [src])

  if (!src) return null

  return (
    <iframe
      ref={quadro}
      src={src}
      title={titulo}
      allow="autoplay; encrypted-media"
      tabIndex={-1}
      aria-hidden="true"
      onLoad={aoCarregar}
      data-visivel={visivel}
      className={className}
    />
  )
}
