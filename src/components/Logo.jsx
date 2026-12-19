import { Link } from 'react-router-dom'
import { site } from '../data/content.js'

export default function Logo() {
  return (
    <Link to="/" className="logo" aria-label={`${site.name} ${site.tagline}`}>
      {site.logo ? (
        <img src={site.logo} alt={`${site.name} ${site.tagline}`} />
      ) : (
        <span className="logo__text">
          <strong>{site.name}</strong>
          <small>{site.tagline}</small>
        </span>
      )}
    </Link>
  )
}
