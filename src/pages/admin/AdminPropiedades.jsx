import { useState } from 'react'
import { Link } from 'react-router-dom'
import Eyebrow from '../../components/Eyebrow.jsx'
import Icon from '../../design-system/Icon.jsx'
import { useAuth } from '../../admin/AuthContext.jsx'
import { useAdminProperties } from '../../admin/useAdminProperties.js'
import { deleteProperty, seedExamples, setVisible } from '../../admin/adminPropertiesService.js'
import { formatPrice, typeIcon } from '../../data/properties.js'

export default function AdminPropiedades() {
  const { user, signOut } = useAuth()
  const { properties, loading, error, reload } = useAdminProperties()
  const [busy, setBusy] = useState(null)
  const [message, setMessage] = useState('')

  // Ejecuta una acción sobre una propiedad y recarga la lista.
  const run = async (id, action) => {
    setBusy(id)
    setMessage('')
    try {
      await action()
      await reload()
    } catch {
      setMessage('No se pudo completar la acción. Probá de nuevo.')
    } finally {
      setBusy(null)
    }
  }

  const remove = (p) => {
    if (window.confirm(`¿Eliminar "${p.title}"? Esta acción no se puede deshacer.`)) {
      run(p.id, () => deleteProperty(p.id))
    }
  }

  const visibles = properties.filter((p) => p.visible).length

  return (
    <section className="section page-head">
      <div className="container">
        <div className="section__head">
          <div>
            <Eyebrow>Administración</Eyebrow>
            <h1 className="h1--md">Propiedades</h1>
            <p className="lead">
              {properties.length} en total · {visibles} visibles · {properties.length - visibles} ocultas
            </p>
          </div>
          <div className="actions">
            <Link to="/admin/nueva" className="btn btn--dark">
              <Icon name="plus" size="sm" /> Agregar propiedad
            </Link>
            <button className="btn btn--soft" onClick={signOut} title={user?.email}>
              <Icon name="log-out" size="sm" /> Cerrar sesión
            </button>
          </div>
        </div>

        {message && <p className="form__error" role="alert">{message}</p>}
        {error && <p className="form__error" role="alert">No se pudieron cargar las propiedades.</p>}
        {loading && <p className="empty">Cargando…</p>}

        {!loading && !error && properties.length === 0 && (
          <div className="admin-empty">
            <p className="lead">Todavía no hay propiedades cargadas.</p>
            <div className="actions">
              <Link to="/admin/nueva" className="btn btn--dark">
                <Icon name="plus" size="sm" /> Agregar la primera
              </Link>
              <button
                className="btn btn--soft"
                disabled={busy === 'seed'}
                onClick={() => run('seed', seedExamples)}
              >
                Cargar propiedades de ejemplo
              </button>
            </div>
          </div>
        )}

        <ul className="admin-list">
          {properties.map((p) => (
            <li key={p.id} className={`admin-row ${p.visible ? '' : 'admin-row--hidden'}`}>
              <div className="admin-row__thumb">
                {p.image ? (
                  <img src={p.image} alt="" />
                ) : (
                  <Icon name={typeIcon(p.type)} size="lg" />
                )}
              </div>
              <div className="admin-row__info">
                <strong>{p.title}</strong>
                <span>
                  {p.operation} · {p.type} · {p.location}
                </span>
              </div>
              <div className="admin-row__price">{formatPrice(p)}</div>
              <div className="admin-row__tags">
                <span className={`tag ${p.visible ? 'tag--venta' : 'tag--oculta'}`}>
                  {p.visible ? 'Visible' : 'Oculta'}
                </span>
                {p.featured && <span className="tag">Destacada</span>}
              </div>
              <div className="admin-row__actions">
                <button
                  className="icon-btn"
                  disabled={busy === p.id}
                  aria-label={p.visible ? 'Ocultar propiedad' : 'Mostrar propiedad'}
                  title={p.visible ? 'Ocultar' : 'Mostrar'}
                  onClick={() => run(p.id, () => setVisible(p.id, !p.visible))}
                >
                  <Icon name={p.visible ? 'eye' : 'eye-off'} />
                </button>
                <Link to={`/admin/editar/${p.id}`} className="icon-btn" aria-label="Editar propiedad" title="Editar">
                  <Icon name="pencil" />
                </Link>
                <button
                  className="icon-btn icon-btn--danger"
                  disabled={busy === p.id}
                  aria-label="Eliminar propiedad"
                  title="Eliminar"
                  onClick={() => remove(p)}
                >
                  <Icon name="trash" />
                </button>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
