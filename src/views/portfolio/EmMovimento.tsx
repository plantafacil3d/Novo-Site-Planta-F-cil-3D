'use client'

import { useState } from 'react'

import { VisualizadorDeVideo } from '@/components/shared/VisualizadorDeVideo'
import { Button } from '@/components/ui/Button'

import { CabecalhoDeSecao, Faixa } from './CabecalhoDeSecao'
import { CaixaDeVideo } from './CaixaDeVideo'
import { canalYoutube, videoPrincipal, videosLaterais, type VideoEmDestaque } from './conteudo'
import { Revelar } from './Revelar'

/** "Em movimento": vídeo mais visto em destaque e dois ao lado, com link para o canal. */
export function EmMovimento() {
  const [aberto, setAberto] = useState<VideoEmDestaque | null>(null)

  return (
    <Faixa semTopo>
      <CabecalhoDeSecao
        rotulo="In motion"
        titulo="Over 7 million people watched a single tour."
        lateral={
          <Button
            href={canalYoutube}
            variant="secondary"
            size="lg"
            avisoNovaAba="(opens in a new tab)"
          >
            YouTube channel · 269K subscribers
          </Button>
        }
      />
      <div className="grid gap-4.5 md:grid-cols-[2fr_1fr]">
        <Revelar>
          <CaixaDeVideo
            video={videoPrincipal}
            grande
            sizes="(min-width: 768px) 780px, 100vw"
            aoAbrir={() => setAberto(videoPrincipal)}
          />
        </Revelar>
        <div className="grid gap-4.5">
          {videosLaterais.map((video, indice) => (
            <Revelar key={video.codigo} atraso={indice + 1}>
              <CaixaDeVideo
                video={video}
                sizes="(min-width: 768px) 390px, 100vw"
                aoAbrir={() => setAberto(video)}
              />
            </Revelar>
          ))}
        </div>
      </div>

      <VisualizadorDeVideo
        src={`https://youtu.be/${aberto?.codigo ?? ''}`}
        open={aberto !== null}
        onClose={() => setAberto(null)}
        labelFechar="Close"
        label={aberto ? aberto.titulo : 'Video'}
      />
    </Faixa>
  )
}
