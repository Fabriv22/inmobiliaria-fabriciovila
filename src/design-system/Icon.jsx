import { icons } from './icons.jsx'

/**
 * Ícono SVG del sistema de diseño.
 * - `size`: 'sm' | 'md' | 'lg' | 'xl' (ver --icon-* en tokens.css) o un número en px.
 * - `label`: si se pasa, el ícono se anuncia a lectores de pantalla; si no, es decorativo.
 * Hereda el color del texto (currentColor).
 */
export default function Icon({ name, size = 'md', label, className = '', ...rest }) {
  const glyph = icons[name]
  if (!glyph) return null

  const style = typeof size === 'number' ? { width: size, height: size } : undefined
  const a11y = label ? { role: 'img', 'aria-label': label } : { 'aria-hidden': true, focusable: 'false' }

  return (
    <svg
      className={`icon icon--${typeof size === 'number' ? 'custom' : size} ${className}`.trim()}
      style={style}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...a11y}
      {...rest}
    >
      {glyph}
    </svg>
  )
}
