import { useEffect, useState } from 'react'
import { animate, motion } from 'framer-motion'

export default function Preloader({ onDone }) {
  const [n, setN] = useState(0)

  useEffect(() => {
    document.body.style.overflow = 'hidden'
    let timer
    const controls = animate(0, 100, {
      duration: 1.6,
      ease: [0.65, 0, 0.35, 1],
      onUpdate: (v) => setN(Math.round(v)),
      onComplete: () => {
        timer = setTimeout(onDone, 250)
      },
    })
    return () => {
      controls.stop()
      clearTimeout(timer)
      document.body.style.overflow = ''
    }
  }, [onDone])

  return (
    <motion.div
      className="preloader"
      initial={{ clipPath: 'inset(0 0 0% 0)' }}
      exit={{ clipPath: 'inset(0 0 100% 0)' }}
      transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
    >
      <div className="pre-logo">
        <img src="/logo.png" alt="" className="pre-ghost" />
        <img src="/logo.png" alt="" className="pre-fill" style={{ clipPath: `inset(${100 - n}% 0 0 0)` }} />
      </div>
      <div className="pre-meta">
        <span>Senem AI</span>
        <span className="pre-count">{String(n).padStart(3, '0')}</span>
      </div>
      <div className="pre-bar" style={{ transform: `scaleX(${n / 100})` }} />
    </motion.div>
  )
}
