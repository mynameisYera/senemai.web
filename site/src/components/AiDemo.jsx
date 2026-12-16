import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useInView } from 'framer-motion'
import { BRIEFS, EASE, GEN_STEPS } from '../data'
import { Reveal, Scramble } from './ui'

function BrandMark({ brief, size = 120 }) {
  const [bg, main, , extra] = brief.palette
  const letter = brief.name[0]
  const shapes = {
    circle: <motion.circle cx="60" cy="60" r="48" />,
    arch: <motion.path d="M20 104V56a40 40 0 0 1 80 0v48z" />,
    hex: <motion.path d="M60 10l43 25v50l-43 25-43-25V35z" />,
  }
  const shape = shapes[brief.shape]
  return (
    <svg width={size} height={size} viewBox="0 0 120 120" className="gen-mark">
      <motion.g
        fill={main}
        initial={{ scale: 0, rotate: -30 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ duration: 0.8, ease: EASE }}
        style={{ originX: '50%', originY: '50%' }}
      >
        {shape}
      </motion.g>
      <motion.g
        fill="none"
        stroke={extra}
        strokeWidth="3"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 1.2, delay: 0.2 }}
        style={{ scale: 1.12, originX: '50%', originY: '50%' }}
      >
        {shape}
      </motion.g>
      <motion.text
        x="60"
        y="76"
        textAnchor="middle"
        fontFamily="Unbounded, sans-serif"
        fontWeight="800"
        fontSize="46"
        fill={bg}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5, duration: 0.6 }}
      >
        {letter}
      </motion.text>
    </svg>
  )
}

function Result({ brief }) {
  const [bg, main, light] = brief.palette
  return (
    <motion.div
      className="gen-result"
      key={brief.id}
      initial="hidden"
      animate="show"
      exit={{ opacity: 0, transition: { duration: 0.2 } }}
      variants={{ show: { transition: { staggerChildren: 0.12 } } }}
    >
      <motion.div className="gen-brand" variants={item}>
        <div className="gen-mark-box" style={{ background: bg }}>
          <BrandMark brief={brief} />
        </div>
        <div>
          <small>Логотип</small>
          <strong style={{ color: main }}>{brief.name}</strong>
          <em>{brief.tagline}</em>
        </div>
      </motion.div>

      <motion.div className="gen-palette" variants={item}>
        <small>Палитра</small>
        <div>
          {brief.palette.map((c, i) => (
            <motion.span
              key={c}
              style={{ background: c }}
              initial={{ scaleY: 0 }}
              animate={{ scaleY: 1 }}
              transition={{ delay: 0.3 + i * 0.08, duration: 0.6, ease: EASE }}
            >
              <b>{c}</b>
            </motion.span>
          ))}
        </div>
      </motion.div>

      <motion.div className="gen-type" variants={item}>
        <span className="aa" style={{ color: main }}>
          Aa
        </span>
        <div>
          <small>Типографика</small>
          <p>
            <b>{brief.name}</b>
            Заголовки, посты и титры роликов в одном стиле.
          </p>
        </div>
      </motion.div>

      <motion.div className="gen-phone" variants={item} style={{ '--c1': bg, '--c2': main, '--c3': light }}>
        <div className="phone-bars">
          {[0, 1, 2].map((i) => (
            <span key={i}>
              <motion.i
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 2.4, delay: i * 2.4, repeat: Infinity, repeatDelay: 4.8, ease: 'linear' }}
              />
            </span>
          ))}
        </div>
        <div className="phone-blob" />
        <div className="phone-copy">
          <BrandMark brief={brief} size={44} />
          <motion.p initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.8 }}>
            {brief.tagline}
          </motion.p>
        </div>
        <span className="phone-tag">Reels 9:16</span>
      </motion.div>
    </motion.div>
  )
}

const item = {
  hidden: { opacity: 0, y: 24, filter: 'blur(8px)' },
  show: { opacity: 1, y: 0, filter: 'blur(0px)', transition: { duration: 0.7, ease: EASE } },
}

export default function AiDemo() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, amount: 0.35 })
  const [active, setActive] = useState(0)
  const [run, setRun] = useState(0)
  const [typed, setTyped] = useState('')
  const [step, setStep] = useState(-1)
  const [done, setDone] = useState(false)
  const brief = BRIEFS[active]

  useEffect(() => {
    if (!inView) return
    const timers = []
    setTyped('')
    setStep(-1)
    setDone(false)
    let i = 0
    const typer = setInterval(() => {
      i++
      setTyped(brief.prompt.slice(0, i))
      if (i >= brief.prompt.length) {
        clearInterval(typer)
        GEN_STEPS.forEach((_, s) => timers.push(setTimeout(() => setStep(s), 300 + s * 520)))
        timers.push(setTimeout(() => setDone(true), 300 + GEN_STEPS.length * 520))
      }
    }, 18)
    return () => {
      clearInterval(typer)
      timers.forEach(clearTimeout)
    }
  }, [inView, brief, run])

  const progress = done ? 1 : (step + 1) / (GEN_STEPS.length + 1)

  return (
    <section id="demo" className="demo" ref={ref}>
      <div className="wrap">
        <Reveal className="head">
          <span className="eyebrow">
            <Scramble text="От брифа до бренда" />
          </span>
          <h2>
            Расскажите о бизнесе — <span className="accent">мы соберём образ</span>
          </h2>
          <p>Выберите пример брифа и посмотрите, как идея превращается в айдентику и ролик. Это демонстрация подхода: реальный проект мы делаем вместе с вами.</p>
        </Reveal>

        <Reveal className="demo-shell" delay={0.1}>
          <div className="terminal">
            <div className="term-head">
              <span className="dots">
                <i />
                <i />
                <i />
              </span>
              <span>senem.ai / studio</span>
            </div>

            <div className="brief-tabs" role="tablist">
              {BRIEFS.map((b, i) => (
                <button
                  key={b.id}
                  role="tab"
                  aria-selected={i === active}
                  className={i === active ? 'is-active' : ''}
                  onClick={() => {
                    setActive(i)
                    setRun((r) => r + 1)
                  }}
                >
                  {i === active && <motion.span layoutId="brief-pill" className="pill" transition={{ type: 'spring', stiffness: 400, damping: 32 }} />}
                  <span className="label">{b.label}</span>
                </button>
              ))}
            </div>

            <div className="term-body">
              <div className="prompt">
                <span className="prompt-sign">бриф ›</span>
                <span>
                  {typed}
                  <span className="caret" />
                </span>
              </div>
              <ul className="gen-steps">
                {GEN_STEPS.map((s, i) => (
                  <li key={s} className={i < step || done ? 'ok' : i === step ? 'run' : ''}>
                    <span className="st-icon" />
                    {s}
                  </li>
                ))}
              </ul>
              <div className="gen-progress">
                <motion.span animate={{ scaleX: progress }} transition={{ duration: 0.5, ease: EASE }} />
              </div>
              <button className="regen" onClick={() => setRun((r) => r + 1)} data-cursor="Ещё раз">
                ↻ Сгенерировать заново
              </button>
            </div>
          </div>

          <div className="result-pane">
            <AnimatePresence mode="wait">
              {done ? (
                <Result brief={brief} key={`${brief.id}-${run}`} />
              ) : (
                <motion.div className="skeleton" key="sk" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                  <div className="sk sk-a" />
                  <div className="sk sk-b" />
                  <div className="sk sk-c" />
                  <span className="sk-label">{step >= 0 ? GEN_STEPS[step] + '…' : 'Ожидаем бриф…'}</span>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
