'use client'

import { Foto } from '@/components/shared/Foto'
import { Alert } from '@/components/ui/Alert'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { Dica } from '@/components/ui/Dica'
import { FileInput } from '@/components/ui/FileInput'

import { useFotoDoTopo } from '../hooks/useFotoDoTopo'
import type { FotoDoTopoAdmin } from '../types'

type CartaoFotoDoTopoProps = {
  inicial: FotoDoTopoAdmin
  /** Foto que a página usa quando nenhuma foi escolhida. */
  padrao: { src: string; alt: string }
}

/**
 * Foto grande do topo da página de afiliados. Os botões ficam sobre a própria foto: "Alterar foto"
 * e, quando há uma foto escolhida, "Usar a padrão".
 */
export function CartaoFotoDoTopo({ inicial, padrao }: CartaoFotoDoTopoProps) {
  const { foto, enviando, aviso, trocar, usarPadrao } = useFotoDoTopo(inicial)

  return (
    <section
      aria-labelledby="foto-do-topo"
      className="flex flex-col gap-4 rounded-lg border border-border bg-surface p-4 sm:p-6"
    >
      <h2 id="foto-do-topo" className="flex items-center gap-2 font-body text-base font-semibold">
        Foto do topo
        <Dica texto="A foto grande ao lado do título da página de afiliados. JPG, PNG ou WEBP." />
      </h2>

      {/* Miniatura (288px): só para reconhecer a foto; ela aparece grande na página. */}
      <div className="flex max-w-72 flex-col gap-2">
        <div className="relative aspect-[16/10] w-full overflow-hidden rounded-md border border-border">
          <Foto
            src={foto?.url ?? padrao.src}
            alt={foto ? 'Foto do topo escolhida' : padrao.alt}
            fill
            sizes="288px"
            className="object-cover"
          />
          {!foto && (
            <Badge variant="surface" className="absolute top-2 left-2 px-2 py-0.5">
              Foto padrão
            </Badge>
          )}
          <FileInput
            appearance="button"
            label={enviando ? 'Enviando…' : 'Alterar foto'}
            accept="image/jpeg,image/png,image/webp"
            disabled={enviando}
            className="absolute right-2 bottom-2 shadow-md"
            onFiles={([arquivo]) => arquivo && void trocar(arquivo)}
          />
        </div>
        {foto && (
          <Button
            variant="ghost"
            iconLeft="trash"
            className="self-start"
            disabled={enviando}
            onClick={() => void usarPadrao()}
          >
            Usar a foto padrão
          </Button>
        )}
      </div>

      {aviso && <Alert variant={aviso.tipo}>{aviso.mensagem}</Alert>}
    </section>
  )
}
