import burst from '../assets/ornaments/line-burst.svg'
import sunrayRule from '../assets/ornaments/sunray-rule.svg'
import { currently, hero, SITE_NAME } from '../data/site'
import { routeHref } from '../hooks/useHashRoute'
import { ContactLinks } from './ContactLinks'
import { Greeting } from './Greeting'
import { ArrowIcon } from './icons'
import './Hero.css'

export function Hero() {
  return (
    <section className="hero">
      <div className="container hero__inner">
        <div className="hero__text">
          <Greeting />
          <h1 className="hero__title page-title" tabIndex={-1}>
            I'm <span className="hero__name">Gregory</span>.<br />
            I build interactive systems.
          </h1>
          <p className="hero__subtitle">{hero.subtitle}</p>

          <div className="hero__actions">
            <a className="btn btn--primary" href={routeHref('experience')}>
              Check My Work <ArrowIcon />
            </a>
            <ContactLinks className="hero__socials" />
          </div>
        </div>

        <div className="hero__portrait">
          <img className="hero__burst" src={burst} alt="" />
          <div className="hero__arch">
            <img src={hero.avatar} alt={SITE_NAME} width={800} height={800} />
          </div>
        </div>
      </div>

      <div className="container currently">
        <h2 className="label" id="currently">
          Currently
        </h2>
        <ul className="currently__list" aria-labelledby="currently">
          {currently.map((item) => (
            <li key={item} className="currently__chip">
              <span className="diamond" />
              {item}
            </li>
          ))}
        </ul>
      </div>

      <img className="hero__rule" src={sunrayRule} alt="" />
    </section>
  )
}
