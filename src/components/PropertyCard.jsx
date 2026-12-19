import { Link } from 'react-router-dom'
import Icon from '../design-system/Icon.jsx'
import Media from './Media.jsx'
import { formatPrice, typeIcon } from '../data/properties.js'

export default function PropertyCard({ p }) {
  return (
    <article className="card">
      <Link to={`/propiedades/${p.id}`} className="card__media" aria-label={p.title}>
        <Media src={p.image} alt={p.title} label={p.type} icon={typeIcon(p.type)} />
      </Link>
      <div className="card__body">
        <div className="card__tags">
          <span className={`tag tag--${p.operation.toLowerCase()}`}>{p.operation}</span>
          <span className="card__type">{p.type}</span>
        </div>
        <h3>{p.title}</h3>
        <p className="card__loc">
          <Icon name="map-pin" size="sm" />
          {p.location}
        </p>
        <ul className="card__features">
          {p.rooms > 0 && (
            <li><Icon name="door" size="sm" />{p.rooms} amb.</li>
          )}
          {p.bedrooms > 0 && (
            <li><Icon name="bed" size="sm" />{p.bedrooms} dorm.</li>
          )}
          {p.baths > 0 && (
            <li><Icon name="bath" size="sm" />{p.baths} baños</li>
          )}
          {p.area > 0 && (
            <li><Icon name="area" size="sm" />{p.area.toLocaleString('es-AR')} m²</li>
          )}
        </ul>
        <div className="card__footer">
          <p className="card__price">
            {formatPrice(p)}
            {p.operation === 'Alquiler' && p.price > 0 && <small> /mes</small>}
          </p>
          <Link to={`/propiedades/${p.id}`} className="btn btn--soft btn--sm">
            Ver más <Icon name="arrow-right" size="sm" />
          </Link>
        </div>
      </div>
    </article>
  )
}
