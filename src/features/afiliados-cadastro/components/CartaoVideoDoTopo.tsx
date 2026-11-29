'use client'

import { useId, type FormEvent } from 'react'

import { Foto } from '@/components/shared/Foto'
import { miniaturaDoYoutube } from '@/components/shared/videoEmbed'
import { Alert } from '@/components/ui/Alert'
import { Button } from '@/components/ui/Button'
import { Dica } from '@/components/ui/Dica'
import { Field } from '@/components/ui/Field'
import { Icon } from '@/components/ui/Icon'
import { Input } from '@/components/ui/Input'
import { Select } from '@/components/ui/Select'

import { useVideoDoTopo } from '../hooks/useVideoDoTopo'
import { LIMITES_AFILIACAO } from '../rules'
import type { TopoExibe, VideoDoTopoGravado } from '../types'

/**
 * Vídeo do YouTube no topo da página de afiliados, no lugar da foto: link, texto de incentivo
 * (abaixo do vídeo) e a escolha do que aparece. Com link válido, mostra a miniatura que a página vai
 * usar.
 */
export function CartaoVideoDoTopo({ inicial }: { inicial: VideoDoTopoGravado }) {
  const id = useId()
  const form = useVideoDoTopo(inicial)

  function enviar(evento: FormEvent) {
    evento.preventDefault()
    void form.salvar()
  }

  return (
    <form
      noValidate
      onSubmit={enviar}
      aria-labelledby={`${id}-titulo`}
      className="flex flex-col gap-5 rounded-lg border border-border bg-surface p-4 sm:p-6"
    >
      <h2 id={`${id}-titulo`} className="flex items-center gap-2 font-body text-base font-semibold">
        Vídeo do topo
        <Dica texto="Aparece no lugar da foto, com um botão de play. Sem link, a página mostra a foto." />
      </h2>

      <div className="flex flex-col gap-5 md:flex-row md:items-start">
        <div className="flex min-w-0 flex-1 flex-col gap-4">
          <Field label="Link do YouTube" htmlFor={`${id}-link`} error={form.erros.url}>
            <Input
              id={`${id}-link`}
              type="url"
              inputMode="url"
              value={form.url}
              placeholder="https://youtu.be/..."
              maxLength={LIMITES_AFILIACAO.videoLinkMax}
              invalid={Boolean(form.erros.url)}
              aria-describedby={form.erros.url ? `${id}-link-erro` : undefined}
              disabled={form.salvando}
              onChange={(evento) => form.mudar('url', evento.target.value)}
            />
          </Field>

          <Field
            label="Texto de incentivo (opcional)"
            htmlFor={`${id}-texto`}
            error={form.erros.texto}
            counter={`${form.texto.length}/${LIMITES_AFILIACAO.videoTextoMax}`}
          >
            <Input
              id={`${id}-texto`}
              value={form.texto}
              placeholder="Ex.: Veja em 2 minutos como funciona"
              maxLength={LIMITES_AFILIACAO.videoTextoMax}
              invalid={Boolean(form.erros.texto)}
              aria-describedby={form.erros.texto ? `${id}-texto-erro` : undefined}
              disabled={form.salvando}
              onChange={(evento) => form.mudar('texto', evento.target.value)}
            />
          </Field>

          <Field label="Mostrar no topo" htmlFor={`${id}-exibe`} className="max-w-xs">
            <Select
              id={`${id}-exibe`}
              value={form.exibe}
              disabled={form.salvando}
              onChange={(evento) => form.escolherExibe(evento.target.value as TopoExibe)}
            >
              <option value="video">Vídeo (quando houver link)</option>
              <option value="foto">Foto</option>
            </Select>
          </Field>
        </div>

        {/* Prévia (288px): a miniatura que a página vai usar, só para conferir o vídeo. */}
        <div className="relative aspect-video w-full max-w-72 shrink-0 overflow-hidden rounded-md border border-border bg-subtle md:mt-7">
          {form.codigo ? (
            <Foto
              src={miniaturaDoYoutube(form.codigo, 'reserva')}
              alt="Miniatura do vídeo"
              fill
              sizes="288px"
              className="object-cover"
            />
          ) : (
            <span className="absolute inset-0 grid place-items-center text-fg-muted">
              <Icon name="play" className="size-8" />
            </span>
          )}
        </div>
      </div>

      {form.aviso && <Alert variant={form.aviso.tipo}>{form.aviso.mensagem}</Alert>}

      <div className="flex justify-end border-t border-border pt-4">
        <Button type="submit" disabled={form.salvando}>
          {form.salvando ? 'Salvando…' : 'Salvar'}
        </Button>
      </div>
    </form>
  )
}
