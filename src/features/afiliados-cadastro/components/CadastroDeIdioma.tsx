'use client'

import { useRouter } from 'next/navigation'
import { useId, type FormEvent } from 'react'

import { Alert } from '@/components/ui/Alert'
import { Button } from '@/components/ui/Button'
import { Dica } from '@/components/ui/Dica'
import { Field } from '@/components/ui/Field'
import { Input } from '@/components/ui/Input'

import { useFormularioIdioma } from '../hooks/useFormularioIdioma'
import { LIMITES_AFILIACAO } from '../rules'
import type { IdiomaParaEditar } from '../types'
import { ColarLista } from './ColarLista'
import { EditorDeLinks } from './EditorDeLinks'

const LISTA = '/admin/afiliados'

/**
 * Página de cadastro ou edição de um idioma do menu Afiliados (página própria, sem janela
 * flutuante, como Produtos). Ao salvar, volta para a lista com o aviso de "salvo".
 */
export function CadastroDeIdioma({ inicial }: { inicial: IdiomaParaEditar | null }) {
  const router = useRouter()
  const id = useId()
  const form = useFormularioIdioma({
    inicial,
    aoSalvar: () => {
      router.push(`${LISTA}?salvo=1`)
      router.refresh()
    },
  })

  function enviar(evento: FormEvent) {
    evento.preventDefault()
    void form.salvar()
  }

  return (
    <form
      noValidate
      onSubmit={enviar}
      className="flex flex-col gap-6 rounded-lg border border-border bg-surface p-4 sm:p-6"
    >
      <Field
        label="Nome do idioma"
        htmlFor={`${id}-nome`}
        error={form.erroDoNome ?? undefined}
        className="max-w-sm"
      >
        <Input
          id={`${id}-nome`}
          value={form.nome}
          placeholder="Ex.: Português"
          maxLength={LIMITES_AFILIACAO.idiomaNomeMax}
          invalid={Boolean(form.erroDoNome)}
          aria-describedby={form.erroDoNome ? `${id}-nome-erro` : undefined}
          disabled={form.salvando}
          onChange={(evento) => form.atualizarNome(evento.target.value)}
        />
      </Field>

      <fieldset className="flex flex-col gap-4 border-t border-border pt-6">
        <legend className="contents">
          <span className="flex items-center gap-2 font-body text-base font-semibold">
            Links
            <Dica texto="Cada link vira uma linha da página, com o botão “Afiliar-me”. Já tem uma lista pronta? Use “Colar lista”. Colar título e link num campo também separa sozinho." />
          </span>
        </legend>
        <ColarLista desativado={form.salvando} aoImportar={form.importarLista} />
        <EditorDeLinks
          linhas={form.linhas}
          erros={form.errosDosLinks}
          cheia={form.cheia}
          desativado={form.salvando}
          aoMudar={form.atualizarLink}
          aoColar={form.colar}
          aoMover={form.moverLink}
          aoRemover={form.removerLink}
          aoAdicionar={form.adicionarLink}
        />
        {form.erroDaLista && <Alert variant="error">{form.erroDaLista}</Alert>}
      </fieldset>

      {form.erroGeral && <Alert variant="error">{form.erroGeral}</Alert>}

      <div className="flex flex-wrap justify-end gap-3 border-t border-border pt-6">
        <Button variant="secondary" href={LISTA}>
          Cancelar
        </Button>
        <Button type="submit" iconLeft="check" loading={form.salvando}>
          Salvar
        </Button>
      </div>
    </form>
  )
}
