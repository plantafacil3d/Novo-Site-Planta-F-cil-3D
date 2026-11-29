'use client'

import { useState } from 'react'

import { salvarIdioma } from '../actions'
import { LIMITES_AFILIACAO, moverItem, separarTitulosELinks } from '../rules'
import { schemaSalvarIdioma } from '../schemas'
import type { IdiomaParaEditar } from '../types'

/** Uma linha do formulário. `chave` só identifica a linha na tela; `id` é o do banco (ou `null`). */
export type LinhaDeLink = { chave: string; id: string | null; titulo: string; url: string }

export type ErrosDoLink = { titulo?: string; url?: string }

/** Chave de uma linha criada na tela (só no navegador, depois de carregar). */
const novaChave = () => crypto.randomUUID()

const linhaVazia = (chave: string): LinhaDeLink => ({ chave, id: null, titulo: '', url: '' })
const estaVazia = (linha: LinhaDeLink) => linha.titulo.trim() === '' && linha.url.trim() === ''

/**
 * Estado do formulário de idioma (criar e editar). Ao salvar, linhas totalmente vazias são
 * ignoradas; os erros aparecem embaixo de cada campo, com as mesmas regras que o servidor confere.
 */
export function useFormularioIdioma({
  inicial,
  aoSalvar,
}: {
  inicial: IdiomaParaEditar | null
  aoSalvar: () => void
}) {
  const [nome, setNome] = useState(inicial?.nome ?? '')
  const [linhas, setLinhas] = useState<LinhaDeLink[]>(() =>
    inicial && inicial.links.length > 0
      ? inicial.links.map((link) => ({ chave: link.id, ...link }))
      : // Chave fixa: a primeira tela sai igual no servidor e no navegador.
        [linhaVazia('nova')],
  )
  const [erroDoNome, setErroDoNome] = useState<string | null>(null)
  const [errosDosLinks, setErrosDosLinks] = useState<Record<string, ErrosDoLink>>({})
  const [erroDaLista, setErroDaLista] = useState<string | null>(null)
  const [erroGeral, setErroGeral] = useState<string | null>(null)
  const [salvando, setSalvando] = useState(false)

  const cheia = linhas.length >= LIMITES_AFILIACAO.linksPorIdiomaMax

  function limparErrosDa(chave: string, campos: (keyof ErrosDoLink)[]) {
    setErrosDosLinks((atual) => {
      const daLinha = { ...atual[chave] }
      for (const campo of campos) delete daLinha[campo]
      return { ...atual, [chave]: daLinha }
    })
  }

  function atualizarNome(valor: string) {
    setNome(valor)
    setErroDoNome(null)
  }

  function atualizarLink(chave: string, patch: Partial<Pick<LinhaDeLink, 'titulo' | 'url'>>) {
    setLinhas((atual) =>
      atual.map((linha) => (linha.chave === chave ? { ...linha, ...patch } : linha)),
    )
    limparErrosDa(chave, Object.keys(patch) as (keyof ErrosDoLink)[])
  }

  function adicionarLink() {
    if (cheia) return
    setLinhas((atual) => [...atual, linhaVazia(novaChave())])
    setErroDaLista(null)
  }

  function removerLink(chave: string) {
    setLinhas((atual) => {
      const resto = atual.filter((linha) => linha.chave !== chave)
      return resto.length > 0 ? resto : [linhaVazia(novaChave())]
    })
  }

  function moverLink(chave: string, passo: -1 | 1) {
    setLinhas((atual) => {
      const posicao = atual.findIndex((linha) => linha.chave === chave)
      return moverItem(atual, posicao, posicao + passo)
    })
  }

  /**
   * Texto colado num campo do link. Se tiver link(s), separa título e link: o primeiro par preenche
   * esta linha e os outros entram logo abaixo. Devolve `false` quando não há link (cola normal).
   */
  function colar(chave: string, texto: string): boolean {
    const pares = separarTitulosELinks(texto)
    const [primeiro, ...resto] = pares
    if (!primeiro) return false

    setLinhas((atual) => {
      const posicao = atual.findIndex((linha) => linha.chave === chave)
      const linha = atual[posicao]
      if (!linha) return atual
      const preenchida: LinhaDeLink = {
        ...linha,
        // Colou só o link: o título já digitado fica.
        titulo: primeiro.titulo || linha.titulo,
        url: primeiro.url,
      }
      const vagas = LIMITES_AFILIACAO.linksPorIdiomaMax - atual.length
      const novas = resto
        .slice(0, Math.max(0, vagas))
        .map((par) => ({ chave: novaChave(), id: null, titulo: par.titulo, url: par.url }))
      return [...atual.slice(0, posicao), preenchida, ...novas, ...atual.slice(posicao + 1)]
    })
    limparErrosDa(chave, ['titulo', 'url'])
    setErroDaLista(null)
    return true
  }

  /**
   * "Colar lista": separa título e link de cada linha do texto e põe tudo no fim da lista (linhas
   * em branco somem). Devolve quantos entraram e quantos ficaram de fora por passar do limite.
   */
  function importarLista(texto: string): { adicionados: number; ignorados: number } {
    const pares = separarTitulosELinks(texto)
    if (pares.length === 0) return { adicionados: 0, ignorados: 0 }

    const preenchidas = linhas.filter((linha) => !estaVazia(linha))
    const vagas = Math.max(0, LIMITES_AFILIACAO.linksPorIdiomaMax - preenchidas.length)
    const novas = pares
      .slice(0, vagas)
      .map((par) => ({ chave: novaChave(), id: null, titulo: par.titulo, url: par.url }))
    setLinhas(novas.length > 0 || preenchidas.length > 0 ? [...preenchidas, ...novas] : linhas)
    setErroDaLista(null)
    return { adicionados: novas.length, ignorados: pares.length - novas.length }
  }

  async function salvar() {
    setErroGeral(null)
    const preenchidas = linhas.filter((linha) => !estaVazia(linha))
    const lido = schemaSalvarIdioma.safeParse({
      id: inicial?.id ?? null,
      nome,
      links: preenchidas.map(({ id, titulo, url }) => ({ id, titulo, url })),
    })

    if (!lido.success) {
      let doNome: string | null = null
      let daLista: string | null = null
      const dosLinks: Record<string, ErrosDoLink> = {}
      for (const problema of lido.error.issues) {
        const [campo, posicao, campoDoLink] = problema.path
        if (campo === 'nome') doNome ??= problema.message
        else if (campo === 'links' && typeof posicao === 'number') {
          const linha = preenchidas[posicao]
          if (linha && (campoDoLink === 'titulo' || campoDoLink === 'url')) {
            dosLinks[linha.chave] ??= {}
            dosLinks[linha.chave]![campoDoLink] ??= problema.message
          }
        } else if (campo === 'links') daLista ??= problema.message
      }
      setErroDoNome(doNome)
      setErrosDosLinks(dosLinks)
      setErroDaLista(daLista)
      return
    }

    setSalvando(true)
    try {
      const resultado = await salvarIdioma(lido.data)
      if (!resultado.ok) {
        if (resultado.mensagem === 'Este idioma já existe.') setErroDoNome(resultado.mensagem)
        else setErroGeral(resultado.mensagem)
        return
      }
      aoSalvar()
    } catch {
      setErroGeral('Não foi possível salvar. Verifique a conexão e tente de novo.')
    } finally {
      setSalvando(false)
    }
  }

  return {
    nome,
    linhas,
    cheia,
    erroDoNome,
    errosDosLinks,
    erroDaLista,
    erroGeral,
    salvando,
    atualizarNome,
    atualizarLink,
    adicionarLink,
    removerLink,
    moverLink,
    colar,
    importarLista,
    salvar,
  }
}
