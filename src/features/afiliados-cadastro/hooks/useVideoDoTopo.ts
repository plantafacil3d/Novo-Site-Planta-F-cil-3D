'use client'

import { useState } from 'react'

import { codigoDoYoutube } from '@/components/shared/videoEmbed'

import { salvarVideoDoTopo } from '../actions'
import { schemaVideoDoTopo } from '../schemas'
import type { TopoExibe, VideoDoTopoGravado } from '../types'

type Aviso = { tipo: 'success' | 'error'; mensagem: string }
type Campo = 'url' | 'texto'

/**
 * Cartão "Vídeo do topo" do painel: campos, a prévia da miniatura (só com link válido) e salvar.
 * Os erros de cada campo vêm do mesmo schema que o servidor usa.
 */
export function useVideoDoTopo(inicial: VideoDoTopoGravado) {
  const [url, setUrl] = useState(inicial.url ?? '')
  const [texto, setTexto] = useState(inicial.texto ?? '')
  const [exibe, setExibe] = useState<TopoExibe>(inicial.exibe)
  const [erros, setErros] = useState<Partial<Record<Campo, string>>>({})
  const [salvando, setSalvando] = useState(false)
  const [aviso, setAviso] = useState<Aviso | null>(null)

  const codigo = codigoDoYoutube(url)

  function mudar(campo: Campo, valor: string) {
    if (campo === 'url') setUrl(valor)
    else setTexto(valor)
    setErros((atuais) => ({ ...atuais, [campo]: undefined }))
    setAviso(null)
  }

  function escolherExibe(valor: TopoExibe) {
    setExibe(valor)
    setAviso(null)
  }

  async function salvar() {
    setAviso(null)
    const entrada = { url, texto, exibe }
    const lido = schemaVideoDoTopo.safeParse(entrada)
    if (!lido.success) {
      const novos: Partial<Record<Campo, string>> = {}
      for (const problema of lido.error.issues) {
        const campo = problema.path[0]
        if ((campo === 'url' || campo === 'texto') && !novos[campo]) novos[campo] = problema.message
      }
      setErros(novos)
      return
    }

    setSalvando(true)
    try {
      const resultado = await salvarVideoDoTopo(entrada)
      if (resultado.ok) {
        setUrl(resultado.video.url ?? '')
        setTexto(resultado.video.texto ?? '')
      }
      setAviso({ tipo: resultado.ok ? 'success' : 'error', mensagem: resultado.mensagem })
    } catch {
      setAviso({ tipo: 'error', mensagem: 'Não foi possível salvar. Tente de novo.' })
    } finally {
      setSalvando(false)
    }
  }

  return { url, texto, exibe, codigo, erros, salvando, aviso, mudar, escolherExibe, salvar }
}
