import { useState } from 'react'
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'framer-motion'
import { EASE, NAV, TELEGRAM } from '../data'
import { Arrow, Logo } from './ui'

export default function Header() {
  const { scrollY, scrollYProgress } = useScroll()
  const [hidden, setHidden] = useState(false)
  const [open, setOpen] = useState(false)

  useMotionValueEvent(scrollY, 'change', (v) => {
    const prev = scrollY.getPrevious() ?? 0
    setHidden(v > prev && v > 240)
  })

  return (
    <>
      <motion.header
        className="header"
        animate={{ y: hidden && !open ? '-110%' : '0%' }}
        transition={{ duration: 0.45, ease: EASE }}
      >
        <div className="header-row">
          <a className="brand" href="#top" onClick={() => setOpen(false)}>
            <Logo />
            <span>Senem AI</span>
          </a>
          <nav className="nav">
            {NAV.map((n) => (
              <a key={n.href} href={n.href}>
                <span data-text={n.label}>{n.label}</span>
              </a>
            ))}
          </nav>
          <a className="header-tg" href={TELEGRAM} target="_blank" rel="noreferrer">
            Telegram <Arrow size={14} />
          </a>
          <button
            className={`burger${open ? ' is-open' : ''}`}
            aria-label="Меню"
            aria-expanded={open}
            onClick={() => setOpen((o) => !o)}
          >
            {open ? 'Закрыть' : 'Меню'}
          </button>
        </div>
        <motion.div className="progress" style={{ scaleX: scrollYProgress }} />
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            className="mobile-menu"
            initial={{ y: '-100%' }}
            animate={{ y: '0%' }}
            exit={{ y: '-100%' }}
            transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
          >
            <nav>
              {NAV.map((n, i) => (
                <motion.a
                  key={n.href}
                  href={n.href}
                  onClick={() => setOpen(false)}
                  initial={{ opacity: 0, y: 40 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.25 + i * 0.06, duration: 0.6, ease: EASE }}
                >
                  <small>0{i + 1}</small>
                  {n.label}
                </motion.a>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
