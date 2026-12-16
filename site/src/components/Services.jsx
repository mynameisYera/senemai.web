import { SERVICES } from '../data'
import { Logo, Reveal, TiltCard } from './ui'

export default function Services() {
  return (
    <section id="services">
      <div className="wrap">
        <Reveal className="head">
          <span className="eyebrow">Что мы делаем</span>
          <h2>Три направления, один стиль</h2>
          <p>Берите только нужное или соберите бренд и видео вместе: так выгоднее и всё выглядит как единое целое.</p>
        </Reveal>

        <div className="cards">
          {SERVICES.map((s, i) => (
            <Reveal key={s.num} delay={i * 0.12}>
              <TiltCard className={`card${s.featured ? ' featured' : ''}`}>
                <span className="card-num">{s.num}</span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
                <ul>
                  {s.items.map((it) => (
                    <li key={it}>{it}</li>
                  ))}
                </ul>
                {s.featured && <Logo className="card-logo" />}
              </TiltCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
