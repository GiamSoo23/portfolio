import type { ReactNode } from 'react'
import type { Photo } from '../data/types'

interface Props {
  photo?: Photo
  /** Shown over the fan pattern when there is no photo. */
  placeholder?: string
  lazy?: boolean
  children?: ReactNode
}

/** Photo inside a thin gold frame with a diamond in each corner. */
export function ImageFrame({ photo, placeholder = 'Photo coming soon', lazy = false, children }: Props) {
  return (
    <div className="image-frame">
      {photo ? (
        <img src={photo.src} alt={photo.alt} loading={lazy ? 'lazy' : undefined} />
      ) : (
        <span className="image-frame__placeholder">{placeholder}</span>
      )}
      <span className="image-frame__border" aria-hidden="true" />
      {children}
    </div>
  )
}
