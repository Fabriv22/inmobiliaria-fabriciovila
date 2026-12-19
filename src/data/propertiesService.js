import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  query,
  serverTimestamp,
  updateDoc,
  where,
  writeBatch,
} from 'firebase/firestore'
import { db } from '../firebase/config.js'
import { seedProperties } from './properties.js'

// Único lugar que lee y escribe propiedades. Los componentes usan los hooks de useProperties.js.
const col = collection(db, 'properties')

const toProperty = (snap) => ({ id: snap.id, ...snap.data() })
const byNewest = (a, b) => (b.createdAt?.seconds ?? 0) - (a.createdAt?.seconds ?? 0)

const NUMBERS = ['price', 'rooms', 'bedrooms', 'baths', 'area']
const TEXTS = ['title', 'operation', 'type', 'location', 'currency', 'description']

// Normaliza lo que viene del formulario: números como números, textos sin espacios sobrantes.
function clean(data) {
  const out = { featured: !!data.featured, visible: data.visible !== false, image: data.image || null }
  TEXTS.forEach((k) => (out[k] = String(data[k] ?? '').trim()))
  NUMBERS.forEach((k) => (out[k] = Number(data[k]) > 0 ? Number(data[k]) : 0))
  return out
}

// Visitantes: solo las propiedades visibles (las reglas de Firestore lo exigen).
export async function listPublic() {
  const snap = await getDocs(query(col, where('visible', '==', true)))
  return snap.docs.map(toProperty).sort(byNewest)
}

// Administrador: todas, incluidas las ocultas.
export async function listAll() {
  const snap = await getDocs(col)
  return snap.docs.map(toProperty).sort(byNewest)
}

// Devuelve null si no existe o si está oculta y quien pregunta no es administrador.
export async function getProperty(id) {
  try {
    const snap = await getDoc(doc(db, 'properties', id))
    return snap.exists() ? toProperty(snap) : null
  } catch (e) {
    if (e.code === 'permission-denied') return null
    throw e
  }
}

export const createProperty = (data) =>
  addDoc(col, { ...clean(data), createdAt: serverTimestamp(), updatedAt: serverTimestamp() })

export const updateProperty = (id, data) =>
  updateDoc(doc(db, 'properties', id), { ...clean(data), updatedAt: serverTimestamp() })

export const setVisible = (id, visible) =>
  updateDoc(doc(db, 'properties', id), { visible, updatedAt: serverTimestamp() })

export const deleteProperty = (id) => deleteDoc(doc(db, 'properties', id))

// Carga inicial con las propiedades de ejemplo.
export async function seedExamples() {
  const batch = writeBatch(db)
  seedProperties.forEach((p, i) => {
    const { id, ...data } = p
    batch.set(doc(col), {
      ...clean({ ...data, visible: true }),
      createdAt: new Date(Date.now() - i * 1000),
      updatedAt: serverTimestamp(),
    })
  })
  await batch.commit()
}
