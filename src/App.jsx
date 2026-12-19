import { useEffect } from 'react'
import { Navigate, Route, Routes, useLocation } from 'react-router-dom'
import Header from './components/Header.jsx'
import Footer from './components/Footer.jsx'
import AdminGate from './admin/AdminGate.jsx'
import AdminPropiedades from './pages/admin/AdminPropiedades.jsx'
import AdminPropiedadForm from './pages/admin/AdminPropiedadForm.jsx'
import { TASAR_PATH } from './data/content.js'
import Home from './pages/Home.jsx'
import Propiedades from './pages/Propiedades.jsx'
import PropiedadDetalle from './pages/PropiedadDetalle.jsx'
import Nosotros from './pages/Nosotros.jsx'
import Contacto from './pages/Contacto.jsx'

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
      </main>
      <Footer />
    </>
  )
}
