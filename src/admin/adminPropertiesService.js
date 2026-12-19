import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  serverTimestamp,
  updateDoc,
  writeBatch,
} from 'firebase/firestore'
import { db } from '../firebase/config.js'
import { seedProperties } from './seedProperties.js'

// Administración de propiedades con el SDK de Firebase (requiere sesión de administrador).
// Solo se importa desde el panel /admin, que se descarga aparte del sitio público.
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

// Todas, incluidas las ocultas.
export async function listAll() {
  const snap = await getDocs(col)
  return snap.docs.map(toProperty).sort(byNewest)
}

export async function getProperty(id) {
  const snap = await getDoc(doc(db, 'properties', id))
  return snap.exists() ? toProperty(snap) : null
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
