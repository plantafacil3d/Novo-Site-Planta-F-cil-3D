'use client'

import { animate, useInView, useReducedMotion } from 'motion/react'
import { useEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from 'react'

import { Foto } from '@/components/shared/Foto'
import { Icon } from '@/components/ui/Icon'

import { Faixa, Rotulo } from './CabecalhoDeSecao'
import { fotos, vantagensDoModeloUnico } from './conteudo'
import { Revelar } from './Revelar'

const limitar = (valor: number) => Math.min(100, Math.max(0, valor))

/**
 * Desenho técnico × render: arraste (mouse, dedo ou setas do teclado) para revelar um ou outro.
 * Ao aparecer na tela, a divisória balança uma vez sozinha para mostrar que dá para arrastar.
 */
export function ComparadorTecnicoRender() {
  const area = useRef<HTMLDivElement>(null)
  const arrastando = useRef(false)
  const mexeu = useRef(false)
  const [posicao, setPosicao] = useState(50)
  const visto = useInView(area, { once: true, amount: 0.5 })
  const reduzir = useReducedMotion()

  useEffect(() => {
    if (!visto || reduzir) return
    const controle = animate(0, 1, {
      duration: 2.2,
      ease: 'linear',
      onUpdate: (k) => {
        if (!mexeu.current) setPosicao(50 + 28 * Math.sin(k * Math.PI * 2))
      },
    })
    return () => controle.stop()
  }, [visto, reduzir])

  function moverPara(clienteX: number) {
    const caixa = area.current?.getBoundingClientRect()
    if (!caixa) return
    setPosicao(limitar(((clienteX - caixa.left) / caixa.width) * 100))
  }

  function aoPressionar(evento: PointerEvent<HTMLDivElement>) {
    arrastando.current = true
    mexeu.current = true
    evento.currentTarget.setPointerCapture(evento.pointerId)
    moverPara(evento.clientX)
  }

  function aoTeclar(evento: KeyboardEvent<HTMLDivElement>) {
    const passo = evento.shiftKey ? 10 : 2
    const mudanca = evento.key === 'ArrowLeft' ? -passo : evento.key === 'ArrowRight' ? passo : null
    if (evento.key === 'Home' || evento.key === 'End') {
      evento.preventDefault()
      mexeu.current = true
      setPosicao(evento.key === 'Home' ? 0 : 100)
    } else if (mudanca !== null) {
      evento.preventDefault()
      mexeu.current = true
      setPosicao((atual) => limitar(atual + mudanca))
    }
  }

  return (
    <Faixa semTopo>
      <div className="grid items-center gap-12 lg:grid-cols-[1.5fr_1fr]">
        <Revelar>
          <div
            ref={area}
            role="slider"
            tabIndex={0}
            aria-label="Compare technical drawing and render"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={Math.round(posicao)}
            aria-valuetext={`${Math.round(posicao)}% of the technical drawing showing`}
            onPointerDown={aoPressionar}
            onPointerMove={(evento) => arrastando.current && moverPara(evento.clientX)}
            onPointerUp={() => (arrastando.current = false)}
            onPointerCancel={() => (arrastando.current = false)}
            onKeyDown={aoTeclar}
            className="relative aspect-[1264/848] cursor-ew-resize touch-none overflow-hidden rounded-3xl border border-(--pf-line) bg-(--pf-sheet-bg) select-none"
          >
            <Foto
              src={fotos.fachadaRender}
              alt="Render of the two-story house facade"
              fill
              sizes="(min-width: 1024px) 700px, 100vw"
              className="object-cover"
              draggable={false}
            />
            <div
              className="absolute inset-0 overflow-hidden bg-(--pf-surface)"
              style={{ clipPath: `inset(0 ${100 - posicao}% 0 0)` }}
            >
              <Foto
                src={fotos.fachadaTecnica}
                alt="Front elevation with dimensions and specifications"
                fill
                sizes="(min-width: 1024px) 700px, 100vw"
                className="-translate-x-[2.8%] -translate-y-[3.2%] object-cover"
                draggable={false}
              />
            </div>
            <div
              aria-hidden="true"
              className="absolute inset-y-0 z-3 w-0.5 bg-fg-inverse"
              style={{ left: `${posicao}%` }}
            >
              <span className="absolute top-1/2 left-1/2 grid size-13 -translate-1/2 place-items-center rounded-full bg-fg-inverse text-(color:--pf-head) shadow-lg">
                <Icon name="move-horizontal" className="size-5" />
              </span>
            </div>
            <span className="absolute top-4 left-4 z-2 rounded-md bg-inverse-strong/55 px-3 py-2 text-[11.5px] font-semibold tracking-[0.12em] text-fg-inverse uppercase">
              Technical drawing
            </span>
            <span className="absolute top-4 right-4 z-2 rounded-md bg-inverse-strong/55 px-3 py-2 text-[11.5px] font-semibold tracking-[0.12em] text-fg-inverse uppercase">
              Unreal Engine render
            </span>
          </div>
        </Revelar>

        <Revelar atraso={1}>
          <Rotulo>Drag to compare</Rotulo>
          <h2 className="mt-3.5 mb-4.5 text-[clamp(30px,3.4vw,46px)] leading-[1.08] font-bold tracking-tight text-(color:--pf-head)">
            From technical drawing to final image, in the same project.
          </h2>
          <p className="mb-5.5 text-(color:--pf-muted)">
            The render is more than a pretty picture. It comes from the same BIM model that produces
            the floor plan, sections and details. What the client sees is what gets built.
          </p>
          <ul className="grid gap-3">
            {vantagensDoModeloUnico.map((item) => (
              <li key={item} className="pf-check flex gap-3 text-[15px] text-(color:--pf-txt2)">
                {item}
              </li>
            ))}
          </ul>
        </Revelar>
      </div>
    </Faixa>
  )
}
