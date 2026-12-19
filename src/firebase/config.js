import { initializeApp } from 'firebase/app'
import { getAuth } from 'firebase/auth'
import { getFirestore } from 'firebase/firestore'

// Esta configuración es pública por diseño (identifica el proyecto, no da acceso).
// La seguridad la imponen las reglas de firestore.rules.
const firebaseConfig = {
  apiKey: 'AIzaSyAgoThc483xuCY0XcsflZ55PVxFFPt8psk',
  authDomain: 'inmobiliaria-fabriciovila.firebaseapp.com',
  projectId: 'inmobiliaria-fabriciovila',
  storageBucket: 'inmobiliaria-fabriciovila.firebasestorage.app',
  messagingSenderId: '916632815424',
  appId: '1:916632815424:web:1e30dc5701cd8400991ca5',
}

const app = initializeApp(firebaseConfig)

export const auth = getAuth(app)
export const db = getFirestore(app)

// Solo para mostrar u ocultar el acceso en pantalla. El control real está en firestore.rules:
// si cambia esta lista, cambiar también las reglas.
export const ADMIN_EMAILS = ['fabricio005mc@gmail.com']
