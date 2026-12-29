import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { Moon, Sun } from 'lucide-react'
import { useTheme } from '../hooks/useTheme'
import { cn } from '../lib/ui'

interface ThemeToggleProps {
  className?: string
  showLabel?: boolean
}

export function ThemeToggle({ className, showLabel = false }: ThemeToggleProps) {
  const { theme, toggleTheme } = useTheme()
  const reduceMotion = useReducedMotion()
  const isDark = theme === 'dark'
  const label = isDark ? 'Switch to light theme' : 'Switch to dark theme'

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={label}
      title={label}
      aria-pressed={isDark}
      className={cn(
        'group inline-flex h-10 items-center justify-center gap-2 rounded-full border border-line bg-canvas/60 text-ink transition-colors duration-200 hover:border-line-strong hover:bg-surface focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-crimson',
        showLabel ? 'px-4' : 'w-10',
        className,
      )}
    >
      <span className="relative flex h-5 w-5 items-center justify-center overflow-hidden" aria-hidden="true">
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={theme}
            initial={reduceMotion ? false : { opacity: 0, rotate: -70, scale: 0.6 }}
            animate={{ opacity: 1, rotate: 0, scale: 1 }}
            exit={reduceMotion ? undefined : { opacity: 0, rotate: 70, scale: 0.6 }}
            transition={{ duration: 0.22, ease: 'easeOut' }}
            className="flex items-center justify-center"
          >
            {isDark ? <Moon className="h-[18px] w-[18px]" strokeWidth={1.9} /> : <Sun className="h-[18px] w-[18px]" strokeWidth={1.9} />}
          </motion.span>
        </AnimatePresence>
      </span>
      {showLabel && (
        <span className="text-sm font-semibold text-muted transition-colors group-hover:text-ink">
          {isDark ? 'Dark' : 'Light'}
        </span>
      )}
    </button>
  )
}
