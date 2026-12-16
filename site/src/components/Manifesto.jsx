import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'

const TEXT =
  'Мы соединяем дизайн и искусственный интеллект, чтобы ваш бизнес выглядел дорого, звучал уверенно и продавал каждый день.'
const HIGHLIGHT = new Set(['дизайн', 'интеллект,', 'дорого,', 'уверенно', 'продавал'])

function Word({ children, range, progress, accent }) {
  const opacity = useTransform(progress, range, [0.12, 1])
  const y = useTransform(progress, range, [8, 0])
  return (
    <motion.span className={accent ? 'mw accent' : 'mw'} style={{ opacity, y }}>
      {children}
    </motion.span>
  )
}

export default function Manifesto() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 80%', 'end 45%'] })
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
