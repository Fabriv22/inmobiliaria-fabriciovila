import Icon from '../design-system/Icon.jsx'

// Muestra la imagen si existe; si no, un espacio reservado para que pongas la tuya.
export default function Media({ src, alt, label = 'Foto', icon = 'home', className = '' }) {
  if (src) return <img className={className} src={src} alt={alt} />
  return (
    <div className={`media-placeholder ${className}`} role="img" aria-label={alt}>
      <Icon name={icon} size="xl" />
      <span>{label}</span>
    </div>
  )
}
