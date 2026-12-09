'use client'

import { motion, useReducedMotion } from 'motion/react'
import type { CSSProperties } from 'react'

import { Foto } from '@/components/shared/Foto'

import { CabecalhoDeSecao, Faixa } from './CabecalhoDeSecao'
import { softwares } from './conteudo'
import { Revelar } from './Revelar'

/** "Softwares que eu domino": um cartão por software, na cor da marca, com a barra de domínio. */
export function Softwares() {
  const reduzir = useReducedMotion()

  return (
    <Faixa semTopo>
      <CabecalhoDeSecao rotulo="Software" titulo="Software I master." />
      <ul className="grid grid-cols-2 gap-4 md:grid-cols-3 xl:grid-cols-5">
        {softwares.map((software, indice) => (
          <Revelar
            key={software.nome}
            as="li"
            atraso={indice}
            style={{ '--pf-tool': `var(${software.cor})` } as CSSProperties}
            className="group pf-software overflow-hidden rounded-[20px] border border-(--pf-line) bg-(--pf-surface) shadow-sm transition duration-350 hover:-translate-y-1.5"
          >
            <div>
              <div className="pf-palco relative grid h-42.5 place-items-center overflow-hidden">
                <Foto
                  src={software.icone}
                  alt=""
                  width={190}
                  height={190}
                  unoptimized
                  className="pf-marca-dagua absolute -right-12.5 -bottom-15 size-47.5 -rotate-14 opacity-13 transition duration-500 group-hover:scale-108 group-hover:rotate-0"
                />
                <span className="relative z-1 grid size-24 place-items-center rounded-3xl bg-fg-inverse shadow-lg transition duration-350 group-hover:scale-107">
                  <Foto
                    src={software.icone}
                    alt={`${software.nome} icon`}
                    width={56}
                    height={56}
                    unoptimized
                    className="size-14"
                  />
                </span>
              </div>
              <div className="px-5 pt-5.5 pb-6">
                <span className="pf-nivel inline-block rounded-full px-2.5 py-1 text-[11px] font-semibold tracking-widest uppercase">
                  {software.nivel}
                </span>
                <h3 className="mt-3 mb-3.5 text-[22px] font-semibold text-(color:--pf-head)">
                  {software.nome}
                </h3>
                <div
                  role="meter"
                  aria-label={`${software.nome} proficiency`}
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-valuenow={software.dominio}
                  className="h-1.25 overflow-hidden rounded-full bg-(--pf-line)"
                >
                  <motion.span
                    className="block h-full bg-(--pf-tool)"
                    initial={{ width: reduzir ? `${software.dominio}%` : 0 }}
                    whileInView={{ width: `${software.dominio}%` }}
                    viewport={{ once: true, amount: 0.5 }}
                    transition={{ duration: 1.4, ease: [0.2, 0.7, 0.2, 1] }}
                  />
                </div>
                <p className="mt-3 text-[13.5px] text-(color:--pf-muted)">{software.texto}</p>
              </div>
            </div>
          </Revelar>
        ))}
      </ul>
    </Faixa>
  )
}
