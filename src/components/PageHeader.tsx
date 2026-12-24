interface Props {
  label: string
  title: string
  subtitle: string
}

/** Page heading. The h1 takes keyboard focus on route change (see App). */
export function PageHeader({ label, title, subtitle }: Props) {
  return (
    <header>
      <p className="label header-left__label">
        <span className="diamond" />
        <span className="label__text">{label}</span>
      </p>
      <h1 className="header-left__title page-title" tabIndex={-1}>
        {title}
      </h1>
      <p className="header-left__intro">{subtitle}</p>
    </header>
  )
}
