export function cn(...classes: Array<string | false | null | undefined>): string {
  return classes.filter(Boolean).join(' ')
}

// Pill buttons in the antigravity.google mould: flat fills, hairline outlines, 500 weight, no glow.
export const btnBase =
  'inline-flex h-11 items-center justify-center gap-2 rounded-full px-5 text-[0.9375rem] font-medium tracking-[-0.01em] transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-crimson disabled:pointer-events-none disabled:opacity-55'

export const btnPrimary = `${btnBase} bg-crimson text-white hover:bg-crimson-strong`

export const btnSecondary = `${btnBase} border border-ink/20 bg-canvas text-ink hover:border-ink/45 hover:bg-surface dark:border-white/20 dark:hover:border-white/45`

export const btnCompact =
  'inline-flex h-10 items-center justify-center gap-2 rounded-full px-4 text-sm font-medium transition-colors duration-200'

export const externalLinkProps = {
  target: '_blank',
  rel: 'noopener noreferrer',
} as const
