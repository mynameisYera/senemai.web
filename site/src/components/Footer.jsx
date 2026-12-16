import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { INSTAGRAM, TELEGRAM } from '../data'

export default function Footer() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end end'] })
  const y = useTransform(scrollYProgress, [0, 1], ['60%', '0%'])

  return (
    <footer className="footer" ref={ref}>
      <div className="wrap footer-row">
        <span>© {new Date().getFullYear()} Senem AI</span>
        <span className="footer-links">
          <a href={TELEGRAM} target="_blank" rel="noreferrer">
            Telegram
          </a>
          <a href={INSTAGRAM} target="_blank" rel="noreferrer">
            Instagram
          </a>
          <a href="#top">Наверх ↑</a>
        </span>
      </div>
      <div className="footer-word" aria-hidden="true">
        <motion.span style={{ y }}>Senem</motion.span>
      </div>
    </footer>
  )
}
