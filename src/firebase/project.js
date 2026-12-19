// Datos de conexión de Firebase sin dependencias del SDK, para que el sitio público
// pueda leer propiedades sin cargar Firebase completo. Son valores públicos por diseño:
// identifican el proyecto, no dan acceso. La seguridad la imponen las reglas de firestore.rules.
export const PROJECT_ID = 'inmobiliaria-fabriciovila'
export const API_KEY = 'AIzaSyAgoThc483xuCY0XcsflZ55PVxFFPt8psk'

export const firebaseConfig = {
  apiKey: API_KEY,
  authDomain: 'inmobiliaria-fabriciovila.firebaseapp.com',
  projectId: PROJECT_ID,
  storageBucket: 'inmobiliaria-fabriciovila.firebasestorage.app',
  messagingSenderId: '916632815424',
  appId: '1:916632815424:web:1e30dc5701cd8400991ca5',
}
