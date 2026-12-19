import { useState } from 'react'
import Eyebrow from '../components/Eyebrow.jsx'
import Icon from '../design-system/Icon.jsx'
import { contactPage, site } from '../data/content.js'

const mapSrc = `https://www.google.com/maps?q=${encodeURIComponent(
  'Av. Vedia 889, B6500 9 de Julio, Provincia de Buenos Aires, Argentina',
)}&output=embed`

export default function Contacto() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    reason: 'Quiero tasar mi propiedad',
    message: '',
  })
  const update = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  // Sin backend: arma el mensaje y abre WhatsApp.
  const submit = (e) => {
    e.preventDefault()
    const text = `Hola, soy ${form.name}. ${form.reason}. ${form.message}\nEmail: ${form.email}${
      form.phone ? `\nTeléfono: ${form.phone}` : ''
    }`
    window.open(`https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`, '_blank', 'noopener')
  }

  const info = [
    { icon: 'map-pin', label: 'Oficina', value: site.addressFull },
    { icon: 'phone', label: 'Teléfono', value: site.phone },
    { icon: 'mail', label: 'Email', value: site.email },
    { icon: 'clock', label: 'Horarios', value: site.hoursLong },
  ]

  return (
    <section className="section page-head">
      <div className="container">
        <Eyebrow>{contactPage.eyebrow}</Eyebrow>
        <h1 className="h1--md">{contactPage.title}</h1>
        <p className="lead lead--narrow">{contactPage.text}</p>

        <div className="contact">
          <div className="contact__side">
            {info.map((i) => (
              <div key={i.label} className="info">
                <span className="icon-badge icon-badge--soft icon-badge--lg">
                  <Icon name={i.icon} size="md" />
                </span>
                <div>
                  <small>{i.label}</small>
                  <strong>{i.value}</strong>
                </div>
              </div>
            ))}
            <iframe
              className="map"
              title="Ubicación de la oficina"
              src={mapSrc}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>

          <form className="form" onSubmit={submit}>
            <label>
              <span>Nombre y apellido</span>
              <input name="name" placeholder="Fabricio Gómez" value={form.name} onChange={update} required />
            </label>
            <label>
              <span>Email</span>
              <input name="email" type="email" placeholder="nombre@correo.com" value={form.email} onChange={update} required />
            </label>
            <label>
              <span>Teléfono</span>
              <input name="phone" placeholder="11 5555 0100" value={form.phone} onChange={update} />
            </label>
            <label>
              <span>Motivo de consulta</span>
              <select name="reason" value={form.reason} onChange={update}>
                {contactPage.reasons.map((r) => (
                  <option key={r}>{r}</option>
                ))}
              </select>
            </label>
            <label className="form__full">
              <span>Mensaje</span>
              <textarea
                name="message"
                rows="6"
                placeholder="Contanos qué buscás, en qué zona y para cuándo."
                value={form.message}
                onChange={update}
                required
              />
            </label>
            <button className="btn btn--dark form__full" type="submit">Enviar consulta</button>
            <p className="form__note form__full">{contactPage.privacy}</p>
          </form>
        </div>
      </div>
    </section>
  )
}
