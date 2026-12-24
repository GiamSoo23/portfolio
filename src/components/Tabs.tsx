import type { EntrySubsection } from '../data/types'

interface Props {
  subsections: EntrySubsection[]
  selected: number
  onSelect: (index: number) => void
}

/** Switches a card or its details between the sub-galleries of one entry. */
export function Tabs({ subsections, selected, onSelect }: Props) {
  return (
    <div className="tabs">
      {subsections.map((s, i) => (
        <button key={s.id} className="tabs__btn" aria-pressed={i === selected} onClick={() => onSelect(i)}>
          {s.label}
        </button>
      ))}
    </div>
  )
}
