import { cva, type VariantProps } from 'class-variance-authority'
import Link from 'next/link'
import { useId, type ReactNode } from 'react'

import { cn } from '../ui/cn'
import { Eyebrow } from '../ui/Eyebrow'
import { Icon } from '../ui/Icon'

const sectionStyles = cva('py-12 md:py-16', {
  variants: {
    tone: {
      page: 'bg-page text-fg',
      subtle: 'bg-subtle text-fg',
      tint: 'bg-tint text-fg',
      inverse: 'bg-inverse text-fg-inverse',
    },
  },
  defaultVariants: { tone: 'page' },
})

/** Largura do miolo da seção. */
const containerStyles = cva('mx-auto px-4', {
  variants: {
    width: {
      default: 'max-w-content',
      /** Coluna de leitura (~820px), para listas e textos longos (ex.: página de afiliados). */
      narrow: 'max-w-3xl',
    },
  },
  defaultVariants: { width: 'default' },
})

/** Alinhamento do cabeçalho (eyebrow, título, subtítulo e "Ver todos"). */
const headerStyles = cva('flex gap-x-6 gap-y-2', {
  variants: {
    align: {
      start: 'flex-wrap items-end justify-between',
      /** Cabeçalho centralizado, acima de uma coluna de leitura (ex.: página de afiliados). */
      center: 'flex-col items-center text-center',
    },
  },
  defaultVariants: { align: 'start' },
})

/** Distância entre o cabeçalho (título/subtítulo) e o conteúdo. */
const contentStyles = cva('', {
  variants: {
    contentSpacing: {
      default: 'mt-8',
      /** Conteúdo mais perto do subtítulo (ex.: "Mesmo projeto, outros terrenos"). */
      tight: 'mt-6',
    },
  },
  defaultVariants: { contentSpacing: 'default' },
})

type SectionProps = VariantProps<typeof sectionStyles> &
  VariantProps<typeof containerStyles> &
  VariantProps<typeof headerStyles> &
  VariantProps<typeof contentStyles> & {
    /** Âncora da seção, para links como `#links` (ex.: botão do topo da página). */
    id?: string
    /** Rótulo curto em caixa alta acima do título (ex.: "Mesmo projeto, outros terrenos"). */
    eyebrow?: string
    title: string
    subtitle?: string
    /** Link "Ver todos" à direita do título. */
    action?: { label: string; href: string }
    children: ReactNode
  }

/** Seção da página: título (h2), subtítulo, link "Ver todos" e conteúdo. */
export function Section({
  id,
  tone,
  width,
  align,
  contentSpacing,
  eyebrow,
  title,
  subtitle,
  action,
  children,
}: SectionProps) {
  const headingId = useId()

  return (
    <section
      id={id}
      aria-labelledby={headingId}
      className={cn(sectionStyles({ tone }), id && 'scroll-mt-4')}
    >
      <div className={containerStyles({ width })}>
        <div className={headerStyles({ align })}>
          <div>
            {eyebrow && (
              <Eyebrow tone={tone === 'inverse' ? 'onDark' : 'onLight'} className="mb-1.5">
                {eyebrow}
              </Eyebrow>
            )}
            <h2 id={headingId} className="text-2xl">
              {title}
            </h2>
            {subtitle && (
              <p className={tone === 'inverse' ? 'mt-1 text-fg-inverse/80' : 'mt-1 text-fg-muted'}>
                {subtitle}
              </p>
            )}
          </div>
          {action && (
            <Link
              href={action.href}
              className={cn(
                'inline-flex min-h-11 items-center gap-1 text-sm font-semibold hover:underline',
                tone === 'inverse' ? 'text-accent' : 'text-primary',
              )}
            >
              {action.label}
              <Icon name="arrow-right" className="size-4" />
            </Link>
          )}
        </div>
        <div className={contentStyles({ contentSpacing })}>{children}</div>
      </div>
    </section>
  )
}
