import React from 'react'
import ReactDOM from 'react-dom/client'
import { HashRouter } from 'react-router-dom'
import App from './App'
import { CartProvider } from './context/CartContext'
import './index.css'

/**
 * Punto de entrada principal de la aplicación.
 *
 * Se utiliza HashRouter para compatibilidad total con
 * GitHub Pages, evitando errores al refrescar rutas
 * internas en un hosting estático.
 */
ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <HashRouter>
      <CartProvider>
        <App />
      </CartProvider>
    </HashRouter>
  </React.StrictMode>,
)