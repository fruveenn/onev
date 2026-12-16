import { useId } from 'react'

const MARK_LEFT = 'M8 12L12 8H21.25L31.25 35.5V55L8 12Z'
const MARK_RIGHT = 'M56 12L52 8H42.75L32.75 35.5V55L56 12Z'
const WORDMARK_PATHS = [
  'M10 0H38L48 10V54L38 64H10L0 54V10L10 0ZM16 12L12 16V48L16 52H32L36 48V16L32 12H16Z',
  'M64 64V0H78L100 42V0H114V64H100L78 22V64H64Z',
  'M130 0H168V12H144V26H164V38H144V52H170V64H130V0Z',
  'M186 0H200L214 44L228 0H242L222 64H206L186 0Z',
]

/** Official OneV geometric V mark with the blue-to-violet brand gradient. */
export function OneVMark({ className }: { className?: string }) {
  const gradientId = `onev-mark-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
  return (
    <svg viewBox="0 0 64 64" fill="none" aria-hidden="true" className={className}>
      <defs>
        <linearGradient
          id={gradientId}
          x1="10"
          y1="8"
          x2="54"
          y2="56"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#60A5FA" />
          <stop offset="0.48" stopColor="#818CF8" />
          <stop offset="1" stopColor="#C084FC" />
        </linearGradient>
      </defs>
      <path d={MARK_LEFT} fill={`url(#${gradientId})`} />
      <path d={MARK_RIGHT} fill={`url(#${gradientId})`} />
    </svg>
  )
}

/** Official OneV wordmark (242×64), drawn in the current text colour. */
export function OneVWordmark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 242 64" fill="none" aria-hidden="true" className={className}>
      <g fill="currentColor">
        {WORDMARK_PATHS.map((d, index) => (
          <path
            key={d}
            d={d}
            fillRule={index === 0 ? 'evenodd' : undefined}
            clipRule={index === 0 ? 'evenodd' : undefined}
          />
        ))}
      </g>
    </svg>
  )
}
