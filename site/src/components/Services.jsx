import { motion } from 'framer-motion'
import { EASE, SERVICES } from '../data'
import { Reveal, Scramble, TiltCard } from './ui'

const draw = {
  hidden: { pathLength: 0, opacity: 0 },
  show: (i) => ({
    pathLength: 1,
    opacity: 1,
    transition: { pathLength: { delay: 0.3 + i * 0.2, duration: 1.2, ease: EASE }, opacity: { delay: 0.3 + i * 0.2, duration: 0.2 } },
  }),
}

function Icon({ type }) {
  const common = { variants: draw, stroke: 'currentColor', strokeWidth: 2, fill: 'none', strokeLinecap: 'round', strokeLinejoin: 'round' }
  return (
    <motion.svg className="svc-icon" viewBox="0 0 48 48" initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.6 }}>
      {type === 'brand' && (
        <>
          <motion.circle cx="24" cy="24" r="18" custom={0} {...common} />
          <motion.path d="M16 30c4-14 12-14 16 0M18 22h12" custom={1} {...common} />
        </>
      )}
      {type === 'video' && (
        <>
          <motion.rect x="6" y="10" width="36" height="28" rx="6" custom={0} {...common} />
          <motion.path d="M21 18l9 6-9 6z" custom={1} {...common} />
        </>
      )}
      {type === 'combo' && (
        <>
          <motion.circle cx="18" cy="24" r="11" custom={0} {...common} />
          <motion.rect x="22" y="13" width="20" height="22" rx="5" custom={1} {...common} />
        </>
      )}
    </motion.svg>
  )
}

export default function Services() {
  return (
    <section id="services">
      <div className="wrap">
        <Reveal className="head">
          <span className="eyebrow">
            <Scramble text="Что мы делаем" />
          </span>
          <h2>Три направления, один стиль</h2>
          <p>Берите только нужное или соберите бренд и видео вместе: так выгоднее и всё выглядит как единое целое.</p>
        </Reveal>

        <div className="cards">
          {SERVICES.map((s, i) => (
            <Reveal key={s.num} delay={i * 0.12}>
              <TiltCard className={`card svc${s.tag ? ' featured' : ''}`}>
                <div className="svc-top">
                  <span className="num">{s.num}</span>
                  <Icon type={s.icon} />
                </div>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
                <ul>
                  {s.items.map((it) => (
                    <li key={it}>{it}</li>
                  ))}
                </ul>
                {s.tag && <span className="tag">{s.tag}</span>}
              </TiltCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
