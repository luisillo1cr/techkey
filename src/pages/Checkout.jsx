import { useMemo, useState } from 'react'
import { AnimatePresence, motion as Motion } from 'framer-motion'
import { useNavigate, Link } from 'react-router-dom'
import { useCart } from '../hooks/useCart'

/**
 * Página de checkout.
 *
 * Responsabilidades:
 * - mostrar resumen de compra
 * - capturar datos básicos del cliente
 * - validar campos mínimos
 * - generar una orden local
 * - limpiar el carrito al confirmar
 * - mostrar estados visuales de procesamiento y éxito
 */
export default function Checkout() {
  const navigate = useNavigate()
  const { cartItems, subtotal, clearCart } = useCart()

  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    paymentMethod: 'Tarjeta',
    notes: '',
  })

  const [errors, setErrors] = useState({})
  const [checkoutStage, setCheckoutStage] = useState('idle')
  const [isSubmitting, setIsSubmitting] = useState(false)

  /**
   * Calcula un cargo de servicio ficticio para dar más realismo
   * al resumen final de compra.
   */
  const serviceFee = useMemo(() => {
    if (cartItems.length === 0) {
      return 0
    }

    return Number((subtotal * 0.05).toFixed(2))
  }, [cartItems.length, subtotal])

  /**
   * Total final mostrado al usuario.
   */
  const total = useMemo(() => {
    return Number((subtotal + serviceFee).toFixed(2))
  }, [subtotal, serviceFee])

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

  /**
   * Maneja cambios en los campos del formulario.
   *
   * @param {React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>} event
   */
  function handleChange(event) {
    const { name, value } = event.target

    setFormData((current) => ({
      ...current,
      [name]: value,
    }))

    setErrors((current) => ({
      ...current,
      [name]: '',
    }))
  }

  /**
   * Valida el formulario antes de procesar el pedido.
   *
   * @returns {boolean}
   */
  function validateForm() {
    const nextErrors = {}

    if (!formData.fullName.trim()) {
      nextErrors.fullName = 'El nombre completo es obligatorio.'
    }

    if (!formData.email.trim()) {
      nextErrors.email = 'El correo electrónico es obligatorio.'
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      nextErrors.email = 'Ingresa un correo electrónico válido.'
    }

    if (!formData.phone.trim()) {
      nextErrors.phone = 'El número de teléfono es obligatorio.'
    }

    if (cartItems.length === 0) {
      nextErrors.cart = 'Debes agregar productos al carrito antes de continuar.'
    }

    setErrors(nextErrors)

    return Object.keys(nextErrors).length === 0
  }

  /**
   * Procesa la confirmación del pedido.
   *
   * Flujo visual:
   * 1. valida
   * 2. muestra estado de carga
   * 3. muestra éxito
   * 4. guarda orden y limpia carrito
   * 5. redirige a pedido exitoso
   *
   * @param {React.FormEvent<HTMLFormElement>} event
   */
  function handleSubmit(event) {
    event.preventDefault()

    if (!validateForm()) {
      return
    }

    setIsSubmitting(true)
    setCheckoutStage('processing')

    const orderData = {
      id: `TK-${Date.now()}`,
      customer: formData,
      items: cartItems,
      subtotal,
      serviceFee,
      total,
      createdAt: new Date().toISOString(),
    }

    window.setTimeout(() => {
      setCheckoutStage('success')

      try {
        localStorage.setItem('techkey-last-order', JSON.stringify(orderData))
      } catch (error) {
        console.error('No fue posible registrar la orden local:', error)
      }

      window.setTimeout(() => {
        clearCart()
        navigate('/pedido-exitoso')
      }, 1300)
    }, 1500)
  }

  if (cartItems.length === 0) {
    return (
      <section className="tk-section-lg">
        <div className="mx-auto max-w-5xl px-6">
          <div className="tk-surface rounded-3xl p-8">
            <h1 className="text-3xl font-bold text-white">
              No hay productos para procesar
            </h1>

            <p className="mt-4 text-slate-400">
              Agrega productos al carrito antes de continuar con el checkout.
            </p>

            <Link
              to="/catalogo"
              className="mt-6 inline-block rounded-2xl bg-[#19c8f0] px-5 py-3 font-semibold text-[#09122e]"
            >
              Volver al catálogo
            </Link>
          </div>
        </div>
      </section>
    )
  }

  return (
    <>
      {/* =====================================================
          Overlay animado de procesamiento / éxito
          -----------------------------------------------------
          Se activa al confirmar el pedido para reforzar
          visualmente el cierre del flujo de compra.
         ===================================================== */}
      <AnimatePresence>
        {checkoutStage !== 'idle' ? (
          <Motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-[#050816]/80 px-6 backdrop-blur-md"
          >
            <Motion.div
              initial={{ opacity: 0, y: 24, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 16, scale: 0.96 }}
              transition={{ duration: 0.28, ease: 'easeOut' }}
              className="w-full max-w-md rounded-[2rem] border border-white/10 bg-[#0c1533]/95 p-10 text-center shadow-[0_30px_80px_rgba(0,0,0,0.45)]"
            >
              {checkoutStage === 'processing' ? (
                <>
                  <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full border border-[#19c8f0]/20 bg-[#19c8f0]/10">
                    <Motion.div
                      animate={{ rotate: 360 }}
                      transition={{
                        repeat: Number.POSITIVE_INFINITY,
                        duration: 1,
                        ease: 'linear',
                      }}
                      className="h-10 w-10 rounded-full border-4 border-[#19c8f0]/20 border-t-[#19c8f0]"
                    />
                  </div>

                  <h2 className="mt-8 text-3xl font-bold text-white">
                    Procesando pedido
                  </h2>

                  <p className="mt-4 text-slate-400">
                    Estamos validando la información y preparando la confirmación de tu compra.
                  </p>
                </>
              ) : null}

              {checkoutStage === 'success' ? (
                <>
                  <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full border border-[#19c8f0]/20 bg-[#19c8f0]/10">
                    <svg
                      viewBox="0 0 52 52"
                      className="h-10 w-10"
                      aria-hidden="true"
                    >
                      <Motion.circle
                        cx="26"
                        cy="26"
                        r="24"
                        fill="none"
                        stroke="#19c8f0"
                        strokeWidth="3"
                        strokeLinecap="round"
                        initial={{ pathLength: 0 }}
                        animate={{ pathLength: 1 }}
                        transition={{ duration: 0.45, ease: 'easeOut' }}
                      />
                      <Motion.path
                        d="M16 27.5L22.5 34L36.5 19.5"
                        fill="none"
                        stroke="#19c8f0"
                        strokeWidth="3.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        initial={{ pathLength: 0 }}
                        animate={{ pathLength: 1 }}
                        transition={{ duration: 0.45, delay: 0.22, ease: 'easeOut' }}
                      />
                    </svg>
                  </div>

                  <h2 className="mt-8 text-3xl font-bold text-white">
                    Compra realizada con éxito
                  </h2>

                  <p className="mt-4 text-slate-400">
                    Tu pedido fue registrado correctamente. Te estamos redirigiendo al resumen final.
                  </p>
                </>
              ) : null}
            </Motion.div>
          </Motion.div>
        ) : null}
      </AnimatePresence>

      <section className="tk-section-lg">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mb-10 max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-[#19c8f0]">
              Checkout
            </p>

            <h1 className="mt-4 text-4xl font-bold text-white md:text-5xl">
              Completa tu información y confirma tu pedido
            </h1>

            <p className="mt-5 text-lg leading-8 text-slate-400">
              Finaliza tu compra con un flujo claro, ordenado y pensado para una
              experiencia simple.
            </p>
          </div>

          <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
            {/* Formulario */}
            <div className="tk-surface rounded-[2rem] p-8">
              <form onSubmit={handleSubmit} noValidate>
                <div className="grid gap-6 md:grid-cols-2">
                  <div className="md:col-span-2">
                    <label
                      htmlFor="fullName"
                      className="mb-3 block text-sm font-semibold text-slate-300"
                    >
                      Nombre completo
                    </label>

                    <input
                      id="fullName"
                      name="fullName"
                      type="text"
                      value={formData.fullName}
                      onChange={handleChange}
                      placeholder="Ingresa tu nombre completo"
                      className="w-full rounded-2xl border border-white/10 bg-[#0c1533]/70 px-4 py-3 text-white outline-none transition-all duration-300 placeholder:text-slate-500 focus:border-[#19c8f0]/40"
                    />

                    {errors.fullName ? (
                      <p className="mt-2 text-sm text-[#ec0f7f]">{errors.fullName}</p>
                    ) : null}
                  </div>

                  <div>
                    <label
                      htmlFor="email"
                      className="mb-3 block text-sm font-semibold text-slate-300"
                    >
                      Correo electrónico
                    </label>

                    <input
                      id="email"
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="correo@ejemplo.com"
                      className="w-full rounded-2xl border border-white/10 bg-[#0c1533]/70 px-4 py-3 text-white outline-none transition-all duration-300 placeholder:text-slate-500 focus:border-[#19c8f0]/40"
                    />

                    {errors.email ? (
                      <p className="mt-2 text-sm text-[#ec0f7f]">{errors.email}</p>
                    ) : null}
                  </div>

                  <div>
                    <label
                      htmlFor="phone"
                      className="mb-3 block text-sm font-semibold text-slate-300"
                    >
                      Teléfono
                    </label>

                    <input
                      id="phone"
                      name="phone"
                      type="text"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="Número de contacto"
                      className="w-full rounded-2xl border border-white/10 bg-[#0c1533]/70 px-4 py-3 text-white outline-none transition-all duration-300 placeholder:text-slate-500 focus:border-[#19c8f0]/40"
                    />

                    {errors.phone ? (
                      <p className="mt-2 text-sm text-[#ec0f7f]">{errors.phone}</p>
                    ) : null}
                  </div>

                  <div className="md:col-span-2">
                    <label
                      htmlFor="paymentMethod"
                      className="mb-3 block text-sm font-semibold text-slate-300"
                    >
                      Método de pago
                    </label>

                    <select
                      id="paymentMethod"
                      name="paymentMethod"
                      value={formData.paymentMethod}
                      onChange={handleChange}
                      className="w-full rounded-2xl border border-white/10 bg-[#0c1533]/70 px-4 py-3 text-white outline-none transition-all duration-300 focus:border-[#19c8f0]/40"
                    >
                      <option value="Tarjeta">Tarjeta</option>
                      <option value="Transferencia">Transferencia</option>
                      <option value="SINPE Móvil">SINPE Móvil</option>
                      <option value="PayPal">PayPal</option>
                    </select>
                  </div>

                  <div className="md:col-span-2">
                    <label
                      htmlFor="notes"
                      className="mb-3 block text-sm font-semibold text-slate-300"
                    >
                      Notas adicionales
                    </label>

                    <textarea
                      id="notes"
                      name="notes"
                      value={formData.notes}
                      onChange={handleChange}
                      rows="5"
                      placeholder="Escribe aquí cualquier detalle adicional de tu pedido"
                      className="w-full rounded-2xl border border-white/10 bg-[#0c1533]/70 px-4 py-3 text-white outline-none transition-all duration-300 placeholder:text-slate-500 focus:border-[#19c8f0]/40"
                    />
                  </div>
                </div>

                {errors.cart ? (
                  <p className="mt-4 text-sm text-[#ec0f7f]">{errors.cart}</p>
                ) : null}

                <div className="mt-8 flex flex-wrap gap-4">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="rounded-2xl bg-[#19c8f0] px-6 py-3 font-semibold text-[#09122e] transition-all duration-300 hover:shadow-[0_0_26px_rgba(25,200,240,0.24)] disabled:cursor-not-allowed disabled:opacity-70"
                  >
                    {isSubmitting ? 'Procesando...' : 'Confirmar pedido'}
                  </button>

                  <Link
                    to="/carrito"
                    className="rounded-2xl border border-white/15 bg-white/5 px-6 py-3 font-semibold text-white transition-all duration-300 hover:bg-white/10"
                  >
                    Volver al carrito
                  </Link>
                </div>
              </form>
            </div>

            {/* Resumen de pedido */}
            <aside className="lg:sticky lg:top-24 lg:self-start">
              <div className="tk-surface-strong rounded-[2rem] p-8">
                <p className="text-sm font-semibold uppercase tracking-[0.3em] text-[#ec0f7f]">
                  Resumen de compra
                </p>

                <h2 className="mt-4 text-3xl font-bold text-white">
                  Pedido actual
                </h2>

                <div className="mt-8 space-y-4">
                  {cartItems.map((item) => (
                    <div
                      key={item.id}
                      className="rounded-2xl border border-white/10 bg-[#0c1533]/70 p-4"
                    >
                      <div className="flex items-start justify-between gap-4">
                        <div>
                          <p className="text-sm font-semibold text-white">
                            {item.name}
                          </p>
                          <p className="mt-1 text-sm text-slate-400">
                            Cantidad: {item.quantity}
                          </p>
                        </div>

                        <p className="text-sm font-semibold text-white">
                          {formatPrice(item.price * item.quantity)}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-8 rounded-3xl border border-white/10 bg-white/5 p-6">
                  <div className="flex items-center justify-between">
                    <span className="text-slate-400">Subtotal</span>
                    <span className="font-semibold text-white">
                      {formatPrice(subtotal)}
                    </span>
                  </div>

                  <div className="mt-4 flex items-center justify-between">
                    <span className="text-slate-400">Cargo de servicio</span>
                    <span className="font-semibold text-white">
                      {formatPrice(serviceFee)}
                    </span>
                  </div>

                  <div className="mt-4 flex items-center justify-between border-t border-white/10 pt-4">
                    <span className="text-slate-300">Total</span>
                    <span className="text-3xl font-bold text-white">
                      {formatPrice(total)}
                    </span>
                  </div>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </>
  )
}