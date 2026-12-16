import { INSTAGRAM, TELEGRAM } from '../data'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-big" aria-hidden="true">
        SENEM<span>AI</span>
      </div>
      <div className="wrap footer-row">
        <span>© {new Date().getFullYear()} Senem AI · Брендинг и ИИ-видео для бизнеса</span>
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
    </footer>
  )
}
