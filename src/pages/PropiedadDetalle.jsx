import { Link, useParams } from 'react-router-dom'
import Media from '../components/Media.jsx'
import Icon from '../design-system/Icon.jsx'
import { site } from '../data/content.js'
import { formatPrice, typeIcon } from '../data/properties.js'
import { useProperty } from '../data/useProperties.js'

export default function PropiedadDetalle() {
  const { id } = useParams()
  const { property: p, loading } = useProperty(id)

  if (loading) {
    return (
      <section className="section page-head">
        <div className="container"><p className="empty">Cargando…</p></div>
      </section>
    )
  }

  if (!p) {
    return (
      <section className="section page-head">
        <div className="container">
          <h1 className="h1--md">Propiedad no encontrada</h1>
          <Link to="/propiedades" className="link-arrow"><Icon name="arrow-left" size="sm" /> Volver al listado</Link>
        </div>
      </section>
    )
  }

  const msg = `Hola, me interesa la propiedad "${p.title}" (${p.operation}, ${formatPrice(p)}).`
  const facts = [
    p.rooms > 0 && ['Ambientes', p.rooms, 'door'],
    p.bedrooms > 0 && ['Dormitorios', p.bedrooms, 'bed'],
    p.baths > 0 && ['Baños', p.baths, 'bath'],
    p.area > 0 && ['Superficie', `${p.area.toLocaleString('es-AR')} m²`, 'area'],
  ].filter(Boolean)

  return (
    <section className="section page-head">
      <div className="container">
        <Link to="/propiedades" className="link-arrow"><Icon name="arrow-left" size="sm" /> Volver al listado</Link>
        <div className="detail">
          <Media src={p.image} alt={p.title} label={p.type} icon={typeIcon(p.type)} className="detail__img" />
          <div>
            <div className="card__tags">
              <span className={`tag tag--${p.operation.toLowerCase()}`}>{p.operation}</span>
              <span className="card__type">{p.type}</span>
            </div>
            <h1 className="h1--md">{p.title}</h1>
            <p className="card__loc">
              <Icon name="map-pin" size="sm" />
              {p.location}
            </p>
            <p className="detail__price">
              {formatPrice(p)}
              {p.operation === 'Alquiler' && p.price > 0 && <small> /mes</small>}
            </p>
            {facts.length > 0 && (
              <dl className="facts">
                {facts.map(([k, v, icon]) => (
                  <div key={k}>
                    <dt><Icon name={icon} size="sm" /> {k}</dt>
                    <dd>{v}</dd>
                  </div>
                ))}
              </dl>
            )}
            {p.description && <p className="lead detail__text">{p.description}</p>}
            <div className="actions">
              <a
                className="btn btn--dark"
                href={`https://wa.me/${site.whatsapp}?text=${encodeURIComponent(msg)}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Icon name="whatsapp" size="sm" />
                Consultar por WhatsApp
              </a>
              <a className="btn btn--soft" href={`tel:${site.phoneRaw}`}><Icon name="phone" size="sm" /> {site.phone}</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
