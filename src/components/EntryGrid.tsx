import { useState } from 'react'
import { published, type Entry } from '../data/types'
import { EntryCard } from './EntryCard'
import { EntryModal } from './EntryModal'
import { PageHeader } from './PageHeader'
import './EntryGrid.css'

interface Props {
  entries: Entry[]
  label: string
  title: string
  subtitle: string
}

export function EntryGrid({ entries, label, title, subtitle }: Props) {
  const [active, setActive] = useState<{ entry: Entry; subIndex: number } | null>(null)

  return (
    <section className="page container">
      <PageHeader label={label} title={title} subtitle={subtitle} />

      <div className="entry-grid">
        {published(entries).map((entry) => (
          <EntryCard key={entry.id} entry={entry} onExpand={(e, subIndex) => setActive({ entry: e, subIndex })} />
        ))}
      </div>

      {active && <EntryModal entry={active.entry} initialSubIndex={active.subIndex} onClose={() => setActive(null)} />}
    </section>
  )
}
