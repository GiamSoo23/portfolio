import logo from '../assets/ornaments/logo.svg'
import { SITE_NAME } from '../data/site'
import { routeHref } from '../hooks/useHashRoute'
import { ContactLinks } from './ContactLinks'
import './Footer.css'

export function Footer() {
  return (
    <footer className="footer">
      <a className="footer__logo" href={routeHref('home')} aria-label="Home">
        <img src={logo} alt="" width={100} height={110} />
      </a>
      <div className="footer__chain chain" />
      <nav aria-label="Contact">
        <ContactLinks className="footer__links" />
      </nav>
      <p className="footer__copy">
        © {new Date().getFullYear()} {SITE_NAME}. Built with React.
      </p>
    </footer>
  )
}
