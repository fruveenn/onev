import { Instagram } from 'lucide-react'

export function Copyright({ className = '' }: { className?: string }) {
  return (
    <span className={`inline-flex flex-wrap items-center gap-x-1.5 gap-y-1 ${className}`}>
      <span>© {new Date().getFullYear()} ONEV ·</span>
      <a
        href="https://instagram.com/fruv3nnn"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="ONEV di Instagram (@fruv3nnn)"
        className="inline-flex items-center gap-1 transition hover:text-cyan"
      >
        <Instagram className="h-3 w-3" aria-hidden="true" />
        @fruv3nnn
      </a>
    </span>
  )
}
