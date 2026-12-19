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
          <h2>Find us</h2>
          <address>
            9 Steel Street
            <br />
            Warehouse District
          </address>
          <p className="contacts__hint">Black door, bronze handle, next to the print museum.</p>
        </Rise>
        <Rise className="contacts__block" delay={0.08}>
          <h2>Call or write</h2>
          <a className="ulink" href="tel:+15550190417">+1 (555) 019-0417</a>
          <a className="ulink" href="mailto:chair@obsidian.example">chair@obsidian.example</a>
          <a className="ulink" href="https://www.instagram.com/" target="_blank" rel="noreferrer">
            Instagram <ArrowUpRight size={15} aria-hidden="true" />
          </a>
        </Rise>
        <Rise className="contacts__block" delay={0.16}>
          <h2>Hours</h2>
          <table className="hours">
            <tbody>
              <tr>
                <th scope="row">Monday – Friday</th>
                <td>10:00 – 21:00</td>
              </tr>
              <tr>
                <th scope="row">Saturday</th>
                <td>10:00 – 19:00</td>
              </tr>
              <tr>
                <th scope="row">Sunday</th>
                <td>Closed</td>
              </tr>
            </tbody>
          </table>
        </Rise>
      </div>

      <div className="giant" aria-hidden="true">
        <motion.span style={{ x }}>Obsidian</motion.span>
      </div>

      <div className="contacts__base">
        <p>© 2026 Obsidian Barber Club. Photographs from Unsplash.</p>
        <a className="ulink" href="#top">Back to top</a>
      </div>
    </footer>
  )
}
