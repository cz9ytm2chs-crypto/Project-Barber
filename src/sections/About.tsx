import { Img } from '../components/Img'
import { Lines, Rise, Wipe } from '../components/Motion'

export function About() {
  return (
    <section className="about" id="about" aria-labelledby="about-title">
      <Lines id="about-title" className="about__title" lines={['A haircut', 'is a forty-', 'minute promise.']} />

      <Wipe className="about__wide" from="left" parallax={50}>
        <Img name="about1" alt="The shop floor: brick walls, leather barber chairs and warm pendant lights" sizes="(max-width: 768px) 100vw, 62vw" />
      </Wipe>

      <div className="about__copy">
        <Rise>
          <p className="about__lead">
            We opened in 2017 in a former printing house, with three chairs bought from a closing shop in Naples and one rule:
            nobody leaves until the cut is right.
          </p>
        </Rise>
        <Rise delay={0.1}>
          <p>
            Every appointment starts with a conversation and ends with a hot towel. We do not double-book, we do not upsell
            product, and we would rather tell you a style will not suit your hair than take your money for it.
          </p>
        </Rise>
      </div>

      <Wipe className="about__small" from="right" delay={0.1} parallax={80}>
        <Img name="about2" alt="A vintage leather barber chair under a spotlight" sizes="(max-width: 768px) 70vw, 30vw" />
      </Wipe>

      <dl className="about__stats">
        {[
          ['2017', 'Opened in the old printing house on Steel Street'],
          ['6', 'Chairs, never more than one client each'],
          ['41,000', 'Haircuts since the first day'],
        ].map(([k, v], i) => (
          <Rise key={k} delay={i * 0.08} className="about__stat">
            <dt>{k}</dt>
            <dd>{v}</dd>
          </Rise>
        ))}
      </dl>
    </section>
  )
}
