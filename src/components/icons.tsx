/** Slim arrow with a feathered tail, used on buttons and links. */
export function ArrowIcon({ width = 22 }: { width?: number }) {
  return (
    <svg className="icon-arrow" width={width} height={(width * 12) / 22} viewBox="0 0 22 12" fill="none" stroke="currentColor" aria-hidden="true">
      <path d="M0 6h20M14 11l6-5-6-5" strokeWidth={1.6} />
      <path d="M2 3l3 3-3 3" />
    </svg>
  )
}

export function CloseIcon({ size = 22 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} aria-hidden="true">
      <path d="M5 5l14 14M19 5 5 19" />
    </svg>
  )
}

export function ChevronIcon({ size = 20, direction }: { size?: number; direction: 'left' | 'right' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} aria-hidden="true">
      <path d={direction === 'left' ? 'M15 5l-7 7 7 7' : 'M9 5l7 7-7 7'} />
    </svg>
  )
}
