import { useEffect, useState } from 'react'
import { AnimatePresence, motion as Motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { useCart } from '../../hooks/useCart'

/**
 * Tarjeta individual de producto.
 *
 * Objetivos:
 * - mostrar información resumida y clara
 * - ofrecer acceso a detalle del producto
 * - permitir agregar al carrito desde el catálogo
 * - mantener alineación visual consistente entre cards
 * - ofrecer retroalimentación visual clara al agregar productos
 *
 * @param {object} props
 * @param {object} props.product - Producto a renderizar
 * @returns {JSX.Element}
 */
export default function ProductCard({ product }) {
  const { addToCart } = useCart()

  const [isAdding, setIsAdding] = useState(false)
  const [showAddedFeedback, setShowAddedFeedback] = useState(false)

  /**
   * Limpia timers visuales si el componente se desmonta.
   */
  useEffect(() => {
    return () => {
      window.clearTimeout(window.__techkeyAddButtonTimer)
      window.clearTimeout(window.__techkeyAddToastTimer)
    }
  }, [])

  /**
   * Formatea precios en dólares para presentación visual.
   *
   * @param {number} value - Valor numérico a formatear
   * @returns {string}
   */
  function formatPrice(value) {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(value)
  }

  /**
   * Maneja la acción visual y funcional de agregar al carrito.
   *
   * Se dispara:
   * - actualización del carrito
   * - animación del botón
   * - feedback flotante de confirmación
   */
  function handleAddToCart() {
    addToCart(product)

    setIsAdding(true)
    setShowAddedFeedback(true)

    window.clearTimeout(window.__techkeyAddButtonTimer)
    window.clearTimeout(window.__techkeyAddToastTimer)

    window.__techkeyAddButtonTimer = window.setTimeout(() => {
      setIsAdding(false)
    }, 950)

    window.__techkeyAddToastTimer = window.setTimeout(() => {
      setShowAddedFeedback(false)
    }, 1500)
  }

  return (
    <Motion.article
      layout
      className="tk-surface group relative flex h-full flex-col overflow-hidden rounded-3xl p-6 transition-all duration-300 hover:-translate-y-1 hover:border-white/15"
    >
      {/* =====================================================
          Feedback flotante de agregado al carrito
          -----------------------------------------------------
          Aparece en la esquina superior de la card al agregar
          un producto y desaparece automáticamente.
         ===================================================== */}
      <AnimatePresence>
        {showAddedFeedback ? (
          <Motion.div
            initial={{ opacity: 0, y: -12, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.92 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            className="pointer-events-none absolute right-4 top-4 z-20 rounded-full border border-[#19c8f0]/25 bg-[#19c8f0]/15 px-3 py-1.5 text-xs font-semibold text-[#19c8f0] shadow-[0_0_18px_rgba(25,200,240,0.18)]"
          >
            Producto agregado
          </Motion.div>
        ) : null}
      </AnimatePresence>

      <div className="mb-5 flex items-start justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#19c8f0]">
            {product.category}
          </p>

          <h3 className="mt-2 text-xl font-semibold text-white">
            {product.name}
          </h3>
        </div>

        {product.tag ? (
          <span className="rounded-full border border-[#ec0f7f]/20 bg-[#ec0f7f]/10 px-3 py-1 text-xs font-semibold text-[#ec0f7f]">
            {product.tag}
          </span>
        ) : null}
      </div>

      <p className="text-sm leading-7 text-slate-400">
        {product.shortDescription}
      </p>

      <div className="mt-6 rounded-2xl border border-white/10 bg-[#0c1533]/60 p-4">
        <p className="text-xs uppercase tracking-[0.2em] text-slate-400">
          Precio
        </p>
        <p className="mt-2 text-3xl font-bold text-white">
          {formatPrice(product.price)}
        </p>
      </div>

      {/* =====================================================
          Área inferior fija
          -----------------------------------------------------
          Este bloque usa mt-auto para empujar los botones
          al fondo y mantener alineación consistente entre
          todas las cards, incluso cuando el texto varía.
         ===================================================== */}
      <div className="mt-auto pt-6">
        <div className="flex flex-wrap gap-3">
          <Link
            to={`/producto/${product.id}`}
            className="rounded-2xl border border-white/15 bg-white/5 px-4 py-2.5 text-sm font-semibold text-white transition-all duration-300 hover:bg-white/10"
          >
            Ver detalle
          </Link>

          <Motion.button
            type="button"
            onClick={handleAddToCart}
            whileTap={{ scale: 0.96 }}
            animate={
              isAdding
                ? {
                    scale: [1, 1.05, 1],
                    boxShadow: [
                      '0 0 0 rgba(25,200,240,0)',
                      '0 0 36px rgba(25,200,240,0.38)',
                      '0 0 0 rgba(25,200,240,0)',
                    ],
                  }
                : {
                    scale: 1,
                    boxShadow: '0 0 0 rgba(25,200,240,0)',
                  }
            }
            transition={{ duration: 0.5, ease: 'easeOut' }}
            className="relative overflow-hidden rounded-2xl bg-[#19c8f0] px-4 py-2.5 text-sm font-semibold text-[#09122e]"
          >
            {/* Onda expansiva visible */}
            <AnimatePresence>
              {isAdding ? (
                <Motion.span
                  initial={{ scale: 0, opacity: 0.45 }}
                  animate={{ scale: 4.25, opacity: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.75, ease: 'easeOut' }}
                  className="absolute inset-0 m-auto h-10 w-10 rounded-full bg-white/45"
                />
              ) : null}
            </AnimatePresence>

            <Motion.span
              key={isAdding ? 'added' : 'default'}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.2 }}
              className="relative z-10 inline-flex items-center gap-2"
            >
              {isAdding ? (
                <>
                  <span className="inline-block h-2.5 w-2.5 rounded-full bg-[#09122e]" />
                  <span>Agregado</span>
                </>
              ) : (
                'Agregar al carrito'
              )}
            </Motion.span>
          </Motion.button>
        </div>
      </div>
    </Motion.article>
  )
}