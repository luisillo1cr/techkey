import { Link, useParams } from 'react-router-dom'
import { motion as Motion } from 'framer-motion'
import { products } from '../data/products'
import { useCart } from '../hooks/useCart'
import ProductVisualMockup from '../components/shop/ProductVisualMockup'

/* =========================================================
   Animaciones base
   ---------------------------------------------------------
   Se utilizan para revelar bloques del detalle del producto
   conforme entran al viewport.
   ========================================================= */
const fadeInUp = {
  hidden: { opacity: 0, y: 28 },
  show: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.55,
      delay,
      ease: 'easeOut',
    },
  }),
}

/**
 * Página de detalle de producto.
 *
 * Mejoras implementadas:
 * - evita espacio vacío visual en la columna izquierda
 * - panel izquierdo sticky en desktop
 * - mockup visual por producto
 * - bloques con animación de entrada al hacer scroll
 * - ficha más consistente y profesional
 *
 * @returns {JSX.Element}
 */
export default function ProductDetail() {
  const { id } = useParams()
  const { addToCart } = useCart()

  const product = products.find((item) => item.id === id)

  /**
   * Formatea precios en dólares.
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

  if (!product) {
    return (
      <section className="tk-section-lg">
        <div className="mx-auto max-w-5xl px-6">
          <div className="tk-surface rounded-3xl p-8">
            <h1 className="text-3xl font-bold text-white">
              Producto no encontrado
            </h1>

            <p className="mt-4 text-slate-400">
              El producto solicitado no existe o ya no está disponible.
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
    <section className="tk-section-lg">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid items-start gap-10 lg:grid-cols-[0.95fr_1.05fr]">
          {/* Columna izquierda sticky */}
          <aside className="lg:sticky lg:top-24 lg:self-start">
            <Motion.div
              initial={{ opacity: 0, y: 26 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: 'easeOut' }}
              className="tk-surface-strong rounded-[2rem] p-8"
            >
              <div className="mb-4 flex items-center justify-between gap-4">
                <span className="rounded-full border border-[#19c8f0]/20 bg-[#19c8f0]/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-[#19c8f0]">
                  {product.category}
                </span>

                {product.tag ? (
                  <span className="rounded-full border border-[#ec0f7f]/20 bg-[#ec0f7f]/10 px-3 py-1 text-xs font-semibold text-[#ec0f7f]">
                    {product.tag}
                  </span>
                ) : null}
              </div>

              <div className="rounded-[1.75rem] border border-white/10 bg-[#0c1533]/70 p-8">
                <p className="text-sm font-semibold uppercase tracking-[0.25em] text-slate-400">
                  TechKey
                </p>

                <h1 className="mt-4 text-4xl font-bold text-white md:text-5xl">
                  {product.name}
                </h1>

                <p className="mt-6 text-lg leading-8 text-slate-300">
                  {product.shortDescription}
                </p>

                <div className="mt-8 rounded-2xl border border-white/10 bg-white/5 p-5">
                  <p className="text-xs uppercase tracking-[0.2em] text-slate-400">
                    Precio
                  </p>
                  <p className="mt-2 text-4xl font-bold text-white">
                    {formatPrice(product.price)}
                  </p>
                </div>

                <div className="mt-6 grid gap-4 sm:grid-cols-2">
                  <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                    <p className="text-xs uppercase tracking-[0.2em] text-slate-400">
                      Tipo de licencia
                    </p>
                    <p className="mt-2 font-semibold text-white">
                      {product.licenseType}
                    </p>
                  </div>

                  <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                    <p className="text-xs uppercase tracking-[0.2em] text-slate-400">
                      Entrega
                    </p>
                    <p className="mt-2 font-semibold text-white">
                      {product.delivery}
                    </p>
                  </div>
                </div>
              </div>

              <ProductVisualMockup product={product} />
            </Motion.div>
          </aside>

          {/* Columna derecha */}
          <div>
            <Motion.div
              custom={0}
              variants={fadeInUp}
              initial="hidden"
              animate="show"
            >
              <p className="text-sm font-semibold uppercase tracking-[0.3em] text-[#19c8f0]">
                Descripción del producto
              </p>

              <h2 className="mt-4 text-3xl font-bold text-white md:text-4xl">
                Una solución pensada para una experiencia clara y funcional
              </h2>

              <p className="mt-6 text-lg leading-8 text-slate-400">
                {product.description}
              </p>
            </Motion.div>

            <Motion.div
              custom={0.05}
              variants={fadeInUp}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.18 }}
              className="mt-8 grid gap-4 md:grid-cols-2"
            >
              <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                <p className="text-xs uppercase tracking-[0.2em] text-slate-400">
                  SKU
                </p>
                <p className="mt-2 font-semibold text-white">{product.sku}</p>
              </div>

              <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                <p className="text-xs uppercase tracking-[0.2em] text-slate-400">
                  Disponibilidad
                </p>
                <p className="mt-2 font-semibold text-white">
                  {product.availability}
                </p>
              </div>

              <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                <p className="text-xs uppercase tracking-[0.2em] text-slate-400">
                  Compatibilidad
                </p>
                <p className="mt-2 font-semibold text-white">
                  {product.compatibility}
                </p>
              </div>

              <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                <p className="text-xs uppercase tracking-[0.2em] text-slate-400">
                  Entrega estimada
                </p>
                <p className="mt-2 font-semibold text-white">
                  {product.estimatedDelivery}
                </p>
              </div>

              <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                <p className="text-xs uppercase tracking-[0.2em] text-slate-400">
                  Nivel de soporte
                </p>
                <p className="mt-2 font-semibold text-white">
                  {product.supportLevel}
                </p>
              </div>

              <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                <p className="text-xs uppercase tracking-[0.2em] text-slate-400">
                  Ideal para
                </p>
                <p className="mt-2 font-semibold text-white">
                  {product.idealFor}
                </p>
              </div>
            </Motion.div>

            <Motion.div
              custom={0.08}
              variants={fadeInUp}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.18 }}
              className="mt-8"
            >
              <h3 className="text-xl font-semibold text-white">
                Beneficios principales
              </h3>

              <ul className="mt-5 space-y-3">
                {product.features.map((feature, index) => (
                  <Motion.li
                    key={feature}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.35, delay: index * 0.05 }}
                    className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-slate-300"
                  >
                    {feature}
                  </Motion.li>
                ))}
              </ul>
            </Motion.div>

            <Motion.div
              custom={0.1}
              variants={fadeInUp}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.18 }}
              className="mt-8"
            >
              <h3 className="text-xl font-semibold text-white">
                ¿Qué incluye?
              </h3>

              <ul className="mt-5 space-y-3">
                {product.includes.map((item, index) => (
                  <Motion.li
                    key={item}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.35, delay: index * 0.05 }}
                    className="rounded-2xl border border-white/10 bg-[#0c1533]/70 px-4 py-3 text-slate-300"
                  >
                    {item}
                  </Motion.li>
                ))}
              </ul>
            </Motion.div>

            <Motion.div
              custom={0.12}
              variants={fadeInUp}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.18 }}
              className="mt-8 rounded-3xl border border-[#ec0f7f]/20 bg-[#ec0f7f]/10 p-6"
            >
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#ec0f7f]">
                Qué debes saber
              </p>

              <ul className="mt-4 space-y-3">
                {product.considerations.map((item, index) => (
                  <Motion.li
                    key={item}
                    initial={{ opacity: 0, y: 14 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.35, delay: index * 0.05 }}
                    className="text-slate-200"
                  >
                    {item}
                  </Motion.li>
                ))}
              </ul>
            </Motion.div>

            <Motion.div
              custom={0.14}
              variants={fadeInUp}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.18 }}
              className="mt-8 rounded-3xl border border-white/10 bg-white/5 p-6"
            >
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#19c8f0]">
                Soporte
              </p>

              <p className="mt-3 text-slate-300">
                {product.supportIncluded
                  ? 'Este producto puede complementarse con acompañamiento y asistencia técnica para facilitar la experiencia del usuario.'
                  : 'Este producto está orientado a una compra directa y puede combinarse con servicios adicionales si el usuario lo necesita.'}
              </p>
            </Motion.div>

            <Motion.div
              custom={0.16}
              variants={fadeInUp}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.18 }}
              className="mt-10 flex flex-wrap gap-4"
            >
              <button
                type="button"
                onClick={() => addToCart(product)}
                className="rounded-2xl bg-[#19c8f0] px-6 py-3 font-semibold text-[#09122e] transition-all duration-300 hover:shadow-[0_0_26px_rgba(25,200,240,0.24)]"
              >
                Agregar al carrito
              </button>

              <Link
                to="/catalogo"
                className="rounded-2xl border border-white/15 bg-white/5 px-6 py-3 font-semibold text-white transition-all duration-300 hover:bg-white/10"
              >
                Volver al catálogo
              </Link>
            </Motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}