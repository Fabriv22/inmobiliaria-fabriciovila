// Tipos de propiedad y formato de precio. Las propiedades viven en Firestore
// (lectura pública en propertiesService.js; administración en admin/adminPropertiesService.js).

export const propertyTypes = [
  'Casa quinta',
  'Casa',
  'Departamento',
  'Local',
  'Fondo de comercio',
  'Lote/Terreno',
]

// Ícono por tipo de propiedad (se usa en el espacio de foto y en el detalle).
const TYPE_ICONS = {
  'Casa quinta': 'home',
  Casa: 'home',
  Departamento: 'building',
  Local: 'store',
  'Fondo de comercio': 'tag',
  'Lote/Terreno': 'land',
}
export const typeIcon = (type) => TYPE_ICONS[type] || 'home'

// price: 0 muestra "Consultar".
export function formatPrice(p) {
  if (!p.price) return 'Consultar'
  const n = p.price.toLocaleString('es-AR')
  return p.currency === 'USD' ? `US$ ${n}` : `$${n}`
}
