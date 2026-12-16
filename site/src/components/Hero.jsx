import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { EASE, TELEGRAM } from '../data'
import { Arrow, Logo, MaskLine } from './ui'

export default function Hero({ ready }) {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const x1 = useTransform(scrollYProgress, [0, 1], ['0%', '-22%'])
  const x2 = useTransform(scrollYProgress, [0, 1], ['0%', '16%'])
  const x3 = useTransform(scrollYProgress, [0, 1], ['0%', '-12%'])
  const x4 = useTransform(scrollYProgress, [0, 1], ['0%', '24%'])
  const spin = useTransform(scrollYProgress, [0, 1], [0, 140])

  const lines = [
    { t: 'Бренд, который', x: x1 },
    { t: 'запоминают.', x: x2, accent: true },
    { t: 'Видео, которое', x: x3 },
    { t: 'продаёт.', x: x4, accent: true },
  ]

  return (
    <section className="hero" ref={ref}>
      <motion.div
        className="hero-meta"
        initial={{ opacity: 0 }}
        animate={ready ? { opacity: 1 } : {}}
        transition={{ delay: 0.6, duration: 0.8 }}
      >
        <span>Студия брендинга и видео для бизнеса</span>
        <span>Брендинг / Видео / Бренд + Видео</span>
      </motion.div>

      <h1 className="hero-title">
        {lines.map((l, i) => (
          <motion.span key={l.t} className={`hl${l.accent ? ' hl-accent' : ''}`} style={{ x: l.x }}>
            <MaskLine animate={ready} delay={0.05 + i * 0.1}>
              {l.t}
            </MaskLine>
          </motion.span>
        ))}
      </h1>

      <div className="hero-bottom">
        <motion.div
          className="hero-copy"
          initial={{ opacity: 0, y: 30 }}
          animate={ready ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.7, duration: 1, ease: EASE }}
        >
          <p>Создаём логотип, брендбук и рекламные ролики для вашего бизнеса: быстро, красиво и в едином стиле.</p>
          <a className="line-cta" href={TELEGRAM} target="_blank" rel="noreferrer">
            <span>Написать в Telegram</span>
            <Arrow size={22} />
          </a>
        </motion.div>

        <motion.div className="hero-logo" style={{ rotate: spin }}>
          <motion.div
            initial={{ clipPath: 'circle(0% at 50% 50%)', rotate: -60 }}
            animate={ready ? { clipPath: 'circle(75% at 50% 50%)', rotate: 0 } : {}}
            transition={{ delay: 0.35, duration: 1.4, ease: EASE }}
          >
            <Logo />
          </motion.div>
        </motion.div>

        <motion.a
          href="#services"
          className="hero-scroll"
          initial={{ opacity: 0 }}
          animate={ready ? { opacity: 1 } : {}}
          transition={{ delay: 1.1 }}
        >
          Листайте <span>↓</span>
        </motion.a>
      </div>
    </section>
  )
}
