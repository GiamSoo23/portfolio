import { EntryGrid } from '../components/EntryGrid'
import { websites } from '../data/websites'

export function WebsitesPage() {
  return (
    <EntryGrid
      entries={websites}
      label="Web work"
      title="Websites"
      subtitle="Sites I design and build for small businesses, from the first sketch to the contact form."
    />
  )
}
