'use client'

import { useEffect, useRef, useState } from 'react'

import { cn } from '../ui/cn'
import { Icon } from '../ui/Icon'
import { Modal } from '../ui/Modal'
import { Foto } from './Foto'
import { codigoDoYoutube, embedDeVideo, miniaturaDoYoutube } from './videoEmbed'

type VisualizadorDeVideoProps = {
  /** Link do vídeo (YouTube ou Vimeo). */
  src: string
  open: boolean
  onClose: () => void
  /** Nome acessível da janela e do player (ex.: "Vídeo do projeto"). */
  label: string
  /** Nome do botão de fechar, para páginas em outro idioma. Padrão: "Fechar". */
  labelFechar?: string
}

const ORIGEM_DO_YOUTUBE = 'https://www.youtube.com'
/** Se o player não avisar que começou (bloqueador, rede lenta), a capa sai assim mesmo. */
const ESPERA_MAXIMA_DA_CAPA = 6000

/**
 * Vídeo em tela cheia, no mesmo visual do `Lightbox`: fundo escurecido e desfocado, o player
 * centralizado e o botão de fechar no canto da tela, fora de cima do vídeo. O player entra limpo
 * (sem barra de controles nem cartões do YouTube); o som liga normal, porque o vídeo só nasce
 * depois do clique em "Assistir".
 */
export function VisualizadorDeVideo({
  src,
  open,
  onClose,
  label,
  labelFechar,
}: VisualizadorDeVideoProps) {
  const codigo = codigoDoYoutube(src)

  return (
    <Modal open={open} onClose={onClose} label={label} labelFechar={labelFechar} immersive>
      {/* A moldura do `Modal` cobre a tela toda: clicar no escuro em volta do vídeo fecha. O recuo
          de cima reserva a faixa do botão de fechar. */}
      <div
        className="flex h-full items-center justify-center px-4 pt-16 pb-6 lg:px-24"
        onClick={(event) => {
          if (event.target === event.currentTarget) onClose()
        }}
      >
        {codigo ? (
          <PlayerDoYoutube src={src} codigo={codigo} label={label} />
        ) : (
          <iframe
            src={embedDeVideo(src, { hideControls: true, mute: false })}
            title={label}
            allow="autoplay; encrypted-media; picture-in-picture"
            allowFullScreen
            className="aspect-video w-full max-w-5xl rounded-lg bg-inverse-strong"
          />
        )}
      </div>
    </Modal>
  )
}

/**
 * Player do YouTube sem o título e a logo por cima. O YouTube desenha os dois no topo e no pé do
 * player, por alguns segundos, e não deixa desligar. Por isso o player é mais alto que a moldura:
 * o vídeo 16:9 fica no meio, e as faixas pretas de cima e de baixo (onde ficam título e logo) ficam
 * fora da moldura, escondidas. Até o vídeo começar a tocar, a miniatura (escurecida, com o círculo
 * de carregando) cobre a tela preta.
 */
function PlayerDoYoutube({ src, codigo, label }: { src: string; codigo: string; label: string }) {
  const quadro = useRef<HTMLIFrameElement>(null)
  const [tocando, setTocando] = useState(false)
  // Nem todo vídeo tem a miniatura grande; se ela falhar, usa a que sempre existe.
  const [miniatura, setMiniatura] = useState(() => miniaturaDoYoutube(codigo, 'grande'))
  // Só nasce no navegador: o `Modal` monta o conteúdo depois do clique.
  const [endereco] = useState(() =>
    embedDeVideo(src, { hideControls: true, mute: false, origem: window.location.origin }),
  )

  useEffect(() => {
    // O player avisa por `postMessage` quando muda de estado; 1 = tocando.
    function aoReceber(evento: MessageEvent) {
      if (evento.origin !== ORIGEM_DO_YOUTUBE || evento.source !== quadro.current?.contentWindow)
        return
      let dados: { event?: string; info?: unknown }
      try {
        dados = typeof evento.data === 'string' ? JSON.parse(evento.data) : evento.data
      } catch {
        return
      }
      const info = dados?.info as { playerState?: number } | number | undefined
      const estado = typeof info === 'number' ? info : info?.playerState
      if (estado === 1) setTocando(true)
    }
    window.addEventListener('message', aoReceber)
    const reserva = window.setTimeout(() => setTocando(true), ESPERA_MAXIMA_DA_CAPA)
    return () => {
      window.removeEventListener('message', aoReceber)
      window.clearTimeout(reserva)
    }
  }, [])

  function aoCarregar() {
    // Pede ao player que comece a mandar os avisos de estado.
    quadro.current?.contentWindow?.postMessage(
      JSON.stringify({ event: 'listening', id: codigo, channel: 'widget' }),
      ORIGEM_DO_YOUTUBE,
    )
  }

  return (
    <div className="relative aspect-video w-full max-w-5xl overflow-hidden rounded-lg bg-inverse-strong">
      <iframe
        ref={quadro}
        src={endereco}
        title={label}
        allow="autoplay; encrypted-media; picture-in-picture"
        allowFullScreen
        onLoad={aoCarregar}
        className="absolute inset-x-0 -top-30 h-[calc(100%+--spacing(60))] w-full"
      />
      <div
        aria-hidden="true"
        className={cn(
          'pointer-events-none absolute inset-0 transition-opacity duration-500 ease-standard',
          tocando ? 'opacity-0' : 'opacity-100',
        )}
      >
        <Foto
          src={miniatura}
          alt=""
          fill
          sizes="(min-width: 1024px) 1024px, 100vw"
          // Direto do YouTube: aparece na hora, sem esperar o otimizador de imagens.
          unoptimized
          className="object-cover"
          onError={() => setMiniatura(miniaturaDoYoutube(codigo, 'reserva'))}
        />
        {/* Capa escurecida + círculo girando: sem isso, a capa parada parecia uma foto enquanto o
            YouTube carrega. Somem junto com a capa quando o vídeo começa a tocar. */}
        <div className="absolute inset-0 grid place-items-center bg-inverse/40">
          <Icon name="loader" className="size-10 text-fg-inverse motion-safe:animate-spin" />
        </div>
      </div>
    </div>
  )
}
