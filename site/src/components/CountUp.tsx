import { useEffect, useRef } from 'react'
import { animate, useInView, useReducedMotion } from 'framer-motion'
import { formatCompactNumber } from '../lib/time'

/** Counts up to a real value once it scrolls into view. Screen readers get the final number. */
export function CountUp({ value }: { value: number }) {
  const ref = useRef<HTMLSpanElement>(null)
  const shown = useRef(0)
  const inView = useInView(ref, { once: true })
  const reduceMotion = useReducedMotion()

  useEffect(() => {
    if (!inView) return
    const controls = animate(shown.current, value, {
      duration: reduceMotion ? 0 : 1.4,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (latest) => {
        shown.current = latest
        if (ref.current) ref.current.textContent = formatCompactNumber(Math.round(latest))
      },
    })
    return () => controls.stop()
  }, [inView, reduceMotion, value])

  return (
    <>
      <span className="sr-only">{formatCompactNumber(value)}</span>
      <span ref={ref} aria-hidden="true" className="tabular-nums">
        0
      </span>
    </>
  )
}
