import { initializeApp } from 'firebase/app'
import { getAuth } from 'firebase/auth'
import { getFirestore } from 'firebase/firestore'
import { firebaseConfig } from './project.js'

// SDK completo de Firebase: solo lo usa el panel de administración (carga aparte, ver App.jsx).
// El sitio público lee con data/propertiesService.js, que no importa este archivo.
const app = initializeApp(firebaseConfig)

export const auth = getAuth(app)
export const db = getFirestore(app)

// Solo para mostrar u ocultar el acceso en pantalla. El control real está en firestore.rules:
// si cambia esta lista, cambiar también las reglas.
export const ADMIN_EMAILS = ['fabricio005mc@gmail.com']
