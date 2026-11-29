'use client'

import { useState } from 'react'

import { fileUploader, reduzirImagem } from '@/services/upload'
import { AppError } from '@/types/erro'

import { prepararFotoDoTopo, salvarFotoDoTopo, usarFotoPadraoDoTopo } from '../actions'
import { LIMITES_AFILIACAO } from '../rules'
import type { FotoDoTopoAdmin } from '../types'

type Aviso = { tipo: 'success' | 'error'; mensagem: string }

/**
 * Foto do topo da página de afiliados: reduz no navegador, pede autorização ao servidor, envia
 * direto ao armazenamento e confirma (o servidor confere a foto e troca a antiga).
 */
export function useFotoDoTopo(inicial: FotoDoTopoAdmin) {
  const [foto, setFoto] = useState<FotoDoTopoAdmin>(inicial)
  const [enviando, setEnviando] = useState(false)
  const [aviso, setAviso] = useState<Aviso | null>(null)

  async function trocar(arquivo: File) {
    setAviso(null)
    setEnviando(true)
    try {
      const pronta = await reduzirImagem(arquivo, {
        limite: LIMITES_AFILIACAO.fotoLadoMax,
        qualidade: LIMITES_AFILIACAO.fotoQualidade,
      })
      const autorizado = await prepararFotoDoTopo({
        nomeArquivo: pronta.name,
        tamanho: pronta.size,
        tipo: pronta.type,
      })
      if (!autorizado.ok) throw new AppError('dados_invalidos', autorizado.mensagem)
      await fileUploader.enviar(autorizado.envio, pronta)

      const salvo = await salvarFotoDoTopo(autorizado.caminho)
      if (!salvo.ok) throw new AppError('dados_invalidos', salvo.mensagem)
      setFoto(salvo.foto)
      setAviso({ tipo: 'success', mensagem: salvo.mensagem })
    } catch (erro) {
      const mensagem =
        erro instanceof AppError ? erro.message : 'Não foi possível enviar a foto. Tente de novo.'
      setAviso({ tipo: 'error', mensagem })
    } finally {
      setEnviando(false)
    }
  }

  async function usarPadrao() {
    setAviso(null)
    setEnviando(true)
    try {
      const resultado = await usarFotoPadraoDoTopo()
      if (resultado.ok) setFoto(null)
      setAviso({ tipo: resultado.ok ? 'success' : 'error', mensagem: resultado.mensagem })
    } catch {
      setAviso({ tipo: 'error', mensagem: 'Não foi possível trocar a foto. Tente de novo.' })
    } finally {
      setEnviando(false)
    }
  }

  return { foto, enviando, aviso, trocar, usarPadrao }
}
