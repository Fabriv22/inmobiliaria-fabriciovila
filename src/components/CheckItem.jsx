import Icon from '../design-system/Icon.jsx'

// Círculo dorado con tilde, usado en las listas de ventajas.
export default function CheckItem({ children }) {
  return (
    <li>
      <span className="icon-badge icon-badge--gold" aria-hidden="true">
        <Icon name="check" size="sm" />
      </span>
      <span>{children}</span>
    </li>
  )
}
