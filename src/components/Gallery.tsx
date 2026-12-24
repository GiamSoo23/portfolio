import { useState } from 'react'
import type { Photo } from '../data/types'
import { ChevronIcon } from './icons'
import { ImageFrame } from './ImageFrame'

/** Photo carousel. Give it a `key` per photo set so it starts again at the first photo. */
export function Gallery({ images, placeholder }: { images: Photo[]; placeholder?: string }) {
  const [index, setIndex] = useState(0)
  const move = (by: number) => setIndex((index + by + images.length) % images.length)

  return (
    <ImageFrame photo={images[index]} placeholder={placeholder}>
      {images.length > 1 && (
        <>
          <button className="gallery__nav gallery__nav--prev" aria-label="Previous photo" onClick={() => move(-1)}>
            <ChevronIcon direction="left" />
          </button>
          <button className="gallery__nav gallery__nav--next" aria-label="Next photo" onClick={() => move(1)}>
            <ChevronIcon direction="right" />
          </button>
          <div className="gallery__dots">
            {images.map((photo, i) => (
              <button
                key={photo.src}
                className="gallery__dot"
                aria-label={`Show photo ${i + 1}`}
                aria-pressed={i === index}
                onClick={() => setIndex(i)}
              />
            ))}
          </div>
        </>
      )}
    </ImageFrame>
  )
}
