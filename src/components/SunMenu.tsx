import { useEffect, useRef, useState, type CSSProperties } from 'react'
import sun from '../assets/ornaments/sun.svg'
import { contactLinks, pages, type PageId } from '../data/site'
import { useMediaQuery } from '../hooks/useMediaQuery'
import { routeHref } from '../hooks/useHashRoute'
import { ArrowIcon } from './icons'
import './SunMenu.css'

/**
 * Ray sizes in design pixels. The SVG origin is the center of the sun.
 * `text` scales LABEL_WIDTH, which is measured at the wide font size (44px).
 */
const WIDE = {
  start: 136, startHalf: 28.5, endHalf: 46.8, tip: 27, pad: 70, firstAngle: 18, font: 44, text: 1, inset: 5, stroke: 1,
  viewBox: '-480 -150 960 740',
}
const NARROW = {
  start: 70, startHalf: 14.5, endHalf: 22.2, tip: 13, pad: 32, firstAngle: 20, font: 21, text: 0.48, inset: 5, stroke: 0.8,
  viewBox: '-195 -82 390 400',
}

/** Width of each page name at 44px, so longer names get longer rays. */
const LABEL_WIDTH: Record<PageId, number> = {
  home: 104,
  experience: 226,
  projects: 188,
  websites: 188,
  leadership: 226,
  skills: 128,
}

const contact = contactLinks.find((link) => link.kind === 'linkedin')

const points = (list: [number, number][]) => list.map((p) => p.join(',')).join(' ')

export function SunMenu({ active }: { active: PageId }) {
  const [open, setOpen] = useState(false)
  const [compact, setCompact] = useState(false)
  const sunRef = useRef<HTMLButtonElement>(null)
  const size = useMediaQuery('(min-width: 720px)') ? WIDE : NARROW
  const items = pages.filter((page) => page.visible)

  useEffect(() => {
    const onScroll = () => setCompact(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return
      setOpen(false)
      sunRef.current?.focus()
    }
    const close = () => setOpen(false)
    // While the menu covers the page, keep the keyboard and screen readers inside it.
    const behind = document.querySelectorAll<HTMLElement>('main, footer')
    behind.forEach((el) => (el.inert = true))
    document.documentElement.style.overflow = 'hidden'
    document.addEventListener('keydown', onKey)
    window.addEventListener('hashchange', close)
    return () => {
      behind.forEach((el) => (el.inert = false))
      document.documentElement.style.overflow = ''
      document.removeEventListener('keydown', onKey)
      window.removeEventListener('hashchange', close)
    }
  }, [open])

  const toggle = () => {
    // A short tap you can feel, on phones that support it. Safari on iPhone has no vibration.
    navigator.vibrate?.(20)
    setOpen(!open)
  }

  return (
    <header className="sun-menu" data-open={open} data-compact={compact && !open}>
      <div className="sun-menu__bar" aria-hidden="true">
        <span className="sun-menu__line" />
        <span className="sun-menu__line" />
      </div>

      <button
        ref={sunRef}
        className="sun-menu__sun"
        aria-label={open ? 'Close menu' : 'Menu'}
        aria-expanded={open}
        aria-controls="sun-menu-pages"
        onClick={toggle}
      >
        <img src={sun} alt="" width={150} height={150} />
        <span className="sun-menu__label" aria-hidden="true">
          Menu
        </span>
      </button>

      <nav id="sun-menu-pages" className="sun-menu__pages" aria-label="Main" inert={!open}>
        <svg className="sun-menu__rays" viewBox={size.viewBox}>
          {items.map((page, i) => {
            // Evenly spaced fan, from lower left to lower right.
            const step = (180 - 2 * size.firstAngle) / (items.length - 1)
            const angle = 180 - size.firstAngle - i * step
            const end = size.start + LABEL_WIDTH[page.id] * size.text + size.pad
            const { start, startHalf, endHalf, tip, inset } = size
            const isActive = page.id === active
            return (
              <a
                key={page.id}
                href={routeHref(page.id)}
                className="ray"
                aria-current={isActive ? 'page' : undefined}
                style={{ '--i': i } as CSSProperties}
                onClick={() => setOpen(false)}
              >
                <g transform={`rotate(${angle})`}>
                  <polygon
                    className="ray__beam"
                    points={points([
                      [start, -startHalf], [end, -endHalf], [end + tip, 0], [end, endHalf], [start, startHalf],
                    ])}
                  />
                  <polygon
                    className="ray__line"
                    strokeWidth={size.stroke}
                    points={points([
                      [start + inset, inset - startHalf], [end - 2, inset - endHalf], [end - 2, endHalf - inset], [start + inset, startHalf - inset],
                    ])}
                  />
                  <text
                    className="ray__name"
                    x={(start + end) / 2}
                    fontSize={size.font}
                    dy="0.36em"
                    // Left-hand rays read toward the sun so no name is upside down.
                    transform={angle > 90 ? `rotate(180 ${(start + end) / 2} 0)` : undefined}
                  >
                    {page.label}
                  </text>
                </g>
              </a>
            )
          })}
        </svg>
        <div className="sun-menu__foot">
          {contact && (
            <a className="btn btn--secondary" href={contact.href} target="_blank" rel="noreferrer" aria-label={`Contact me on ${contact.label}`}>
              Contact Me <ArrowIcon />
            </a>
          )}
          <p className="sun-menu__hint" aria-hidden="true">
            Tap the sun to close
          </p>
        </div>
      </nav>
    </header>
  )
}
