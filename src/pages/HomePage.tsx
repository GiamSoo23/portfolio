import { Hero } from '../components/Hero'
import { ArrowIcon } from '../components/icons'
import { SectionHeader } from '../components/SectionHeader'
import halfLamp from '../assets/ornaments/half-lamp.svg'
import { about, education, pages } from '../data/site'
import { routeHref } from '../hooks/useHashRoute'
import './HomePage.css'

export function HomePage() {
  return (
    <>
      <Hero />

      <section className="about on-cream">
        <SectionHeader label="My story" title="A bit about me" onCream />
        <div className="about__inner">
          <div className="about__text">
            {about.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>

          <div className="education">
            <h3 className="education__label">Education</h3>
            <p className="education__degree">{education.degree}</p>
            <p className="education__school">{education.school}</p>
            <p className="education__meta">
              {education.location} · {education.graduation}
            </p>
            <div className="education__divider">
              <span className="diamond" />
            </div>
            <p className="education__meta">{education.languages}</p>
          </div>
        </div>
      </section>

      <section className="explore">
        <SectionHeader label="Explore" title="What I've been up to" />
        <ul className="explore__cards">
          {pages
            .filter((page) => page.id !== 'home' && page.visible)
            .map((page) => (
              <li key={page.id}>
                <a href={routeHref(page.id)} className="arch-card">
                  <div className="arch-card__image">
                    {page.thumbnail && <img className="arch-card__photo" src={page.thumbnail.src} alt="" loading="lazy" />}
                    <img className="arch-card__lamp" src={halfLamp} alt="" />
                  </div>
                  <div className="arch-card__body">
                    <h3 className="arch-card__title">{page.label}</h3>
                    <p className="arch-card__text">{page.description}</p>
                    <span className="link-rule">
                      Open {page.label} <ArrowIcon />
                    </span>
                  </div>
                </a>
              </li>
            ))}
        </ul>
      </section>
    </>
  )
}
