import { useMemo, useState, type FormEvent } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { Check } from 'lucide-react'
import { Img } from '../components/Img'
import { Lines, cut, glide } from '../components/Motion'
import { barbers, services } from '../data'
import { rub } from '../format'

const SLOTS = ['10:00', '10:45', '11:30', '12:15', '13:00', '14:30', '15:15', '16:00', '16:45', '17:30', '18:15', '19:00', '19:45']

function nextOpenDays(count: number) {
  const days: Date[] = []
  const d = new Date()
  d.setHours(0, 0, 0, 0)
  while (days.length < count) {
    if (d.getDay() !== 0) days.push(new Date(d)) // closed on Sundays
    d.setDate(d.getDate() + 1)
  }
  return days
}

/** Deterministic "already booked" slots so the schedule looks lived-in. */
function isTaken(day: Date, slot: string, barber: string) {
  const seed = `${day.toDateString()}${slot}${barber}`
  let h = 0
  for (let i = 0; i < seed.length; i++) h = (h * 31 + seed.charCodeAt(i)) >>> 0
  return h % 3 === 0
}

function isPast(day: Date, slot: string) {
  const [hh, mm] = slot.split(':').map(Number)
  const t = new Date(day)
  t.setHours(hh, mm)
  return t.getTime() < Date.now() + 30 * 60 * 1000
}

type Props = {
  service: string
  setService: (id: string) => void
  barber: string
  setBarber: (id: string) => void
}

export function Booking({ service, setService, barber, setBarber }: Props) {
  const days = useMemo(() => nextOpenDays(12), [])
  const [day, setDay] = useState(0)
  const [slot, setSlot] = useState('')
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [note, setNote] = useState('')
  const [error, setError] = useState('')
  const [booked, setBooked] = useState<string | null>(null)

  const svc = services.find((s) => s.id === service)
  const brb = barbers.find((b) => b.id === barber)
  const dayFmt = new Intl.DateTimeFormat('ru-RU', { weekday: 'short', day: 'numeric', month: 'short' })
  const longFmt = new Intl.DateTimeFormat('ru-RU', { weekday: 'long', day: 'numeric', month: 'long' })

  const submit = (e: FormEvent) => {
    e.preventDefault()
    const missing = !svc ? 'Выберите услугу' : !barber ? 'Выберите мастера' : !slot ? 'Выберите время' : name.trim().length < 2 ? 'Укажите имя' : !/^[+()\d\s-]{7,}$/.test(phone) ? 'Укажите телефон, по которому можно позвонить' : ''
    if (missing) {
      setError(`${missing}, чтобы записаться.`)
      return
    }
    setError('')
    setBooked('OB-' + Math.random().toString(36).slice(2, 7).toUpperCase())
  }

  const reset = () => {
    setBooked(null)
    setSlot('')
    setNote('')
  }

  return (
    <section className="booking" id="booking" aria-labelledby="booking-title">
      <Lines id="booking-title" className="booking__title" lines={['Запись']} />

      <AnimatePresence mode="wait">
        {booked ? (
          <motion.div
            key="done"
            className="booked"
            initial={{ clipPath: 'inset(0% 0% 100% 0%)' }}
            animate={{ clipPath: 'inset(0% 0% 0% 0%)' }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.9, ease: cut }}
            role="status"
          >
            <span className="booked__icon">
              <Check size={28} strokeWidth={2.5} aria-hidden="true" />
            </span>
            <h3 className="booked__title">Вы записаны</h3>
            <p className="booked__line">
              {svc?.name}, мастер {brb?.name ?? 'первый свободный'}, {longFmt.format(days[day])} в {slot}.
            </p>
            <p className="booked__ref">
              Номер записи <strong>{booked}</strong>. Накануне вечером пришлём напоминание на {phone}.
            </p>
            <button className="btn btn--ghost" onClick={reset}>
              Записаться ещё раз
            </button>
          </motion.div>
        ) : (
          <motion.form key="form" className="booking__form" onSubmit={submit} noValidate exit={{ opacity: 0, y: -20 }} transition={{ duration: 0.4 }}>
            <div className="booking__steps">
              <fieldset className="step">
                <legend>
                  <span className="step__n">1</span> Услуга
                </legend>
                <div className="opts opts--services">
                  {services.map((s) => (
                    <label key={s.id} className={`opt ${service === s.id ? 'opt--on' : ''}`}>
                      <input type="radio" name="service" value={s.id} checked={service === s.id} onChange={() => setService(s.id)} />
                      <span className="opt__name">{s.name}</span>
                      <span className="opt__meta">
                        {s.minutes} мин, {rub(s.price)}
                      </span>
                    </label>
                  ))}
                </div>
              </fieldset>

              <fieldset className="step">
                <legend>
                  <span className="step__n">2</span> Мастер
                </legend>
                <div className="opts opts--barbers">
                  {barbers.map((b) => (
                    <label key={b.id} className={`opt opt--barber ${barber === b.id ? 'opt--on' : ''}`}>
                      <input
                        type="radio"
                        name="barber"
                        value={b.id}
                        checked={barber === b.id}
                        onChange={() => {
                          setBarber(b.id)
                          setSlot('')
                        }}
                      />
                      <span className="opt__face">
                        <Img name={b.img} alt="" sizes="56px" />
                      </span>
                      <span className="opt__name">{b.name}</span>
                    </label>
                  ))}
                  <label className={`opt opt--barber ${barber === 'any' ? 'opt--on' : ''}`}>
                    <input
                      type="radio"
                      name="barber"
                      value="any"
                      checked={barber === 'any'}
                      onChange={() => {
                        setBarber('any')
                        setSlot('')
                      }}
                    />
                    <span className="opt__face opt__face--any" aria-hidden="true">
                      ?
                    </span>
                    <span className="opt__name">Любой свободный</span>
                  </label>
                </div>
              </fieldset>

              <fieldset className="step">
                <legend>
                  <span className="step__n">3</span> Дата и время
                </legend>
                <div className="days" role="radiogroup" aria-label="День">
                  {days.map((d, i) => (
                    <button
                      type="button"
                      role="radio"
                      aria-checked={day === i}
                      key={d.toISOString()}
                      className={`day ${day === i ? 'day--on' : ''}`}
                      onClick={() => {
                        setDay(i)
                        setSlot('')
                      }}
                    >
                      <span className="day__wd">{new Intl.DateTimeFormat('ru-RU', { weekday: 'short' }).format(d)}</span>
                      <span className="day__n">{d.getDate()}</span>
                    </button>
                  ))}
                </div>
                <p className="days__month">{longFmt.format(days[day])}</p>
                <div className="slots" role="radiogroup" aria-label="Время">
                  {SLOTS.map((t) => {
                    const off = isPast(days[day], t) || isTaken(days[day], t, barber || 'any')
                    return (
                      <button
                        type="button"
                        role="radio"
                        aria-checked={slot === t}
                        key={t}
                        disabled={off}
                        className={`slot ${slot === t ? 'slot--on' : ''}`}
                        onClick={() => setSlot(t)}
                      >
                        {t}
                        {off && <span className="sr-only"> (занято)</span>}
                      </button>
                    )
                  })}
                </div>
              </fieldset>

              <fieldset className="step">
                <legend>
                  <span className="step__n">4</span> Контакты
                </legend>
                <div className="fields">
                  <label className="field">
                    <span>Имя</span>
                    <input value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" required />
                  </label>
                  <label className="field">
                    <span>Телефон</span>
                    <input value={phone} onChange={(e) => setPhone(e.target.value)} type="tel" autoComplete="tel" inputMode="tel" placeholder="+7 900 000-00-00" required />
                  </label>
                  <label className="field field--wide">
                    <span>Пожелания (необязательно)</span>
                    <input value={note} onChange={(e) => setNote(e.target.value)} placeholder="Отращиваю длину, хочу впервые фейд…" />
                  </label>
                </div>
              </fieldset>
            </div>

            <aside className="summary" aria-label="Сводка записи">
              <h3 className="summary__title">Ваша запись</h3>
              <dl className="summary__list">
                <div>
                  <dt>Услуга</dt>
                  <dd>{svc?.name ?? 'Не выбрана'}</dd>
                </div>
                <div>
                  <dt>Мастер</dt>
                  <dd>{barber === 'any' ? 'Любой свободный' : brb?.name ?? 'Не выбран'}</dd>
                </div>
                <div>
                  <dt>Когда</dt>
                  <dd>{slot ? `${dayFmt.format(days[day])}, ${slot}` : 'Выберите время'}</dd>
                </div>
                <div>
                  <dt>Длительность</dt>
                  <dd>{svc ? `${svc.minutes} мин` : '—'}</dd>
                </div>
              </dl>
              <div className="summary__total">
                <span>Итого</span>
                <motion.strong key={svc?.price ?? 0} initial={{ y: 12, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.4, ease: glide }}>
                  {rub(svc?.price ?? 0)}
                </motion.strong>
              </div>
              <button type="submit" className="btn btn--bronze summary__btn">
                Записаться
              </button>
              <p className="summary__error" aria-live="polite">
                {error}
              </p>
              <p className="summary__fine">Оплата в барбершопе. Отменить запись бесплатно можно за 3 часа.</p>
            </aside>
          </motion.form>
        )}
      </AnimatePresence>
    </section>
  )
}
