import { Routes, Route } from 'react-router-dom'
import MainLayout from './components/layout/MainLayout'
import ScrollToTop from './components/layout/ScrollToTop'
import Home from './pages/Home'
import Catalog from './pages/Catalog'
import ProductDetail from './pages/ProductDetail'
import Cart from './pages/Cart'
import Checkout from './pages/Checkout'
import OrderSuccess from './pages/OrderSuccess'
import Services from './pages/Services'
import About from './pages/About'
import BusinessModel from './pages/BusinessModel'
import FAQ from './pages/FAQ'
import NotFound from './pages/NotFound'

/**
 * Configuración principal de rutas de la aplicación.
 *
 * Se integra ScrollToTop para garantizar que cada navegación
 * cargue desde la parte superior de la página.
 *
 * @returns {JSX.Element}
 */
export default function App() {
  return (
    <>
      <ScrollToTop />

      <Routes>
        <Route path="/" element={<MainLayout />}>
          <Route index element={<Home />} />
          <Route path="catalogo" element={<Catalog />} />
          <Route path="producto/:id" element={<ProductDetail />} />
          <Route path="carrito" element={<Cart />} />
          <Route path="checkout" element={<Checkout />} />
          <Route path="pedido-exitoso" element={<OrderSuccess />} />
          <Route path="servicios" element={<Services />} />
          <Route path="nosotros" element={<About />} />
          <Route path="modelo-negocio" element={<BusinessModel />} />
          <Route path="faq" element={<FAQ />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </>
  )
}