import { Link, useNavigate } from 'react-router-dom'
import { useState } from 'react'
import Eyebrow from '../components/Eyebrow.jsx'
import CheckItem from '../components/CheckItem.jsx'
import Icon from '../design-system/Icon.jsx'
import Media from '../components/Media.jsx'
import PropertyCard from '../components/PropertyCard.jsx'
import { home, site, TASAR_PATH } from '../data/content.js'
import { propertyTypes } from '../data/properties.js'
import { useProperties } from '../data/useProperties.js'

export default function Home() {
  const navigate = useNavigate()
  const { properties, loading, error } = useProperties()
  // Destacadas; si ninguna está marcada, se muestran las más recientes.
  const featuredList = properties.some((p) => p.featured)
    ? properties.filter((p) => p.featured).slice(0, 3)
    : properties.slice(0, 3)
  const [op, setOp] = useState('Venta')
  const [type, setType] = useState('Todos')

  const search = (e) => {
    e.preventDefault()
    const params = new URLSearchParams({ op })
    if (type !== 'Todos') params.set('tipo', type)
    navigate(`/propiedades?${params}`)
  }

  const { hero, featured, about, process, cta } = home

  return (
    <>
      <section className="hero">
        <div className="container hero__grid">
          <div>
            <Eyebrow>{hero.eyebrow}</Eyebrow>
            <h1>{hero.title}</h1>
            <p className="lead">{hero.text}</p>
            <div className="actions">
              <Link to="/propiedades" className="btn btn--dark">Ver propiedades</Link>
              <a
                className="btn btn--soft"
                href={`https://wa.me/${site.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Icon name="whatsapp" size="sm" />
                Hablar con un asesor
              </a>
            </div>
            <form className="search" onSubmit={search}>
              <label>
                <span>Quiero</span>
                <select value={op} onChange={(e) => setOp(e.target.value)}>
                  <option value="Venta">Comprar</option>
                  <option value="Alquiler">Alquilar</option>
                </select>
              </label>
              <label>
                <span>Tipo de propiedad</span>
                <select value={type} onChange={(e) => setType(e.target.value)}>
                  <option>Todos</option>
                  {propertyTypes.map((t) => (
                    <option key={t}>{t}</option>
                  ))}
                </select>
              </label>
              <button className="btn btn--gold" type="submit"><Icon name="search" size="sm" /> Buscar</button>
            </form>
          </div>
          <div className="hero__visual">
            <Media src={hero.image} alt="Frente de la oficina" label="Foto de la oficina" className="hero__img" />
            <Link to="/propiedades" className="hero__card">
              <span className="icon-badge icon-badge--soft icon-badge--lg">
                <Icon name="building" size="md" />
              </span>
              <span className="hero__card-text">
                <strong>{hero.card.title}</strong>
                <span>{hero.card.text}</span>
                <em>Ver listado <Icon name="arrow-right" size="sm" /></em>
              </span>
            </Link>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section__head">
            <div>
              <Eyebrow>{featured.eyebrow}</Eyebrow>
              <h2>{featured.title}</h2>
            </div>
            <Link to="/propiedades" className="link-arrow">Ver todo el listado <Icon name="arrow-right" size="sm" /></Link>
          </div>
          {loading && <p className="empty">Cargando propiedades…</p>}
          {error && <p className="empty">No pudimos cargar las propiedades. Probá de nuevo en un momento.</p>}
          {!loading && !error && featuredList.length === 0 && (
            <p className="empty">Muy pronto vamos a publicar nuevas propiedades.</p>
          )}
          <div className="grid">
            {featuredList.map((p) => (
              <PropertyCard key={p.id} p={p} />
            ))}
          </div>
        </div>
      </section>

      <section className="section section--tint">
        <div className="container split">
          <Media src={about.image} alt="Apretón de manos" label="Foto" className="split__img" />
          <div>
            <Eyebrow>{about.eyebrow}</Eyebrow>
            <h2>{about.title}</h2>
            <p className="lead">{about.text}</p>
            <ul className="checks">
              {about.bullets.map((b) => (
                <CheckItem key={b}>{b}</CheckItem>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <Eyebrow>{process.eyebrow}</Eyebrow>
          <h2>{process.title}</h2>
          <div className="steps">
            {process.steps.map((s, i) => (
              <div key={s.title} className="step">
                <div className="step__top">
                  <span className="icon-badge icon-badge--ink icon-badge--lg">
                    <Icon name={s.icon} size="lg" />
                  </span>
                  <span className="step__n">{i + 1}</span>
                </div>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--tight">
        <div className="container">
          <div className="cta">
            <div>
              <Eyebrow>{cta.eyebrow}</Eyebrow>
              <h2>{cta.title}</h2>
              <p className="lead">{cta.text}</p>
            </div>
            <div className="actions">
              <Link to={TASAR_PATH} className="btn btn--dark">Pedir tasación</Link>
              <a className="btn btn--soft" href={`tel:${site.phoneRaw}`}><Icon name="phone" size="sm" /> Llamar ahora</a>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
