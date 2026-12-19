import { API_KEY, PROJECT_ID } from '../firebase/project.js'

// Lectura pública de propiedades por la API REST de Firestore (sin el SDK, que pesa ~600 kB).
// Las reglas siguen aplicando: sin sesión solo se leen las propiedades con visible == true.
// La escritura y la administración están en admin/adminPropertiesService.js.
const BASE = `https://firestore.googleapis.com/v1/projects/${PROJECT_ID}/databases/(default)/documents`

function decode(value) {
  if ('stringValue' in value) return value.stringValue
  if ('integerValue' in value) return Number(value.integerValue)
  if ('doubleValue' in value) return value.doubleValue
  if ('booleanValue' in value) return value.booleanValue
  if ('timestampValue' in value) return value.timestampValue
  return null
}

function toProperty(document) {
  const property = { id: document.name.split('/').pop() }
  for (const [key, value] of Object.entries(document.fields ?? {})) property[key] = decode(value)
  return property
}

// Los timestamps llegan en ISO, que ordena bien como texto.
const byNewest = (a, b) => String(b.createdAt ?? '').localeCompare(String(a.createdAt ?? ''))

// Visitantes: solo las propiedades visibles (las reglas de Firestore lo exigen).
export async function listPublic() {
  const res = await fetch(`${BASE}:runQuery?key=${API_KEY}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      structuredQuery: {
        from: [{ collectionId: 'properties' }],
        where: {
          fieldFilter: { field: { fieldPath: 'visible' }, op: 'EQUAL', value: { booleanValue: true } },
        },
      },
    }),
  })
  if (!res.ok) throw new Error(`Firestore respondió ${res.status}`)
  const rows = await res.json()
  return rows.filter((r) => r.document).map((r) => toProperty(r.document)).sort(byNewest)
}

// Devuelve null si no existe o si está oculta.
export async function getProperty(id) {
  const res = await fetch(`${BASE}/properties/${encodeURIComponent(id)}?key=${API_KEY}`)
  if (res.status === 404 || res.status === 403) return null
  if (!res.ok) throw new Error(`Firestore respondió ${res.status}`)
  return toProperty(await res.json())
}
