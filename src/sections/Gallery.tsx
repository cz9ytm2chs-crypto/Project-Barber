import { Img } from '../components/Img'
import { Lines, Wipe } from '../components/Motion'

const shots = [
  { img: 'g1', alt: 'Окантовка шеи машинкой', cap: 'Окантовка, Андрей' },
  { img: 'g2', alt: 'Скин-фейд и борода крупным планом', cap: 'Скин-фейд и борода' },
  { img: 'g3', alt: 'Расчёски, машинки и помада на рабочем столе', cap: 'Рабочий стол' },
  { img: 'g4', alt: 'Фен и ножницы на тёмном дереве', cap: 'Инструменты' },
  { img: 'g5', alt: 'Барбер стрижёт клиента ножницами у окна', cap: 'Стрижка ножницами, Лука' },
  { img: 'g6', alt: 'Барбер сушит клиенту волосы феном', cap: 'Финальная укладка' },
]

export function Gallery() {
  return (
    <section className="gallery" id="gallery" aria-labelledby="gallery-title">
      <Lines id="gallery-title" className="gallery__title" lines={['Из нашего', 'зала']} />
      <div className="gallery__grid">
        {shots.map((s, i) => (
          <figure className={`shot shot--${i + 1}`} key={s.img}>
            <Wipe from={i % 2 ? 'right' : 'left'} parallax={i % 3 === 1 ? 40 : 0}>
              <Img name={s.img} alt={s.alt} sizes="(max-width: 768px) 92vw, 45vw" />
            </Wipe>
            <figcaption>{s.cap}</figcaption>
          </figure>
        ))}
      </div>
    </section>
  )
}
