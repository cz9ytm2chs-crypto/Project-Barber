import { Img } from '../components/Img'
import { Lines, Wipe } from '../components/Motion'

const shots = [
  { img: 'g1', alt: 'Clipper work on the back of a client’s neck', cap: 'Neckline, Andre' },
  { img: 'g2', alt: 'Close-up of a skin fade on a bearded client with tattoos', cap: 'Skin fade + beard' },
  { img: 'g3', alt: 'Combs, clippers and pomade laid out on the bench', cap: 'The bench' },
  { img: 'g4', alt: 'A hair dryer and scissors on dark wood', cap: 'Tools' },
  { img: 'g5', alt: 'Barber cutting a client’s hair in a bright corner of the shop', cap: 'Scissor cut, Luka' },
  { img: 'g6', alt: 'Barber blow-drying a client’s hair', cap: 'Finish' },
]

export function Gallery() {
  return (
    <section className="gallery" id="gallery" aria-labelledby="gallery-title">
      <Lines id="gallery-title" className="gallery__title" lines={['From', 'the floor']} />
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
