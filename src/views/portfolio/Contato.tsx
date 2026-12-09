import type { ReactNode } from 'react'

import { Foto } from '@/components/shared/Foto'
import { cn } from '@/components/ui/cn'
import { Icon, type IconName } from '@/components/ui/Icon'

import { Faixa, Rotulo } from './CabecalhoDeSecao'
import { canalYoutube, curriculo, email, fotos, linkedin, telefone, whatsapp } from './conteudo'
import { Revelar } from './Revelar'

/** Link em forma de pílula (WhatsApp em verde, os outros brancos que escurecem no hover). */
function LinkDeContato({
  href,
  icone,
  destaque,
  children,
}: {
  href: string
  icone: IconName
  destaque?: boolean
  children: ReactNode
}) {
  const novaAba = !href.startsWith('mailto:')
  return (
    <a
      href={href}
      {...(novaAba && { target: '_blank', rel: 'noopener noreferrer' })}
      className={cn(
        'flex min-h-11 items-center gap-2.5 rounded-md border px-5 py-3.5 text-[14.5px] font-semibold transition-colors duration-250',
        destaque
          ? 'border-(--pf-green) bg-(--pf-green) text-(color:--pf-on-green) hover:bg-(--pf-green-hover)'
          : 'border-(--pf-line-strong) bg-(--pf-surface) text-(color:--pf-head) hover:bg-(--pf-head) hover:text-fg-inverse',
      )}
    >
      <Icon name={icone} className="size-4.5" />
      {children}
      {novaAba && <span className="sr-only">(opens in a new tab)</span>}
    </a>
  )
}

function QrCode({
  src,
  alt,
  titulo,
  linhas,
}: {
  src: string
  alt: string
  titulo: string
  linhas: [string, string]
}) {
  return (
    <div className="flex items-center gap-3.5">
      <Foto
        src={src}
        alt={alt}
        width={112}
        height={112}
        unoptimized
        className="size-28 rounded-md bg-(--pf-surface) p-1 shadow-md"
      />
      <p className="text-xs text-(color:--pf-muted)">
        <b className="text-[13px] text-(color:--pf-head)">{titulo}</b>
        <br />
        {linhas[0]}
        <br />
        {linhas[1]}
      </p>
    </div>
  )
}

/**
 * "Vamos conversar": texto, links, o QR Code do WhatsApp e a foto em preto e branco. Sem QR do
 * portfólio: a pessoa já está nele (ele fica no currículo impresso).
 */
export function Contato() {
  return (
    <Faixa id="contato" semTopo>
      <Revelar className="pf-contato grid items-center gap-12 overflow-hidden rounded-[28px] border border-(--pf-contact-border) px-6.5 py-12.5 lg:grid-cols-[1fr_330px] lg:px-15 lg:py-20">
        <div>
          <Rotulo>Let&apos;s talk</Rotulo>
          <h2 className="mt-3.5 max-w-[14ch] text-[clamp(36px,5vw,72px)] leading-[1.08] font-bold tracking-tight text-(color:--pf-head)">
            Looking for a designer who plans and inspires?
          </h2>
          <p className="my-4.5 mb-8.5 max-w-130 text-[17px] text-(color:--pf-txt2)">
            I&apos;m open to Architectural Designer, BIM and 3D Visualization roles in Canada and
            the United States, and available to relocate.
          </p>
          <div className="flex flex-wrap gap-3">
            <LinkDeContato href={whatsapp} icone="whatsapp" destaque>
              WhatsApp
            </LinkDeContato>
            <LinkDeContato href={whatsapp} icone="smartphone">
              {telefone}
            </LinkDeContato>
            <LinkDeContato href={`mailto:${email}`} icone="mail">
              {email}
            </LinkDeContato>
            <LinkDeContato href={linkedin} icone="linkedin">
              LinkedIn
            </LinkDeContato>
            <LinkDeContato href={canalYoutube} icone="youtube">
              YouTube
            </LinkDeContato>
            <LinkDeContato href={curriculo} icone="download">
              Résumé
            </LinkDeContato>
          </div>
          <div className="mt-7.5 flex flex-wrap gap-8.5">
            <QrCode
              src={fotos.qrWhatsapp}
              alt="WhatsApp QR code"
              titulo="WhatsApp"
              linhas={['Scan to', 'message me']}
            />
          </div>
        </div>
        <div className="pf-sombra-contato relative aspect-4/5 w-full max-w-80 overflow-hidden rounded-[22px] lg:max-w-none">
          <Foto
            src={fotos.contato}
            alt="Herkullys smiling with arms crossed"
            fill
            sizes="(min-width: 1024px) 330px, 320px"
            className="object-cover object-[0%_20%] grayscale"
          />
        </div>
      </Revelar>
    </Faixa>
  )
}
