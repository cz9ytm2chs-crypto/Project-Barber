import { useState } from 'react'
import { AnimatePresence, motion, useMotionValue, useReducedMotion, useSpring } from 'motion/react'
import { Img } from '../components/Img'
import { Lines, Rise, glide } from '../components/Motion'
import { services } from '../data'
import { rub } from '../format'

export function Services({ onPick }: { onPick: (id: string) => void }) {
  const reduce = useReducedMotion()
  const [active, setActive] = useState<string | null>(null)
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const sx = useSpring(x, { stiffness: 160, damping: 22 })
  const sy = useSpring(y, { stiffness: 160, damping: 22 })
  const activeService = services.find((s) => s.id === active)

  return (
    <section
      className="services"
      id="services"
      aria-labelledby="services-title"
      onPointerMove={(e) => {
        if (e.pointerType !== 'mouse') return
        x.set(e.clientX)
        y.set(e.clientY)
      }}
    >
      <div className="services__head">
        <Lines id="services-title" className="services__title" lines={['Услуги']} />
        <Rise className="services__note">
          <p>В цену входят мытьё, горячее полотенце и укладка. Нажмите на услугу, чтобы сразу перейти к записи.</p>
        </Rise>
      </div>

      <ul className="services__list" onPointerLeave={() => setActive(null)}>
        {services.map((s, i) => (
          <motion.li
            key={s.id}
            className={`svc ${active === s.id ? 'svc--active' : ''}`}
            initial={reduce ? false : { opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '0px 0px -5% 0px' }}
            transition={{ duration: 0.8, ease: glide, delay: i * 0.06 }}
            onPointerEnter={(e) => e.pointerType === 'mouse' && setActive(s.id)}
          >
            <a
              href="#booking"
              className="svc__link"
              onClick={() => onPick(s.id)}
              onFocus={() => setActive(s.id)}
              onBlur={() => setActive(null)}
            >
              <span className="svc__thumb" aria-hidden="true">
                <Img name={s.img} alt="" sizes="96px" />
              </span>
              <span className="svc__name">{s.name}</span>
              <span className="svc__note">{s.note}</span>
              <span className="svc__time">{s.minutes} мин</span>
              <span className="svc__price">{rub(s.price)}</span>
            </a>
          </motion.li>
        ))}
      </ul>

      {/* Cursor-following preview, desktop pointer only */}
      <motion.div className="svc-preview" style={{ x: sx, y: sy }} aria-hidden="true">
        <AnimatePresence mode="popLayout">
          {activeService && (
            <motion.div
              key={activeService.id}
              className="svc-preview__frame"
              initial={{ clipPath: 'inset(50% 50% 50% 50%)', rotate: -4 }}
              animate={{ clipPath: 'inset(0% 0% 0% 0%)', rotate: 0 }}
              exit={{ clipPath: 'inset(50% 50% 50% 50%)', rotate: 4 }}
              transition={{ duration: 0.5, ease: glide }}
            >
              <Img name={activeService.img} alt="" sizes="320px" />
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </section>
  )
}
