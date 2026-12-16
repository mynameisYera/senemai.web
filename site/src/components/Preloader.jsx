import { useEffect, useState } from 'react'
import { animate, motion } from 'framer-motion'

export default function Preloader({ onDone }) {
  const [n, setN] = useState(0)

  useEffect(() => {
    document.body.style.overflow = 'hidden'
    let timer
    const controls = animate(0, 100, {
      duration: 1.4,
      ease: [0.65, 0, 0.35, 1],
      onUpdate: (v) => setN(v),
      onComplete: () => {
        timer = setTimeout(onDone, 200)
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
      initial={{ y: '0%' }}
      exit={{ y: '-100%' }}
      transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
    >
      <div className="pre-logo">
        <span className="logo-mask pre-ghost" />
        <span className="logo-mask pre-fill" style={{ clipPath: `inset(${100 - n}% 0 0 0)` }} />
      </div>
    </motion.div>
  )
}
