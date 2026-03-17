import { Link } from 'react-router-dom'
import { useCart } from '../hooks/useCart'

/**
 * Página del carrito.
 *
 * Permite:
 * - visualizar productos agregados
 * - modificar cantidades
 * - eliminar productos
 * - consultar subtotal
 */
export default function Cart() {
  const {
    cartItems,
    subtotal,
    increaseQuantity,
    decreaseQuantity,
    removeFromCart,
    clearCart,
  } = useCart()

  /**
   * Formatea un precio en dólares.
   *
   * @param {number} value - Valor numérico
   * @returns {string}
   */
  function formatPrice(value) {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(value)
  }

  if (cartItems.length === 0) {
    return (
      <section className="tk-section-lg">
        <div className="mx-auto max-w-5xl px-6">
          <div className="tk-surface rounded-3xl p-8">
            <h1 className="text-3xl font-bold text-white">
              Tu carrito está vacío
            </h1>

            <p className="mt-4 text-slate-400">
              Explora el catálogo y agrega productos o servicios para continuar.
            </p>

            <Link
              to="/catalogo"
              className="mt-6 inline-block rounded-2xl bg-[#19c8f0] px-5 py-3 font-semibold text-[#09122e]"
            >
              Ir al catálogo
            </Link>
          </div>
        </div>
      </section>
    )
  }

  return (
    <section className="tk-section-lg">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid gap-8 lg:grid-cols-[1.15fr_0.85fr]">
          {/* Lista de productos */}
          <div>
            <div className="mb-8">
              <p className="text-sm font-semibold uppercase tracking-[0.3em] text-[#19c8f0]">
                Carrito
              </p>
              <h1 className="mt-4 text-4xl font-bold text-white">
                Revisa tus productos seleccionados
              </h1>
            </div>

            <div className="space-y-4">
              {cartItems.map((item) => (
                <article
                  key={item.id}
                  className="tk-surface rounded-3xl p-6"
                >
                  <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
                    <div className="max-w-2xl">
                      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#19c8f0]">
                        {item.category}
                      </p>

                      <h2 className="mt-2 text-2xl font-semibold text-white">
                        {item.name}
                      </h2>

                      <p className="mt-3 text-sm leading-7 text-slate-400">
                        {item.shortDescription}
                      </p>
                    </div>

                    <div className="lg:text-right">
                      <p className="text-sm text-slate-400">Precio unitario</p>
                      <p className="mt-1 text-2xl font-bold text-white">
                        {formatPrice(item.price)}
                      </p>
                    </div>
                  </div>

                  <div className="mt-6 flex flex-col gap-4 border-t border-white/10 pt-6 md:flex-row md:items-center md:justify-between">
                    <div className="flex items-center gap-3">
                      <button
                        type="button"
                        onClick={() => decreaseQuantity(item.id)}
                        className="h-10 w-10 rounded-xl border border-white/10 bg-white/5 text-lg font-semibold text-white transition-all duration-300 hover:bg-white/10"
                      >
                        -
                      </button>

                      <span className="min-w-10 text-center text-lg font-semibold text-white">
                        {item.quantity}
                      </span>

                      <button
                        type="button"
                        onClick={() => increaseQuantity(item.id)}
                        className="h-10 w-10 rounded-xl border border-white/10 bg-white/5 text-lg font-semibold text-white transition-all duration-300 hover:bg-white/10"
                      >
                        +
                      </button>
                    </div>

                    <div className="flex flex-wrap items-center gap-3">
                      <p className="text-sm text-slate-400">
                        Total del producto:{' '}
                        <span className="font-semibold text-white">
                          {formatPrice(item.price * item.quantity)}
                        </span>
                      </p>

                      <button
                        type="button"
                        onClick={() => removeFromCart(item.id)}
                        className="rounded-2xl border border-[#ec0f7f]/20 bg-[#ec0f7f]/10 px-4 py-2 text-sm font-semibold text-[#ec0f7f] transition-all duration-300 hover:bg-[#ec0f7f]/15"
                      >
                        Eliminar
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>

          {/* Resumen */}
          <aside className="lg:sticky lg:top-24 lg:self-start">
            <div className="tk-surface-strong rounded-[2rem] p-8">
              <p className="text-sm font-semibold uppercase tracking-[0.3em] text-[#ec0f7f]">
                Resumen
              </p>

              <h2 className="mt-4 text-3xl font-bold text-white">
                Total de la compra
              </h2>

              <div className="mt-8 rounded-3xl border border-white/10 bg-[#0c1533]/70 p-6">
                <div className="flex items-center justify-between">
                  <span className="text-slate-400">Subtotal</span>
                  <span className="text-xl font-semibold text-white">
                    {formatPrice(subtotal)}
                  </span>
                </div>

                <div className="mt-4 flex items-center justify-between border-t border-white/10 pt-4">
                  <span className="text-slate-400">Total</span>
                  <span className="text-3xl font-bold text-white">
                    {formatPrice(subtotal)}
                  </span>
                </div>
              </div>

              <div className="mt-6 grid gap-3">
                <Link
                  to="/checkout"
                  className="rounded-2xl bg-[#19c8f0] px-5 py-3 text-center font-semibold text-[#09122e] transition-all duration-300 hover:shadow-[0_0_26px_rgba(25,200,240,0.24)]"
                >
                  Continuar al checkout
                </Link>

                <button
                  type="button"
                  onClick={clearCart}
                  className="rounded-2xl border border-white/10 bg-white/5 px-5 py-3 font-semibold text-white transition-all duration-300 hover:bg-white/10"
                >
                  Vaciar carrito
                </button>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  )
}