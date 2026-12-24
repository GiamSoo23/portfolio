import { useEffect, useState } from 'react'

const GREETINGS = ['Hi', 'Hola', 'Bonjour', 'Olá', 'Ciao', 'Hallo', 'こんにちは', '안녕하세요']
const SHOWN = 3
const HOLD_MS = 2600

/** Greeting chip: three languages at a time, moving on by one. Stays still with reduced motion. */
export function Greeting() {
  const [start, setStart] = useState(0)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const timer = setInterval(() => setStart((s) => (s + 1) % GREETINGS.length), HOLD_MS)
    return () => clearInterval(timer)
  }, [])

  const shown = Array.from({ length: SHOWN }, (_, i) => GREETINGS[(start + i) % GREETINGS.length])

  return (
    <p className="label greeting">
      <span className="diamond" />
      <span key={start} className="label__text greeting__words">
        {shown.join(' · ')}
      </span>
      <span className="diamond" />
    </p>
  )
}
