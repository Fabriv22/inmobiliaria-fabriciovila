import { useEffect, useState } from 'react'
import { Outlet } from 'react-router-dom'
import Eyebrow from '../components/Eyebrow.jsx'
import Icon from '../design-system/Icon.jsx'
import { AuthProvider, useAuth } from './AuthContext.jsx'
import { ADMIN_EMAILS } from '../firebase/config.js'

// Protege todo /admin: pide ingresar con Google y deja pasar solo a las cuentas autorizadas.
// El control real está en firestore.rules; esto solo evita mostrar pantallas que no van a funcionar.
// La sesión (AuthProvider) existe solo dentro de /admin, así el sitio público no carga Firebase Auth.
export default function AdminGate() {
  return (
    <AuthProvider>
      <Gate />
    </AuthProvider>
  )
}

function Gate() {
  const { user, loading, isAdmin, signIn, signOut } = useAuth()
  const [error, setError] = useState('')

  useEffect(() => {
    const meta = document.createElement('meta')
    meta.name = 'robots'
    meta.content = 'noindex'
    document.head.appendChild(meta)
    return () => meta.remove()
  }, [])

  const login = async () => {
    setError('')
    try {
      await signIn()
    } catch (e) {
      if (e.code === 'auth/popup-closed-by-user' || e.code === 'auth/cancelled-popup-request') return
      setError(
        e.code === 'auth/operation-not-allowed'
          ? 'El ingreso con Google todavía no está activado en Firebase.'
          : e.code === 'auth/unauthorized-domain'
            ? 'Este dominio no está autorizado en Firebase Authentication.'
            : 'No se pudo iniciar sesión. Probá de nuevo.',
      )
    }
  }

  if (loading) {
    return (
      <section className="section page-head">
        <div className="container"><p className="empty">Cargando…</p></div>
      </section>
    )
  }

  if (!user || !isAdmin) {
    return (
      <section className="section page-head">
        <div className="container">
          <div className="admin-login">
            <Eyebrow>Administración</Eyebrow>
            <h1 className="h1--md">Acceso privado</h1>
            {user && !isAdmin ? (
              <>
                <p className="lead">
                  La cuenta <strong>{user.email}</strong> no tiene permiso para administrar las propiedades.
                  {!user.emailVerified && ' Su email no está verificado.'}
                </p>
                <button className="btn btn--soft" onClick={signOut}>
                  <Icon name="log-out" size="sm" /> Cerrar sesión
                </button>
              </>
            ) : (
              <>
                <p className="lead">
                  Ingresá con la cuenta de Google autorizada ({ADMIN_EMAILS.join(', ')}) para editar, ocultar,
                  agregar o eliminar propiedades.
                </p>
                <button className="btn btn--dark" onClick={login}>
                  <Icon name="user" size="sm" /> Ingresar con Google
                </button>
              </>
            )}
            {error && <p className="form__error" role="alert">{error}</p>}
          </div>
        </div>
      </section>
    )
  }

  return <Outlet />
}
