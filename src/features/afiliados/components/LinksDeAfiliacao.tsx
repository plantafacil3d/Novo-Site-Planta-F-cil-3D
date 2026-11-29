import { Tabs } from '@/components/navigation/Tabs'
import { Icon } from '@/components/ui/Icon'

import type { IdiomaDeAfiliacao, LinkDeAfiliacao } from '../types'

/**
 * Links de afiliação por idioma do material: seletor de idiomas (abas em pílula) e, embaixo, a lista
 * do idioma escolhido. Com um idioma só, o seletor some. Sem nenhum, não mostra nada.
 */
export function LinksDeAfiliacao({ idiomas }: { idiomas: IdiomaDeAfiliacao[] }) {
  const [primeiro] = idiomas
  if (!primeiro) return null
  if (idiomas.length === 1) return <ListaDeLinks links={primeiro.links} />

  return (
    <Tabs
      label="Idioma do material"
      appearance="segmented"
      items={idiomas.map((idioma) => ({
        id: idioma.id,
        label: idioma.nome,
        content: <ListaDeLinks links={idioma.links} />,
      }))}
    />
  )
}

function ListaDeLinks({ links }: { links: LinkDeAfiliacao[] }) {
  return (
    <ul className="divide-y divide-border overflow-hidden rounded-lg border border-border bg-surface">
      {links.map((link) => (
        <li key={link.id}>
          <a
            href={link.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex min-h-11 items-center gap-3 px-4 py-3.5 transition-colors duration-150 ease-standard hover:bg-tint sm:gap-4 sm:px-5 sm:py-4"
          >
            <span className="flex-1 text-sm font-semibold sm:text-base">{link.titulo}</span>
            <span className="flex shrink-0 items-center gap-1.5 text-sm font-bold text-accent-muted">
              {/* No celular fica só a seta; o texto continua para leitor de tela. */}
              <span className="max-sm:sr-only">Afiliar-me</span>
              <Icon
                name="arrow-right"
                className="size-5 transition-transform duration-150 ease-standard group-hover:translate-x-1"
              />
            </span>
            <span className="sr-only">(abre em uma nova aba)</span>
          </a>
        </li>
      ))}
    </ul>
  )
}
