import { useEffect } from 'react'
import { motion } from 'framer-motion'
import { EASE } from '../data'
import { Logo } from './ui'

export default function Preloader({ onDone }) {
  useEffect(() => {
    document.body.style.overflow = 'hidden'
    const t = setTimeout(onDone, 1500)
    return () => {
      clearTimeout(t)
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
      <motion.div
        initial={{ scale: 0.4, rotate: -120, opacity: 0 }}
        animate={{ scale: 1, rotate: 0, opacity: 1 }}
        transition={{ duration: 1.1, ease: EASE }}
      >
        <Logo className="pre-logo" />
      </motion.div>
      <div className="pre-word">
        {'Senem'.split('').map((ch, i) => (
          <motion.span
            key={i}
            initial={{ y: '110%' }}
            animate={{ y: '0%' }}
            transition={{ delay: 0.3 + i * 0.06, duration: 0.8, ease: EASE }}
          >
            {ch}
          </motion.span>
        ))}
      </div>
    </motion.div>
  )
}
