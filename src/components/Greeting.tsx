import { useEffect, useState, type CSSProperties } from 'react'

/** One list per flap, so a language never shows twice and each flap is only as wide as its own words. */
const FLAPS = [
  ['Hi', 'Olá', 'Ciao'],
  ['Hola', 'Hallo', 'こんにちは'],
  ['Bonjour', '안녕하세요'],
]
const HOLD_MS = 3200

/** Greetings on a split-flap board, like an old train station. Stays still with reduced motion. */
export function Greeting() {
  const [step, setStep] = useState(0)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const timer = setInterval(() => setStep((s) => s + 1), HOLD_MS)
    return () => clearInterval(timer)
  }, [])

  return (
    <p className="label greeting" data-moving={step > 0}>
      <span key={`a${step}`} className="diamond greeting__diamond" />
      <span className="greeting__board" role="img" aria-label={FLAPS.map((words) => words[0]).join(', ')}>
        {FLAPS.map((words, i) => (
          <Flap key={words[0]} words={words} step={step} order={i} />
        ))}
      </span>
      <span key={`b${step}`} className="diamond greeting__diamond" />
    </p>
  )
}

/**
 * The top half of the old word falls over the middle, then the bottom half of the new one lands.
 * The hidden words keep the flap as wide as its longest one, so nothing on the page moves.
 */
function Flap({ words, step, order }: { words: string[]; step: number; order: number }) {
  const next = words[step % words.length]
  const last = step > 0 ? words[(step - 1) % words.length] : next

  return (
    <span className="flap" style={{ '--order': order } as CSSProperties}>
      {words.map((word) => (
        <span key={word} className="flap__size">
          {word}
        </span>
      ))}
      <span className="flap__half flap__half--top">{next}</span>
      <span className="flap__half flap__half--bottom">{last}</span>
      <span key={`top${step}`} className="flap__half flap__half--top flap__half--falling">
        {last}
      </span>
      <span key={`bottom${step}`} className="flap__half flap__half--bottom flap__half--landing">
        {next}
      </span>
    </span>
  )
}
