import { useState, type MouseEvent } from 'react'
import { entryView, type Entry } from '../data/types'
import { ArrowIcon } from './icons'
import { ImageFrame } from './ImageFrame'
import { Tabs } from './Tabs'
import { TagList } from './TagList'

interface Props {
  entry: Entry
  onExpand: (entry: Entry, subIndex: number) => void
}

export function EntryCard({ entry, onExpand }: Props) {
  const [subIndex, setSubIndex] = useState(0)
  const view = entryView(entry, subIndex)
  // The first link is the main way to see the project; the details list all of them.
  const mainLink = entry.links?.[0]
  const meta = entry.meta ?? (entry.event && [entry.event, entry.period].filter(Boolean).join(' · '))

  // The whole card opens the details for a pointer; the keyboard uses the button.
  const onCardClick = (e: MouseEvent) => {
    if (!entry.teaser && !(e.target as HTMLElement).closest('a, button')) onExpand(entry, subIndex)
  }

  return (
    <article
      className={`entry-card ${entry.teaser ? 'entry-card--teaser' : ''}`}
      data-entry-id={entry.id} tabIndex={-1}
      onClick={onCardClick}
    >
      <ImageFrame photo={view.images[0]} placeholder={entry.placeholder} lazy>
        {entry.currentlyWorking && (
          <span className="entry-card__badge">
            <span className="diamond" />
            Currently Working
          </span>
        )}
      </ImageFrame>

      <div className="entry-card__body">
        <p className="role">{view.role}</p>
        <h2 className="entry-card__title">{entry.title}</h2>
        {meta && <p className="entry-card__meta">{meta}</p>}
        <p className="entry-card__summary">{view.tagline}</p>
        {entry.subsections && <Tabs subsections={entry.subsections} selected={subIndex} onSelect={setSubIndex} />}
        {view.tech.length > 0 && <TagList tags={view.tech.slice(0, 3)} />}

        <div className="entry-card__end">
          <div className="chain" />
          {!entry.teaser && (
            <div className="entry-card__actions">
              <button className="btn btn--secondary" aria-label={`View details: ${entry.title}`} onClick={() => onExpand(entry, subIndex)}>
                View Details <ArrowIcon />
              </button>
              {mainLink && (
                <a className="link-rule" href={mainLink.href} target="_blank" rel="noreferrer">
                  {entry.cardLinkLabel ?? 'View Project'} <ArrowIcon />
                </a>
              )}
              {entry.comingSoon && <span className="entry-card__soon">Coming soon</span>}
            </div>
          )}
        </div>
      </div>
    </article>
  )
}
