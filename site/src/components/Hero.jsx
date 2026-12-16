import { useEffect, useRef } from 'react'
import { motion, useMotionValue, useScroll, useSpring, useTransform } from 'framer-motion'
import { EASE, TELEGRAM } from '../data'
import NeuralBg from './NeuralBg'
import { Magnetic, Scramble } from './ui'

const WORDS = [
  { t: 'Бренд,' },
  { t: 'который' },
  { t: 'запоминают.', accent: true },
  { t: 'Видео,' },
  { t: 'которое' },
  { t: 'продаёт.', accent: true },
]

const CHIPS = [
  { label: 'Логотип', x: '-6%', y: '14%', depth: 30 },
  { label: 'ИИ-видео', x: '70%', y: '6%', depth: -40 },
  { label: 'Брендбук', x: '74%', y: '74%', depth: 45 },
  { label: 'Reels 9:16', x: '-2%', y: '80%', depth: -30 },
]

function Chip({ chip, mx, my, ready, i }) {
  const x = useTransform(mx, (v) => v * chip.depth)
  const y = useTransform(my, (v) => v * chip.depth)
  return (
    <motion.div className="chip-pos" style={{ left: chip.x, top: chip.y, x, y }}>
      <motion.span
        className="chip"
        initial={{ opacity: 0, scale: 0.6 }}
        animate={ready ? { opacity: 1, scale: 1, y: [0, -10, 0] } : {}}
        transition={{
          opacity: { delay: 0.9 + i * 0.12, duration: 0.6 },
          scale: { delay: 0.9 + i * 0.12, duration: 0.6, ease: EASE },
          y: { duration: 4 + i, repeat: Infinity, ease: 'easeInOut' },
        }}
      >
        <i />
        {chip.label}
      </motion.span>
    </motion.div>
  )
}

export default function Hero({ ready }) {
  const ref = useRef(null)
  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const smx = useSpring(mx, { stiffness: 80, damping: 20 })
  const smy = useSpring(my, { stiffness: 80, damping: 20 })
  const rotateY = useTransform(smx, (v) => v * 22)
  const rotateX = useTransform(smy, (v) => v * -22)

  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const textY = useTransform(scrollYProgress, [0, 1], [0, 160])
  const fade = useTransform(scrollYProgress, [0, 0.8], [1, 0])
  const markScale = useTransform(scrollYProgress, [0, 1], [1, 0.75])
  const markRotate = useTransform(scrollYProgress, [0, 1], [0, 25])

  useEffect(() => {
    const onMove = (e) => {
      mx.set(e.clientX / window.innerWidth - 0.5)
      my.set(e.clientY / window.innerHeight - 0.5)
    }
    window.addEventListener('pointermove', onMove, { passive: true })
    return () => window.removeEventListener('pointermove', onMove)
  }, [mx, my])

  return (
    <section className="hero" ref={ref}>
      <NeuralBg />
      <div className="orb o1" />
      <div className="orb o2" />
      <div className="grid-bg" />

      <div className="wrap hero-row">
        <motion.div className="hero-text" style={{ y: textY, opacity: fade }}>
          <motion.span
            className="eyebrow"
            initial={{ opacity: 0 }}
            animate={ready ? { opacity: 1 } : {}}
            transition={{ duration: 0.4 }}
          >
            <span className="pulse" />
            {ready && <Scramble text="ИИ-продакшн · брендинг · видео" />}
          </motion.span>

          <h1>
            {WORDS.map((w, i) => (
              <span className="word-mask" key={i}>
                <motion.span
                  className={w.accent ? 'word accent' : 'word'}
                  initial={{ y: '115%', rotate: 6 }}
                  animate={ready ? { y: '0%', rotate: 0 } : {}}
                  transition={{ delay: 0.15 + i * 0.08, duration: 1, ease: EASE }}
                >
                  {w.t}
                </motion.span>
              </span>
            ))}
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={ready ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.7, duration: 0.9, ease: EASE }}
          >
            Создаём логотип, брендбук и рекламные ИИ-ролики для вашего бизнеса: быстро, красиво и в едином стиле.
          </motion.p>

          <motion.div
            className="cta"
            initial={{ opacity: 0, y: 24 }}
            animate={ready ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.85, duration: 0.9, ease: EASE }}
          >
            <Magnetic>
              <a className="btn fill" href={TELEGRAM} target="_blank" rel="noreferrer" data-cursor="Telegram">
                Написать в Telegram
              </a>
            </Magnetic>
            <Magnetic>
              <a className="btn line" href="#packages">
                Смотреть пакеты
              </a>
            </Magnetic>
          </motion.div>
        </motion.div>

        <motion.div
          className="mark-wrap"
          style={{ scale: markScale, opacity: fade }}
          initial={{ opacity: 0, scale: 0.8 }}
          animate={ready ? { opacity: 1, scale: 1 } : {}}
          transition={{ delay: 0.3, duration: 1.2, ease: EASE }}
        >
          <motion.div className="mark" style={{ rotateX, rotateY, rotate: markRotate }}>
            <div className="ring a" />
            <div className="ring b" />
            <div className="ring c" />
            <div className="mark-glow" />
            <img src="/logo.png" alt="Логотип Senem AI" className="mark-logo" />
          </motion.div>
          {CHIPS.map((c, i) => (
            <Chip key={c.label} chip={c} mx={smx} my={smy} ready={ready} i={i} />
          ))}
        </motion.div>
      </div>

      <motion.a
        href="#services"
        className="scroll-hint"
        initial={{ opacity: 0 }}
        animate={ready ? { opacity: 1 } : {}}
        transition={{ delay: 1.4 }}
        aria-label="Прокрутить вниз"
      >
        <span />
      </motion.a>
    </section>
  )
}
