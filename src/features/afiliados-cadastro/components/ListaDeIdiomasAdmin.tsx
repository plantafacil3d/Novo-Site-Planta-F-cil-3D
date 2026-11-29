'use client'

import Link from 'next/link'
import { useState, useTransition } from 'react'

import { DialogoDeConfirmacao } from '@/components/shared/DialogoDeConfirmacao'
import { Alert } from '@/components/ui/Alert'
import { DropdownMenu } from '@/components/ui/DropdownMenu'
import { IconButton } from '@/components/ui/IconButton'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeaderCell,
  TableRow,
} from '@/components/ui/Table'

import { excluirIdioma, reordenarIdiomas } from '../actions'
import { contarLinks, moverItem } from '../rules'
import type { LinhaIdiomaAdmin, ResultadoAfiliacao } from '../types'

/**
 * Idiomas do menu Afiliados, na ordem dos botões da página. As setas mudam a ordem na hora (e
 * gravam); Editar abre a página do idioma; Excluir confirma antes, porque os links saem junto.
 */
export function ListaDeIdiomasAdmin({ idiomas }: { idiomas: LinhaIdiomaAdmin[] }) {
  const [lista, setLista] = useState(idiomas)
  const [exclusao, setExclusao] = useState<LinhaIdiomaAdmin | null>(null)
  const [aviso, setAviso] = useState<ResultadoAfiliacao | null>(null)
  const [pendente, iniciar] = useTransition()

  function mover(posicao: number, passo: -1 | 1) {
    const anterior = lista
    const nova = moverItem(lista, posicao, posicao + passo)
    setLista(nova)
    setAviso(null)
    iniciar(async () => {
      const resultado = await reordenarIdiomas(nova.map((idioma) => idioma.id))
      if (!resultado.ok) {
        setLista(anterior)
        setAviso(resultado)
      }
    })
  }

  function excluir(idioma: LinhaIdiomaAdmin) {
    iniciar(async () => {
      const resultado = await excluirIdioma(idioma.id)
      if (resultado.ok) setLista((atual) => atual.filter((item) => item.id !== idioma.id))
      setAviso(resultado)
      setExclusao(null)
    })
  }

  return (
    <div className="flex flex-col gap-4">
      {aviso && <Alert variant={aviso.ok ? 'success' : 'error'}>{aviso.mensagem}</Alert>}

      <Table caption="Idiomas dos links de afiliação">
        <TableHead>
          <tr>
            <TableHeaderCell>Ordem</TableHeaderCell>
            <TableHeaderCell>Idioma</TableHeaderCell>
            <TableHeaderCell>Links</TableHeaderCell>
            <TableHeaderCell className="text-right">Ações</TableHeaderCell>
          </tr>
        </TableHead>
        <TableBody>
          {lista.map((idioma, posicao) => (
            <TableRow key={idioma.id}>
              <TableCell className="w-28 whitespace-nowrap">
                <span className="flex gap-1">
                  <IconButton
                    icon="chevron-up"
                    tone="quiet"
                    label={`Subir ${idioma.nome}`}
                    disabled={pendente || posicao === 0}
                    onClick={() => mover(posicao, -1)}
                  />
                  <IconButton
                    icon="chevron-down"
                    tone="quiet"
                    label={`Descer ${idioma.nome}`}
                    disabled={pendente || posicao === lista.length - 1}
                    onClick={() => mover(posicao, 1)}
                  />
                </span>
              </TableCell>
              <TableCell className="min-w-40 font-medium">
                {/* Atalho: clicar no nome abre os links do idioma para editar ou adicionar. */}
                <Link
                  href={`/admin/afiliados/${idioma.id}/editar`}
                  className="inline-flex min-h-11 items-center hover:underline"
                  title="Abrir os links deste idioma"
                >
                  {idioma.nome}
                </Link>
              </TableCell>
              <TableCell className="whitespace-nowrap text-fg-muted">
                {contarLinks(idioma.links)}
              </TableCell>
              <TableCell className="text-right">
                <DropdownMenu
                  label={`Ações de ${idioma.nome}`}
                  disabled={pendente}
                  items={[
                    {
                      key: 'editar',
                      label: 'Editar idioma',
                      icon: 'pencil',
                      href: `/admin/afiliados/${idioma.id}/editar`,
                    },
                    {
                      key: 'excluir',
                      label: 'Excluir',
                      icon: 'trash',
                      tone: 'danger',
                      onSelect: () => setExclusao(idioma),
                    },
                  ]}
                />
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>

      <DialogoDeConfirmacao
        aberto={exclusao !== null}
        titulo="Excluir este idioma?"
        descricao={
          exclusao
            ? `${contarLinks(exclusao.links)} sai${exclusao.links === 1 ? '' : 'em'} da página junto com ele. Não dá para desfazer.`
            : ''
        }
        itens={exclusao ? [exclusao.nome] : undefined}
        rotuloConfirmar="Excluir idioma"
        carregando={pendente}
        aoConfirmar={() => exclusao && excluir(exclusao)}
        aoCancelar={() => setExclusao(null)}
      />
    </div>
  )
}
