import { useMemo } from 'react'
import { useSearchParams } from 'react-router-dom'
import Eyebrow from '../components/Eyebrow.jsx'
import PropertyCard from '../components/PropertyCard.jsx'
import { propertiesPage } from '../data/content.js'
import { propertyTypes } from '../data/properties.js'
import { useProperties } from '../data/useProperties.js'

const operations = [
  { value: 'Todas', label: 'Todas' },
  { value: 'Venta', label: 'En venta' },
  { value: 'Alquiler', label: 'En alquiler' },
]

export default function Propiedades() {
  const [params, setParams] = useSearchParams()
  const { properties, loading, error } = useProperties()
  const op = params.get('op') || 'Todas'
  const type = params.get('tipo') || 'Todos'

  const set = (key, value, empty) => {
    const next = new URLSearchParams(params)
    if (value === empty) next.delete(key)
    else next.set(key, value)
    setParams(next, { replace: true })
  }

  const filtered = useMemo(
    () =>
      properties.filter(
        (p) => (op === 'Todas' || p.operation === op) && (type === 'Todos' || p.type === type),
      ),
    [properties, op, type],
  )

  return (
    <section className="section page-head">
      <div className="container">
        <Eyebrow>{propertiesPage.eyebrow}</Eyebrow>
        <h1 className="h1--md">{propertiesPage.title}</h1>
        <p className="lead lead--narrow">{propertiesPage.text}</p>

        <div className="filters">
          <div className="filters__group">
            {operations.map((o) => (
              <button
                key={o.value}
                className={`chip ${op === o.value ? 'chip--active' : ''}`}
                onClick={() => set('op', o.value, 'Todas')}
              >
                {o.label}
              </button>
            ))}
          </div>
          <label className="filters__type">
            <span>Tipo</span>
            <select value={type} onChange={(e) => set('tipo', e.target.value, 'Todos')}>
              <option>Todos</option>
              {propertyTypes.map((t) => (
                <option key={t}>{t}</option>
              ))}
            </select>
          </label>
        </div>

        {loading && <p className="count">Cargando propiedades…</p>}
        {error && <p className="empty">No pudimos cargar las propiedades. Probá de nuevo en un momento.</p>}
        {!loading && !error && (
          <>
            <p className="count">
              {filtered.length} {filtered.length === 1 ? 'propiedad disponible' : 'propiedades disponibles'}
            </p>
            {filtered.length ? (
              <div className="grid">
                {filtered.map((p) => (
                  <PropertyCard key={p.id} p={p} />
                ))}
              </div>
            ) : (
              <p className="empty">No hay propiedades con esos filtros.</p>
            )}
          </>
        )}
      </div>
    </section>
  )
}
