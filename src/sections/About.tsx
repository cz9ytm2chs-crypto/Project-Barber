import { Img } from '../components/Img'
import { Lines, Rise, Wipe } from '../components/Motion'

export function About() {
  return (
    <section className="about" id="about" aria-labelledby="about-title">
      <Lines id="about-title" className="about__title" lines={['Стрижка —', 'это сорок', 'минут честной работы.']} />

      <Wipe className="about__wide" from="left" parallax={50}>
        <Img name="about1" alt="Зал барбершопа: кирпичные стены, кожаные кресла и тёплый свет ламп" sizes="(max-width: 768px) 100vw, 62vw" />
      </Wipe>

      <div className="about__copy">
        <Rise>
          <p className="about__lead">
            Мы открылись в 2017 году в здании бывшей типографии. Три кресла привезли из закрывшейся парикмахерской в Неаполе,
            а правило с тех пор одно: никто не уходит, пока стрижка не получилась.
          </p>
        </Rise>
        <Rise delay={0.1}>
          <p>
            Каждый визит начинается с разговора и заканчивается горячим полотенцем. Мы не записываем двоих на одно время,
            не навязываем косметику и честно скажем, если стрижка не подойдёт вашим волосам.
          </p>
        </Rise>
      </div>

      <Wipe className="about__small" from="right" delay={0.1} parallax={80}>
        <Img name="about2" alt="Винтажное кожаное кресло барбера под лампой" sizes="(max-width: 768px) 70vw, 30vw" />
      </Wipe>

      <dl className="about__stats">
        {[
          ['2017', 'Открылись в старой типографии на Стальной улице'],
          ['6', 'Кресел, и в каждом только один клиент'],
          ['41 000', 'Стрижек с первого дня'],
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
