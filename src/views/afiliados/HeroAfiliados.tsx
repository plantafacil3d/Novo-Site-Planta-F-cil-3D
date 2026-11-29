import { Foto } from '@/components/shared/Foto'
import { VideoComMiniatura } from '@/components/shared/VideoComMiniatura'
import { Button } from '@/components/ui/Button'
import { Eyebrow } from '@/components/ui/Eyebrow'
import type { MidiaDoTopo } from '@/features/afiliados'

const TAMANHOS = '(min-width: 1024px) 480px, (min-width: 768px) 50vw, 100vw'

/**
 * Topo da página de afiliados: texto à esquerda e, à direita, o vídeo do YouTube (miniatura + play,
 * com o texto de incentivo abaixo) ou a foto. Empilha no celular. Quem decide é o painel.
 */
export function HeroAfiliados({
  midia,
  mostrarBotao,
}: {
  midia: MidiaDoTopo
  mostrarBotao: boolean
}) {
  return (
    <section className="bg-subtle text-fg">
      <div className="mx-auto grid max-w-5xl items-center gap-7 px-4 py-8 md:grid-cols-2 md:gap-14 md:py-12">
        <div>
          <Eyebrow tone="onLight">Programa de afiliados</Eyebrow>
          <h1 className="mt-3 text-3xl md:text-4xl">Arquiteto, seja parceiro da Planta Fácil 3D</h1>
          <p className="mt-3.5 max-w-md text-fg-muted">
            Indique nossos projetos e ganhe comissão por cada venda feita pelo seu link.
          </p>
          {mostrarBotao && (
            <Button href="#links" size="lg" className="mt-6">
              Ver links de afiliação
            </Button>
          )}
        </div>

        {midia.tipo === 'video' ? (
          <figure>
            <VideoComMiniatura
              codigo={midia.video.codigo}
              titulo="Vídeo do programa de afiliados"
              sizes={TAMANHOS}
              priority
            />
            {midia.video.texto && (
              <figcaption className="mt-3 text-center text-sm font-medium text-fg-muted">
                {midia.video.texto}
              </figcaption>
            )}
          </figure>
        ) : (
          <div className="relative aspect-[16/10] overflow-hidden rounded-lg">
            <Foto
              src={midia.foto.src}
              alt={midia.foto.alt}
              fill
              priority
              sizes={TAMANHOS}
              className="object-cover"
            />
          </div>
        )}
      </div>
    </section>
  )
}
