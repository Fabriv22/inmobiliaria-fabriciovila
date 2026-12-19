import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import Logo from './Logo.jsx'
import Icon from '../design-system/Icon.jsx'
import { nav, TASAR_PATH } from '../data/content.js'

export default function Header() {
  const [open, setOpen] = useState(false)
  const close = () => setOpen(false)

  return (
    <header className="header">
      <div className="container header__inner">
        <Logo />
        <button
          className="menu-toggle"
          aria-label="Abrir menú"
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          <Icon name={open ? 'close' : 'menu'} size="lg" />
        </button>
        <nav className={`nav ${open ? 'nav--open' : ''}`}>
          {nav.map((l) => (
            <NavLink key={l.to} to={l.to} end={l.to === '/'} onClick={close}>
              {l.label}
            </NavLink>
          ))}
          <Link to={TASAR_PATH} className="btn btn--dark nav__cta" onClick={close}>
            Tasar mi propiedad
          </Link>
        </nav>
      </div>
    </header>
  )
}
