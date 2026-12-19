import { motion, useReducedMotion } from 'motion/react'
import { Img } from '../components/Img'
import { Lines, glide } from '../components/Motion'
import { barbers } from '../data'

export function Barbers({ onPick }: { onPick: (id: string) => void }) {
  const reduce = useReducedMotion()
  return (
    <section className="barbers" id="barbers" aria-labelledby="barbers-title">
      <div className="barbers__head">
        <Lines id="barbers-title" className="barbers__title" lines={['The chairs', 'and the people', 'behind them']} />
      </div>
      <ul className="barbers__grid">
        {barbers.map((b, i) => (
          <motion.li
            key={b.id}
            className="barber"
            initial={reduce ? false : { opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '0px 0px -8% 0px' }}
            transition={{ duration: 1.1, ease: glide, delay: i * 0.09 }}
          >
            <a href="#booking" className="barber__link" onClick={() => onPick(b.id)} aria-label={`Book with ${b.name}`}>
              <div className="barber__photo">
                <Img name={b.img} alt={b.alt} sizes="(max-width: 768px) 80vw, 24vw" />
                <span className="barber__years">{b.years} yrs</span>
              </div>
              <h3 className="barber__name">{b.name}</h3>
              <p className="barber__role">{b.role}</p>
              <span className="barber__cta">Book with {b.name.split(' ')[0]}</span>
            </a>
          </motion.li>
        ))}
      </ul>
    </section>
  )
}
