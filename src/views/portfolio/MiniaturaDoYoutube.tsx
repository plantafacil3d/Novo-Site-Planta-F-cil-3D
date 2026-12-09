'use client'

import { useState } from 'react'

import { Foto } from '@/components/shared/Foto'
import { miniaturaDoYoutube } from '@/components/shared/videoEmbed'

type MiniaturaDoYoutubeProps = {
  codigo: string
  alt: string
  sizes: string
  className?: string
}

/** Miniatura grande do YouTube; se o vídeo não tiver a grande, usa a que sempre existe. */
export function MiniaturaDoYoutube({ codigo, alt, sizes, className }: MiniaturaDoYoutubeProps) {
  const [src, setSrc] = useState(() => miniaturaDoYoutube(codigo, 'grande'))
  return (
    <Foto
      src={src}
      alt={alt}
      fill
      sizes={sizes}
      className={className}
      onError={() => setSrc(miniaturaDoYoutube(codigo, 'reserva'))}
    />
  )
}
