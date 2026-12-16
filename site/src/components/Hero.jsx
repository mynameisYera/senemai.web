import { useEffect, useRef } from 'react'
import { motion, useMotionValue, useScroll, useSpring, useTransform } from 'framer-motion'
import { EASE, INSTAGRAM, TELEGRAM } from '../data'
import { Arrow, Logo, Magnetic } from './ui'

const WORDS = [
  { t: 'Бренд,' },
  { t: 'который' },
  { t: 'запоминают.', accent: true },
  { t: 'Видео,' },
  { t: 'которое' },
  { t: 'продаёт.', accent: true },
]

const BADGE = 'брендинг · видео · senem ai · брендинг · видео · senem ai · '

export default function Hero({ ready }) {
  const ref = useRef(null)
  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const smx = useSpring(mx, { stiffness: 80, damping: 20 })
  const smy = useSpring(my, { stiffness: 80, damping: 20 })
  const rotateY = useTransform(smx, (v) => v * 18)
  const rotateX = useTransform(smy, (v) => v * -18)

  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const textY = useTransform(scrollYProgress, [0, 1], [0, 140])
  const fade = useTransform(scrollYProgress, [0, 0.8], [1, 0])
  const markScale = useTransform(scrollYProgress, [0, 1], [1, 0.8])
  const badgeRotate = useTransform(scrollYProgress, [0, 1], [0, 180])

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
      <div className="wrap hero-row">
        <motion.div className="hero-text" style={{ y: textY, opacity: fade }}>
          <motion.span
            className="eyebrow"
            initial={{ opacity: 0, y: 10 }}
            animate={ready ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, ease: EASE }}
          >
            Брендинг и видео для бизнеса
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
            Создаём логотип, брендбук и рекламные ролики для вашего бизнеса: быстро, красиво и в едином стиле.
          </motion.p>

          <motion.div
            className="cta"
            initial={{ opacity: 0, y: 24 }}
            animate={ready ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.85, duration: 0.9, ease: EASE }}
          >
            <Magnetic>
              <a className="btn fill" href={TELEGRAM} target="_blank" rel="noreferrer">
                Написать в Telegram
              </a>
            </Magnetic>
            <a className="text-link" href={INSTAGRAM} target="_blank" rel="noreferrer">
              Instagram <Arrow size={16} />
            </a>
          </motion.div>
        </motion.div>

        <motion.div
          className="mark-wrap"
          style={{ scale: markScale, opacity: fade }}
          initial={{ opacity: 0, scale: 0.85 }}
          animate={ready ? { opacity: 1, scale: 1 } : {}}
          transition={{ delay: 0.3, duration: 1.2, ease: EASE }}
        >
          <motion.div className="mark" style={{ rotateX, rotateY }}>
            <motion.svg className="badge" viewBox="0 0 200 200" style={{ rotate: badgeRotate }} aria-hidden="true">
              <defs>
                <path id="badge-circle" d="M100,100 m-86,0 a86,86 0 1,1 172,0 a86,86 0 1,1 -172,0" />
              </defs>
              <g className="badge-spin">
                <text>
                  <textPath href="#badge-circle" textLength="536" lengthAdjust="spacing">
                    {BADGE}
                  </textPath>
                </text>
              </g>
            </motion.svg>
            <Logo className="mark-logo" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
