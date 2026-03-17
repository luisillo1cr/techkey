import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

/**
 * Componente utilitario para restaurar el scroll al inicio
 * cada vez que cambia la ruta.
 *
 * Objetivo:
 * - evitar que el usuario llegue a una nueva página en una
 *   posición intermedia heredada de la vista anterior
 * - mantener una experiencia más profesional y consistente
 *
 * @returns {null}
 */
export default function ScrollToTop() {
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: 'smooth',
    })
  }, [pathname])

  return null
}