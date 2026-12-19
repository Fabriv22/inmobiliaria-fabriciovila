import { Link } from 'react-router-dom'
import Logo from './Logo.jsx'
import Icon from '../design-system/Icon.jsx'
import { nav, site } from '../data/content.js'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__grid">
        <div>
          <Logo />
          <p className="footer__text">{site.footerText}</p>
          <div className="social">
            <a href={`tel:${site.phoneRaw}`} aria-label="Llamar"><Icon name="phone" /></a>
            <a href={`mailto:${site.email}`} aria-label="Email"><Icon name="mail" /></a>
            <a href={`https://wa.me/${site.whatsapp}`} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp"><Icon name="whatsapp" /></a>
            <a href={site.instagram} aria-label="Instagram"><Icon name="instagram" /></a>
            <a href={site.facebook} aria-label="Facebook"><Icon name="facebook" /></a>
          </div>
        </div>
        <div>
          <h4>Navegación</h4>
          <ul>
            {nav.map((l) => (
              <li key={l.to}>
                <Link to={l.to}>{l.label}</Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h4>Oficina</h4>
          <p>{site.addressLine1}<br />{site.addressLine2}</p>
          <p>{site.phone}</p>
          <p>{site.email}</p>
          <p>{site.hours[0]}<br />{site.hours[1]}</p>
        </div>
      </div>
      <div className="container footer__legal">
        <span>© {new Date().getFullYear()} {site.name} {site.tagline}. Todos los derechos reservados.</span>
        <span>{site.license}</span>
        <Link to="/admin" className="footer__admin">Administración</Link>
      </div>
    </footer>
  )
}
