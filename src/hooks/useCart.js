import { useContext } from 'react'
import { CartContext } from '../context/CartContext'

/**
 * Hook de acceso al carrito.
 *
 * Permite consumir el contexto global del carrito desde
 * cualquier componente envuelto por CartProvider.
 *
 * @returns {object} API del carrito
 */
export function useCart() {
  const context = useContext(CartContext)

  if (!context) {
    throw new Error('useCart debe utilizarse dentro de CartProvider')
  }

  return context
}