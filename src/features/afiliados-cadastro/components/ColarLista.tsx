'use client'

import { useId, useState } from 'react'

import { Alert } from '@/components/ui/Alert'
import { Button } from '@/components/ui/Button'
import { Field } from '@/components/ui/Field'
import { Textarea } from '@/components/ui/Textarea'

import { LIMITES_AFILIACAO, contarLinks } from '../rules'

type ColarListaProps = {
  desativado: boolean
  /** Põe os links do texto na lista. Devolve quantos entraram e quantos passaram do limite. */
  aoImportar: (texto: string) => { adicionados: number; ignorados: number }
}

const EXEMPLO = `Casa Térrea Moderna 12×25m https://go.hotmart.com/...
Sobrado Moderno 10×20m https://go.hotmart.com/...`

/**
 * "Colar lista": abre, no lugar (sem janela flutuante), uma caixa para colar uma lista pronta de
 * títulos e links. Cada link vira uma linha do cadastro.
 */
export function ColarLista({ desativado, aoImportar }: ColarListaProps) {
  const id = useId()
  const [aberto, setAberto] = useState(false)
  const [texto, setTexto] = useState('')
  const [erro, setErro] = useState<string | null>(null)
  const [aviso, setAviso] = useState<string | null>(null)

  function abrir() {
    setAberto(true)
    setAviso(null)
  }

  function fechar() {
    setAberto(false)
    setTexto('')
    setErro(null)
  }

  function adicionar() {
    const { adicionados, ignorados } = aoImportar(texto)
    if (adicionados === 0 && ignorados === 0) {
      setErro('Não encontrei nenhum link neste texto. Os links precisam começar com https://')
      return
    }
    fechar()
    setAviso(
      ignorados > 0
        ? `Adicionados: ${contarLinks(adicionados)}. Ficaram de fora: ${contarLinks(ignorados)} (o limite é ${LIMITES_AFILIACAO.linksPorIdiomaMax}).`
        : `Adicionados: ${contarLinks(adicionados)}. Confira e salve.`,
    )
  }

  if (!aberto) {
    return (
      <div className="flex flex-col gap-3">
        <Button
          variant="secondary"
          iconLeft="copy"
          className="self-start"
          disabled={desativado}
          onClick={abrir}
        >
          Colar lista
        </Button>
        {aviso && <Alert variant="success">{aviso}</Alert>}
      </div>
    )
  }

  return (
    <div className="flex flex-col gap-3 rounded-md border border-border bg-subtle p-3 sm:p-4">
      <Field
        label="Cole a lista: um título e um link por linha"
        htmlFor={`${id}-lista`}
        error={erro ?? undefined}
      >
        <Textarea
          id={`${id}-lista`}
          rows={6}
          value={texto}
          placeholder={EXEMPLO}
          invalid={Boolean(erro)}
          aria-describedby={erro ? `${id}-lista-erro` : undefined}
          // A caixa acabou de abrir porque a pessoa quer colar: o cursor já fica nela.
          autoFocus
          onChange={(evento) => {
            setTexto(evento.target.value)
            setErro(null)
          }}
        />
      </Field>
      <div className="flex flex-wrap gap-3">
        <Button
          variant="secondary"
          iconLeft="plus"
          disabled={texto.trim() === ''}
          onClick={adicionar}
        >
          Adicionar links
        </Button>
        <Button variant="ghost" onClick={fechar}>
          Cancelar
        </Button>
      </div>
    </div>
  )
}
