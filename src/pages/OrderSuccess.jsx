import { Link } from 'react-router-dom'

/**
 * Página final de confirmación del pedido.
 *
 * Lee la última orden guardada en localStorage para mostrar
 * un resumen breve y darle continuidad al flujo de compra.
 */
export default function OrderSuccess() {
  const savedOrder = localStorage.getItem('techkey-last-order')
  const order = savedOrder ? JSON.parse(savedOrder) : null

  /**
   * Formatea valores monetarios en dólares.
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

  return (
    <section className="tk-section-lg">
      <div className="mx-auto max-w-5xl px-6">
        <div className="tk-surface-strong rounded-[2rem] p-10">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-[#19c8f0]">
            Pedido confirmado
          </p>

          <h1 className="mt-4 text-4xl font-bold text-white md:text-5xl">
            Tu compra fue registrada correctamente
          </h1>

          <p className="mt-5 max-w-3xl text-lg leading-8 text-slate-400">
            Gracias por confiar en TechKey. Tu pedido fue procesado y quedó
            registrado correctamente dentro del sistema.
          </p>

          {order ? (
            <div className="mt-10 grid gap-6 lg:grid-cols-[1fr_0.9fr]">
              <div className="rounded-3xl border border-white/10 bg-[#0c1533]/70 p-6">
                <h2 className="text-2xl font-semibold text-white">
                  Resumen del pedido
                </h2>

                <div className="mt-6 space-y-4">
                  <div>
                    <p className="text-sm text-slate-400">Número de pedido</p>
                    <p className="mt-1 font-semibold text-white">{order.id}</p>
                  </div>

                  <div>
                    <p className="text-sm text-slate-400">Cliente</p>
                    <p className="mt-1 font-semibold text-white">
                      {order.customer.fullName}
                    </p>
                  </div>

                  <div>
                    <p className="text-sm text-slate-400">Correo</p>
                    <p className="mt-1 font-semibold text-white">
                      {order.customer.email}
                    </p>
                  </div>

                  <div>
                    <p className="text-sm text-slate-400">Método de pago</p>
                    <p className="mt-1 font-semibold text-white">
                      {order.customer.paymentMethod}
                    </p>
                  </div>
                </div>
              </div>

              <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
                <h2 className="text-2xl font-semibold text-white">
                  Total procesado
                </h2>

                <div className="mt-6 space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-slate-400">Subtotal</span>
                    <span className="font-semibold text-white">
                      {formatPrice(order.subtotal)}
                    </span>
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="text-slate-400">Cargo de servicio</span>
                    <span className="font-semibold text-white">
                      {formatPrice(order.serviceFee)}
                    </span>
                  </div>

                  <div className="flex items-center justify-between border-t border-white/10 pt-4">
                    <span className="text-slate-300">Total</span>
                    <span className="text-3xl font-bold text-white">
                      {formatPrice(order.total)}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div className="mt-10 rounded-3xl border border-white/10 bg-[#0c1533]/70 p-6">
              <p className="text-slate-300">
                No se encontró información reciente del pedido.
              </p>
            </div>
          )}

          <div className="mt-10 flex flex-wrap gap-4">
            <Link
              to="/catalogo"
              className="rounded-2xl bg-[#19c8f0] px-6 py-3 font-semibold text-[#09122e] transition-all duration-300 hover:shadow-[0_0_26px_rgba(25,200,240,0.24)]"
            >
              Seguir explorando
            </Link>

            <Link
              to="/"
              className="rounded-2xl border border-white/15 bg-white/5 px-6 py-3 font-semibold text-white transition-all duration-300 hover:bg-white/10"
            >
              Volver al inicio
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}