import raysOnCream from '../assets/ornaments/rays-on-cream.svg'
import raysOnNavy from '../assets/ornaments/rays-on-navy.svg'
import ruleOnCream from '../assets/ornaments/triple-line-on-cream.svg'
import ruleOnNavy from '../assets/ornaments/triple-line-on-navy.svg'

/** Centered home page section heading: rays, label, title and triple rule. */
export function SectionHeader({ label, title, onCream = false }: { label: string; title: string; onCream?: boolean }) {
  return (
    <div className="header-center">
      <img className="header-center__rays" src={onCream ? raysOnCream : raysOnNavy} alt="" />
      <p className="label">
        <span className="diamond" />
        <span className="label__text">{label}</span>
        <span className="diamond" />
      </p>
      <h2 className="header-center__title">{title}</h2>
      <img className="header-center__rule" src={onCream ? ruleOnCream : ruleOnNavy} alt="" />
    </div>
  )
}
