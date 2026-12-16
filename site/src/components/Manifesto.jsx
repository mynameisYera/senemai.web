import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'

const TEXT = 'Логотип, брендбук и ролики от одной команды и в одном стиле — чтобы ваш бизнес узнавали в ленте с первой секунды.'
const HIGHLIGHT = new Set(['одной', 'одном', 'узнавали', 'первой', 'секунды.'])

function Word({ children, range, progress, accent }) {
  const opacity = useTransform(progress, range, [0.15, 1])
  return (
    <motion.span className={accent ? 'mw accent' : 'mw'} style={{ opacity }}>
      {children}
    </motion.span>
  )
}

export default function Manifesto() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 80%', 'end 50%'] })
  const words = TEXT.split(' ')

  return (
    <section className="manifesto" ref={ref}>
      <div className="wrap">
        <p>
          {words.map((w, i) => {
            const start = i / words.length
            return (
              <Word key={i} progress={scrollYProgress} range={[start, start + 1 / words.length]} accent={HIGHLIGHT.has(w)}>
                {w}
              </Word>
            )
          })}
        </p>
      </div>
    </section>
  )
}
