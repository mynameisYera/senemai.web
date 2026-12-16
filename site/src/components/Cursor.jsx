import { useEffect, useState } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'

export default function Cursor() {
  const [enabled] = useState(() => window.matchMedia('(pointer: fine)').matches)
  const x = useMotionValue(-100)
  const y = useMotionValue(-100)
  const sx = useSpring(x, { stiffness: 420, damping: 34, mass: 0.5 })
  const sy = useSpring(y, { stiffness: 420, damping: 34, mass: 0.5 })
  const [hover, setHover] = useState(false)

  useEffect(() => {
    if (!enabled) return
    document.documentElement.classList.add('has-cursor')
    const move = (e) => {
      x.set(e.clientX)
      y.set(e.clientY)
      setHover(!!e.target.closest?.('a, button'))
    }
    window.addEventListener('pointermove', move, { passive: true })
    return () => {
      document.documentElement.classList.remove('has-cursor')
      window.removeEventListener('pointermove', move)
    }
  }, [enabled, x, y])

  if (!enabled) return null

  return (
    <motion.div className="cursor-anchor" style={{ x: sx, y: sy }}>
      <div className={`cursor${hover ? ' is-hover' : ''}`} />
    </motion.div>
  )
}
