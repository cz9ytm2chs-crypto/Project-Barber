import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react'
import { ArrowUpRight } from 'lucide-react'
import { Rise } from '../components/Motion'

export function Contacts() {
  const ref = useRef<HTMLElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end end'] })
  const x = useTransform(scrollYProgress, [0, 1], reduce ? ['0%', '0%'] : ['-12%', '0%'])

  return (
    <footer className="contacts" id="contacts" ref={ref}>
      <div className="contacts__grid">
        <Rise className="contacts__block">
          <h2>Адрес</h2>
          <address>
            Стальная улица, 9
            <br />
            Складской квартал
          </address>
          <p className="contacts__hint">Чёрная дверь с бронзовой ручкой, рядом с музеем печати.</p>
        </Rise>
        <Rise className="contacts__block" delay={0.08}>
          <h2>Связь</h2>
          <a className="ulink" href="tel:+79000190417">+7 900 019-04-17</a>
          <a className="ulink" href="mailto:chair@obsidian.example">chair@obsidian.example</a>
          <a className="ulink" href="https://www.instagram.com/" target="_blank" rel="noreferrer">
            Instagram <ArrowUpRight size={15} aria-hidden="true" />
          </a>
        </Rise>
        <Rise className="contacts__block" delay={0.16}>
          <h2>Часы работы</h2>
          <table className="hours">
            <tbody>
              <tr>
                <th scope="row">Понедельник – пятница</th>
                <td>10:00 – 21:00</td>
              </tr>
              <tr>
                <th scope="row">Суббота</th>
                <td>10:00 – 19:00</td>
              </tr>
              <tr>
                <th scope="row">Воскресенье</th>
                <td>Выходной</td>
              </tr>
            </tbody>
          </table>
        </Rise>
      </div>

      <div className="giant" aria-hidden="true">
        <motion.span style={{ x }}>Obsidian</motion.span>
      </div>

      <div className="contacts__base">
        <p>© 2026 Барбершоп Obsidian. Фотографии с Unsplash.</p>
        <a className="ulink" href="#top">Наверх</a>
      </div>
    </footer>
  )
}
