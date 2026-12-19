import Eyebrow from '../components/Eyebrow.jsx'
import CheckItem from '../components/CheckItem.jsx'
import Icon from '../design-system/Icon.jsx'
import Media from '../components/Media.jsx'
import { aboutPage, site } from '../data/content.js'

export default function Nosotros() {
  const { mission, vision, owner } = aboutPage

  return (
    <>
      <section className="section page-head">
        <div className="container container--narrow">
          <Eyebrow>{aboutPage.eyebrow}</Eyebrow>
          <h1 className="h1--md">{aboutPage.title}</h1>
          <h3 className="h3--serif">{mission.title}</h3>
          <p className="lead">{mission.text}</p>
          <h3 className="h3--serif">{vision.title}</h3>
          <p className="lead">{vision.text}</p>
        </div>
      </section>

      <section className="section section--tint">
        <div className="container split split--owner">
          <Media src={owner.image} alt={site.name} label="Foto" className="split__img split__img--portrait" />
          <div>
            <p className="role">{owner.role}</p>
            {owner.paragraphs.map((t) => (
              <p key={t} className="lead">{t}</p>
            ))}
            <ul className="checks">
              {owner.bullets.map((b) => (
                <CheckItem key={b}>{b}</CheckItem>
              ))}
            </ul>
            <div className="actions">
              <a
                className="btn btn--dark"
                href={`https://wa.me/${site.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                Hablar con Fabricio
              </a>
              <a className="btn btn--soft" href={`tel:${site.phoneRaw}`}><Icon name="phone" size="sm" /> {site.phone}</a>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
