import { useEffect, useRef, useState } from 'react'
import { entryView, joinNames, type Entry } from '../data/types'
import { Gallery } from './Gallery'
import { ArrowIcon, CloseIcon } from './icons'
import { Tabs } from './Tabs'
import { TagList } from './TagList'

interface Props {
  entry: Entry
  initialSubIndex?: number
  onClose: () => void
}

/** Entry details. A native modal dialog, so the browser handles Escape, the focus trap and returning focus. */
export function EntryModal({ entry, initialSubIndex = 0, onClose }: Props) {
  const [subIndex, setSubIndex] = useState(initialSubIndex)
  const dialogRef = useRef<HTMLDialogElement>(null)
  const view = entryView(entry, subIndex)

  useEffect(() => {
    const dialog = dialogRef.current
    dialog?.showModal()
    document.documentElement.style.overflow = 'hidden'
    return () => {
      dialog?.close()
      document.documentElement.style.overflow = ''
    }
  }, [])

  const meta = entry.meta ?? [entry.event, view.period, view.location].filter(Boolean).join(' · ')

  return (
    <dialog
      ref={dialogRef}
      className="modal"
      aria-labelledby="modal-title"
      onClose={() => {
        if (!dialogRef.current?.open) onClose()
      }}
      // Only the backdrop is the dialog itself; its content fills the rest.
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div className="modal__panel">
        <button className="modal__close" onClick={onClose} aria-label="Close">
          <CloseIcon />
        </button>

        <Gallery key={subIndex} images={view.images} placeholder={entry.placeholder} />

        <div className="modal__content">
          <p className="role">{view.role}</p>
          <h2 id="modal-title" className="modal__title">
            {entry.title}
          </h2>
          {meta && <p className="entry-card__meta">{meta}</p>}
          {entry.subsections && <Tabs subsections={entry.subsections} selected={subIndex} onSelect={setSubIndex} />}

          <p className="modal__summary">{view.summary}</p>

          {view.highlights.length > 0 && (
            <ul className="modal__highlights">
              {view.highlights.map((h) => (
                <li key={h}>{h}</li>
              ))}
            </ul>
          )}

          {entry.team && entry.team.length > 0 && <p className="modal__team">Built with {joinNames(entry.team)}.</p>}

          <TagList tags={view.tech} />

          {entry.links && entry.links.length > 0 && (
            <>
              <div className="chain modal__chain" />
              <div className="modal__links">
                {entry.links.map((link, i) => (
                  <a
                    key={link.href}
                    className={`btn ${i === 0 ? 'btn--primary' : 'btn--secondary'}`}
                    href={link.href}
                    target="_blank"
                    rel="noreferrer"
                  >
                    {link.label} <ArrowIcon />
                  </a>
                ))}
              </div>
            </>
          )}
        </div>
      </div>
    </dialog>
  )
}
