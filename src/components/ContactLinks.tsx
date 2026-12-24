import type { ReactNode } from 'react'
import { contactLinks, type ContactKind } from '../data/site'

const GLYPHS: Record<ContactKind, ReactNode> = {
  linkedin: (
    <>
      <path d="M19 19h18v18H19z" fill="none" stroke="currentColor" strokeWidth={1.6} />
      <circle cx="24" cy="24" r="1.4" />
      <path d="M22.7 26.5h2.6v7h-2.6zM27 26.5h2.4v1.1c.5-.8 1.4-1.3 2.5-1.3 1.9 0 2.5 1.2 2.5 3.1v4.1h-2.5V30c0-.9-.3-1.5-1.1-1.5-.9 0-1.3.7-1.3 1.6v3.4H27z" />
    </>
  ),
  github: (
    <path
      fillRule="evenodd"
      d="M28 17a11 11 0 0 0-3.48 21.44c.55.1.76-.24.76-.53l-.02-2.04c-2.76.5-3.47-.68-3.7-1.3-.12-.31-.66-1.29-1.12-1.55-.39-.2-.94-.71-.02-.73.87-.01 1.49.8 1.7 1.13.99 1.66 2.57 1.2 3.2.9.1-.71.38-1.2.7-1.47-2.45-.27-5-1.22-5-5.43 0-1.2.42-2.18 1.12-2.95-.11-.28-.5-1.4.11-2.92 0 0 .92-.29 3.03 1.13a10.2 10.2 0 0 1 5.5 0c2.1-1.43 3.02-1.13 3.02-1.13.6 1.51.22 2.64.11 2.92.7.77 1.13 1.75 1.13 2.95 0 4.22-2.57 5.16-5.02 5.43.4.34.74 1 .74 2.04l-.01 3.02c0 .29.2.63.76.53A11.02 11.02 0 0 0 28 17Z"
    />
  ),
}

/** LinkedIn and GitHub as stepped octagon buttons. */
export function ContactLinks({ className }: { className?: string }) {
  return (
    <ul className={className}>
      {contactLinks.map(({ kind, label, href }) => (
        <li key={kind}>
          <a className="icon-btn" href={href} target="_blank" rel="me noreferrer" aria-label={label}>
            <svg viewBox="-1 -1 58 58" fill="currentColor" aria-hidden="true">
              <path
                className="icon-btn__plate"
                d="M12 0h32v6h6v6h6v32h-6v6h-6v6H12v-6H6v-6H0V12h6V6h6z"
                stroke="var(--gold)"
                strokeWidth={1.5}
              />
              <path d="M14 4h28v5h5v5h5v28h-5v5h-5v5H14v-5H9v-5H4V14h5V9h5z" fill="none" stroke="var(--gold)" strokeWidth={0.8} />
              {GLYPHS[kind]}
            </svg>
          </a>
        </li>
      ))}
    </ul>
  )
}
