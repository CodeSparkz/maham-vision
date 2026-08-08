import { useEffect, useState, useRef } from 'react'
import { motion } from 'framer-motion'

// Animates the displayed number toward `value` whenever it changes —
// this is the "spring-number" live price counter from the spec.
function useAnimatedNumber(value) {
  const [display, setDisplay] = useState(value)
  const frame = useRef()

  useEffect(() => {
    const start = display
    const end = value
    const startTime = performance.now()
    const duration = 450

    function tick(now) {
      const t = Math.min(1, (now - startTime) / duration)
      const eased = 1 - Math.pow(1 - t, 3)
      setDisplay(Math.round(start + (end - start) * eased))
      if (t < 1) frame.current = requestAnimationFrame(tick)
    }

    frame.current = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame.current)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value])

  return display
}

export default function PriceSummary({ total, itemCount, sticky = true }) {
  const animated = useAnimatedNumber(total)

  return (
    <motion.div
      layout
      className={`card p-5 ${sticky ? 'md:sticky md:top-24' : ''}`}
    >
      <p className="text-xs font-semibold uppercase tracking-wide text-slate-400 mb-1">
        Estimated Total
      </p>
      <div className="flex items-baseline gap-1">
        <span className="text-3xl font-extrabold text-emerald">${animated.toLocaleString()}</span>
      </div>
      <p className="text-xs text-slate-400 mt-2">
        {itemCount} item{itemCount === 1 ? '' : 's'} selected · final quote confirmed after review
      </p>
    </motion.div>
  )
}
