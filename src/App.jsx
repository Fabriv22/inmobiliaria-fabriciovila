import { Suspense, lazy, useEffect } from 'react'
import { Navigate, Route, Routes, useLocation } from 'react-router-dom'
import Header from './components/Header.jsx'
import Footer from './components/Footer.jsx'
import { TASAR_PATH } from './data/content.js'
import Home from './pages/Home.jsx'
import Propiedades from './pages/Propiedades.jsx'
import PropiedadDetalle from './pages/PropiedadDetalle.jsx'
import Nosotros from './pages/Nosotros.jsx'
import Contacto from './pages/Contacto.jsx'

// El panel de administración (y con él el SDK de Firebase) se descarga recién al entrar a /admin.
const AdminGate = lazy(() => import('./admin/AdminGate.jsx'))
const AdminPropiedades = lazy(() => import('./pages/admin/AdminPropiedades.jsx'))
const AdminPropiedadForm = lazy(() => import('./pages/admin/AdminPropiedadForm.jsx'))

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])
  return null
}

export default function App() {
  return (
    <>
      <ScrollToTop />
      <Header />
      <main>
        <Suspense fallback={<p className="empty">Cargando…</p>}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/propiedades" element={<Propiedades />} />
            <Route path="/propiedades/:id" element={<PropiedadDetalle />} />
            <Route path="/nosotros" element={<Nosotros />} />
            <Route path={TASAR_PATH} element={<Contacto />} />
            <Route path="/contacto" element={<Navigate to={TASAR_PATH} replace />} />
            <Route path="/admin" element={<AdminGate />}>
              <Route index element={<AdminPropiedades />} />
              <Route path="nueva" element={<AdminPropiedadForm />} />
              <Route path="editar/:id" element={<AdminPropiedadForm />} />
            </Route>
            <Route path="*" element={<Home />} />
          </Routes>
        </Suspense>
      </main>
      <Footer />
    </>
  )
}
