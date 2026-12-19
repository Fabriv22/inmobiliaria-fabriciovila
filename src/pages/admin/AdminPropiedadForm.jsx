import { useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import Eyebrow from '../../components/Eyebrow.jsx'
import Icon from '../../design-system/Icon.jsx'
import { compressImage } from '../../admin/imageUtils.js'
import { useAdminProperty } from '../../admin/useAdminProperties.js'
import { createProperty, updateProperty } from '../../admin/adminPropertiesService.js'
import { propertyTypes } from '../../data/properties.js'

const EMPTY = {
  title: '',
  operation: 'Venta',
  type: propertyTypes[0],
  location: '',
  currency: 'USD',
  price: '',
  rooms: '',
  bedrooms: '',
  baths: '',
  area: '',
  description: '',
  image: null,
  featured: false,
  visible: true,
}

function PropertyForm({ initial, id }) {
  const navigate = useNavigate()
  const [form, setForm] = useState({ ...EMPTY, ...initial })
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')

  const set = (e) => {
    const { name, type, value, checked } = e.target
    setForm((f) => ({ ...f, [name]: type === 'checkbox' ? checked : value }))
  }

  const pickImage = async (e) => {
    const file = e.target.files?.[0]
    if (!file) return
    setError('')
    try {
      setForm((f) => ({ ...f, image: null }))
      const image = await compressImage(file)
      setForm((f) => ({ ...f, image }))
    } catch (err) {
      setError(err.message || 'No se pudo procesar la imagen.')
    }
    e.target.value = ''
  }

  const submit = async (e) => {
    e.preventDefault()
    setSaving(true)
    setError('')
    try {
      if (id) await updateProperty(id, form)
      else await createProperty(form)
      navigate('/admin')
    } catch {
      setError('No se pudo guardar. Revisá tu conexión y probá de nuevo.')
      setSaving(false)
    }
  }

  return (
    <form className="form admin-form" onSubmit={submit}>
      <label className="form__full">
        <span>Título</span>
        <input name="title" value={form.title} onChange={set} placeholder="Casa con jardín en barrio residencial" required />
      </label>
      <label>
        <span>Operación</span>
        <select name="operation" value={form.operation} onChange={set}>
          <option>Venta</option>
          <option>Alquiler</option>
        </select>
      </label>
      <label>
        <span>Tipo</span>
        <select name="type" value={form.type} onChange={set}>
          {propertyTypes.map((t) => (
            <option key={t}>{t}</option>
          ))}
        </select>
      </label>
      <label className="form__full">
        <span>Ubicación</span>
        <input name="location" value={form.location} onChange={set} placeholder="Ciudad Nueva, 9 de Julio" required />
      </label>
      <label>
        <span>Moneda</span>
        <select name="currency" value={form.currency} onChange={set}>
          <option value="USD">Dólares (US$)</option>
          <option value="ARS">Pesos ($)</option>
        </select>
      </label>
      <label>
        <span>Precio (0 = consultar)</span>
        <input name="price" type="number" min="0" value={form.price} onChange={set} placeholder="0" />
      </label>
      <label>
        <span>Ambientes</span>
        <input name="rooms" type="number" min="0" value={form.rooms} onChange={set} />
      </label>
      <label>
        <span>Dormitorios</span>
        <input name="bedrooms" type="number" min="0" value={form.bedrooms} onChange={set} />
      </label>
      <label>
        <span>Baños</span>
        <input name="baths" type="number" min="0" value={form.baths} onChange={set} />
      </label>
      <label>
        <span>Superficie (m²)</span>
        <input name="area" type="number" min="0" value={form.area} onChange={set} />
      </label>
      <label className="form__full">
        <span>Descripción (opcional)</span>
        <textarea name="description" rows="5" value={form.description} onChange={set} />
      </label>

      <div className="form__full admin-image">
        <span className="admin-image__label">Foto principal</span>
        <div className="admin-image__box">
          {form.image ? (
            <img src={form.image} alt="Vista previa" />
          ) : (
            <Icon name="image" size="xl" />
          )}
        </div>
        <div className="actions">
          <label className="btn btn--soft btn--sm">
            <Icon name="upload" size="sm" /> {form.image ? 'Cambiar foto' : 'Subir foto'}
            <input type="file" accept="image/*" onChange={pickImage} hidden />
          </label>
          {form.image && (
            <button type="button" className="btn btn--soft btn--sm" onClick={() => setForm((f) => ({ ...f, image: null }))}>
              <Icon name="trash" size="sm" /> Quitar
            </button>
          )}
        </div>
        <small className="form__note">La foto se reduce automáticamente antes de guardarse.</small>
      </div>

      <label className="check-field">
        <input name="visible" type="checkbox" checked={form.visible} onChange={set} />
        <span>Visible en el sitio</span>
      </label>
      <label className="check-field">
        <input name="featured" type="checkbox" checked={form.featured} onChange={set} />
        <span>Destacada en el inicio</span>
      </label>

      {error && <p className="form__error form__full" role="alert">{error}</p>}
      <div className="actions form__full">
        <button className="btn btn--dark" type="submit" disabled={saving}>
          {saving ? 'Guardando…' : id ? 'Guardar cambios' : 'Agregar propiedad'}
        </button>
        <Link to="/admin" className="btn btn--soft">Cancelar</Link>
      </div>
    </form>
  )
}

export default function AdminPropiedadForm() {
  const { id } = useParams()
  const { property, loading, error } = useAdminProperty(id)

  return (
    <section className="section page-head">
      <div className="container container--narrow">
        <Link to="/admin" className="link-arrow"><Icon name="arrow-left" size="sm" /> Volver a propiedades</Link>
        <Eyebrow>Administración</Eyebrow>
        <h1 className="h1--md">{id ? 'Editar propiedad' : 'Agregar propiedad'}</h1>

        {id && loading && <p className="empty">Cargando…</p>}
        {id && !loading && (error || !property) && <p className="form__error">No se encontró la propiedad.</p>}
        {(!id || (!loading && property)) && <PropertyForm key={id || 'nueva'} id={id} initial={property} />}
      </div>
    </section>
  )
}
