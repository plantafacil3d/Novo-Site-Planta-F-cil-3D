'use client'

import type { ClipboardEvent } from 'react'
import { useId } from 'react'

import { Button } from '@/components/ui/Button'
import { Field } from '@/components/ui/Field'
import { IconButton } from '@/components/ui/IconButton'
import { Input } from '@/components/ui/Input'

import type { ErrosDoLink, LinhaDeLink } from '../hooks/useFormularioIdioma'

type EditorDeLinksProps = {
  linhas: LinhaDeLink[]
  erros: Record<string, ErrosDoLink>
  cheia: boolean
  desativado: boolean
  aoMudar: (chave: string, patch: Partial<Pick<LinhaDeLink, 'titulo' | 'url'>>) => void
  aoColar: (chave: string, texto: string) => boolean
  aoMover: (chave: string, passo: -1 | 1) => void
  aoRemover: (chave: string) => void
  aoAdicionar: () => void
}

/**
 * Links de um idioma: cada linha tem Título + Link, setas para mudar a ordem e lixeira. Colar um
 * texto com título e link (em qualquer dos dois campos) separa sozinho; várias linhas viram vários
 * links.
 */
export function EditorDeLinks({
  linhas,
  erros,
  cheia,
  desativado,
  aoMudar,
  aoColar,
  aoMover,
  aoRemover,
  aoAdicionar,
}: EditorDeLinksProps) {
  const base = useId()

  function colando(chave: string) {
    return (evento: ClipboardEvent<HTMLInputElement>) => {
      if (aoColar(chave, evento.clipboardData.getData('text'))) evento.preventDefault()
    }
  }

  return (
    <div className="flex flex-col gap-3">
      <ol className="flex flex-col gap-3">
        {linhas.map((linha, posicao) => {
          const numero = posicao + 1
          const erro = erros[linha.chave] ?? {}
          const idTitulo = `${base}-titulo-${linha.chave}`
          const idLink = `${base}-link-${linha.chave}`
          return (
            <li
              key={linha.chave}
              className="flex flex-col gap-3 rounded-md border border-border bg-subtle p-3 sm:flex-row sm:items-start"
            >
              <Field
                label={`Título do link ${numero}`}
                htmlFor={idTitulo}
                error={erro.titulo}
                hideLabel
                className="flex-1"
              >
                <Input
                  id={idTitulo}
                  value={linha.titulo}
                  placeholder="Título do produto"
                  maxLength={150}
                  invalid={Boolean(erro.titulo)}
                  aria-describedby={erro.titulo ? `${idTitulo}-erro` : undefined}
                  disabled={desativado}
                  onChange={(evento) => aoMudar(linha.chave, { titulo: evento.target.value })}
                  onPaste={colando(linha.chave)}
                />
              </Field>
              <Field
                label={`Link ${numero}`}
                htmlFor={idLink}
                error={erro.url}
                hideLabel
                className="flex-1"
              >
                <Input
                  id={idLink}
                  type="url"
                  inputMode="url"
                  value={linha.url}
                  placeholder="https://"
                  maxLength={2000}
                  invalid={Boolean(erro.url)}
                  aria-describedby={erro.url ? `${idLink}-erro` : undefined}
                  disabled={desativado}
                  onChange={(evento) => aoMudar(linha.chave, { url: evento.target.value })}
                  onPaste={colando(linha.chave)}
                />
              </Field>
              <div className="flex shrink-0 justify-end gap-1">
                <IconButton
                  icon="chevron-up"
                  tone="quiet"
                  label={`Subir o link ${numero}`}
                  disabled={desativado || posicao === 0}
                  onClick={() => aoMover(linha.chave, -1)}
                />
                <IconButton
                  icon="chevron-down"
                  tone="quiet"
                  label={`Descer o link ${numero}`}
                  disabled={desativado || posicao === linhas.length - 1}
                  onClick={() => aoMover(linha.chave, 1)}
                />
                <IconButton
                  icon="trash"
                  tone="quiet"
                  label={`Remover o link ${numero}`}
                  disabled={desativado}
                  onClick={() => aoRemover(linha.chave)}
                />
              </div>
            </li>
          )
        })}
      </ol>

      <Button
        variant="secondary"
        iconLeft="plus"
        className="self-start"
        disabled={desativado || cheia}
        onClick={aoAdicionar}
      >
        Adicionar link
      </Button>
    </div>
  )
}
