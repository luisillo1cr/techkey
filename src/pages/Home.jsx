import { Link } from 'react-router-dom'
import { motion as Motion } from 'framer-motion'
import { products } from '../data/products'
import ProductCard from '../components/shop/ProductCard'

/* =========================================================
   Datos base de la página
   ========================================================= */

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.65,
      delay,
      ease: 'easeOut',
    },
  }),
}

const highlightedCategories = [
  {
    name: 'Windows',
    description: 'Licencias para sistemas operativos y activaciones accesibles.',
  },
  {
    name: 'Office',
    description: 'Herramientas de productividad para estudio, trabajo y negocio.',
  },
  {
    name: 'Antivirus',
    description: 'Opciones enfocadas en seguridad y protección del equipo.',
  },
  {
    name: 'Utilidades',
    description: 'Software complementario para organización, respaldo y documentos.',
  },
  {
    name: 'Servicios',
    description: 'Soporte técnico, activación guiada e instalación remota.',
  },
]

const featuredServices = [
  {
    title: 'Activación guiada',
    description:
      'Acompañamiento remoto durante el proceso de activación para usuarios que requieren apoyo paso a paso.',
  },
  {
    title: 'Instalación básica',
    description:
      'Servicio orientado a dejar productos y herramientas listas para comenzar a trabajar sin complicaciones.',
  },
  {
    title: 'Soporte técnico remoto',
    description:
      'Asistencia puntual para configuración, incidencias comunes y orientación técnica básica.',
  },
]

const purchaseSteps = [
  {
    number: '01',
    title: 'Explora el catálogo',
    description:
      'Revisa categorías, compara productos y encuentra la opción que mejor se adapta a tu necesidad.',
  },
  {
    number: '02',
    title: 'Agrega al carrito',
    description:
      'Selecciona licencias o servicios y construye tu pedido con una experiencia clara y ordenada.',
  },
  {
    number: '03',
    title: 'Confirma tu compra',
    description:
      'Completa el checkout con tus datos y revisa el resumen final antes de procesar el pedido.',
  },
  {
    number: '04',
    title: 'Recibe seguimiento',
    description:
      'Accede a una experiencia orientada a soporte, activación guiada y continuidad del servicio.',
  },
]

const keyBenefits = [
  {
    title: 'Opciones más accesibles',
    description:
      'El catálogo combina licencias y alternativas económicas para distintos perfiles de usuario.',
  },
  {
    title: 'Experiencia simple',
    description:
      'La navegación, el carrito y el checkout están diseñados para ser claros y rápidos.',
  },
  {
    title: 'Apoyo técnico',
    description:
      'TechKey integra servicios que complementan la compra y mejoran la experiencia del usuario final.',
  },
  {
    title: 'Enfoque moderno',
    description:
      'La plataforma prioriza una presentación visual profesional y una experiencia consistente en todo el flujo.',
  },
]

const featuredProducts = products.filter((product) =>
  [
    'windows-11-pro-oem',
    'office-2021-pro-oem',
    'secureplus-1-year',
    'guided-activation',
    'windows-11-pro-retail',
    'microsoft-365-personal',
  ].includes(product.id),
)

/**
 * Home principal de TechKey.
 *
 * @returns {JSX.Element}
 */
export default function Home() {
  return (
    <div>
      <section className="relative overflow-hidden">
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute left-[8%] top-20 h-56 w-56 rounded-full bg-[#ec0f7f]/15 blur-3xl" />
          <div className="absolute right-[10%] top-24 h-72 w-72 rounded-full bg-[#19c8f0]/15 blur-3xl" />
          <div className="absolute bottom-0 left-1/2 h-52 w-52 -translate-x-1/2 rounded-full bg-[#6d5dfc]/10 blur-3xl" />
        </div>

        <div className="relative mx-auto flex min-h-[88vh] max-w-7xl items-center px-6 py-20">
          <div className="grid w-full gap-14 lg:grid-cols-[1.12fr_0.88fr] lg:items-center">
            <div className="max-w-3xl">
              <Motion.p
                custom={0}
                variants={fadeUp}
                initial="hidden"
                animate="show"
                className="mb-4 text-sm font-semibold uppercase tracking-[0.35em] text-[#19c8f0]"
              >
                Soluciones digitales para productividad y soporte
              </Motion.p>

              <Motion.h1
                custom={0.1}
                variants={fadeUp}
                initial="hidden"
                animate="show"
                className="text-5xl font-bold leading-tight text-white md:text-7xl"
              >
                Licencias digitales y
                <span className="block tk-text-gradient">
                  soporte técnico
                </span>
                en un solo lugar
              </Motion.h1>

              <Motion.p
                custom={0.2}
                variants={fadeUp}
                initial="hidden"
                animate="show"
                className="mt-6 max-w-2xl text-lg leading-8 text-slate-300"
              >
                Explora licencias para Windows, Office, antivirus, utilidades y
                servicios técnicos en una experiencia de compra moderna, clara y
                orientada a usuarios, estudiantes y pequeños negocios.
              </Motion.p>

              <Motion.div
                custom={0.3}
                variants={fadeUp}
                initial="hidden"
                animate="show"
                className="mt-10 flex flex-wrap gap-4"
              >
                <Link
                  to="/catalogo"
                  className="rounded-2xl bg-[#19c8f0] px-6 py-3 font-semibold text-[#09122e] transition-all duration-300 hover:scale-[1.02] hover:shadow-[0_0_30px_rgba(25,200,240,0.30)]"
                >
                  Ver catálogo
                </Link>

                <Link
                  to="/servicios"
                  className="rounded-2xl border border-white/15 bg-white/5 px-6 py-3 font-semibold text-white transition-all duration-300 hover:border-[#ec0f7f]/30 hover:bg-white/10 hover:shadow-[0_0_24px_rgba(236,15,127,0.16)]"
                >
                  Explorar servicios
                </Link>
              </Motion.div>

              <Motion.div
                custom={0.4}
                variants={fadeUp}
                initial="hidden"
                animate="show"
                className="mt-10 flex flex-wrap gap-6"
              >
                <div>
                  <p className="text-3xl font-bold text-white">5+</p>
                  <p className="mt-1 text-sm text-slate-400">
                    categorías principales
                  </p>
                </div>

                <div>
                  <p className="text-3xl font-bold text-white">10+</p>
                  <p className="mt-1 text-sm text-slate-400">
                    productos y servicios
                  </p>
                </div>

                <div>
                  <p className="text-3xl font-bold text-white">100%</p>
                  <p className="mt-1 text-sm text-slate-400">
                    experiencia digital
                  </p>
                </div>
              </Motion.div>
            </div>

            <Motion.div
              custom={0.35}
              variants={fadeUp}
              initial="hidden"
              animate="show"
              className="hidden lg:block"
            >
              <div className="tk-surface-strong relative overflow-hidden rounded-[2rem] p-8">
                <div className="absolute inset-x-0 top-0 h-px tk-gradient-bar" />

                <div className="mb-6 flex items-center justify-between">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#19c8f0]">
                      Vista general
                    </p>
                    <h2 className="mt-2 text-2xl font-semibold text-white">
                      Plataforma TechKey
                    </h2>
                  </div>

                  <div className="rounded-full border border-[#19c8f0]/20 bg-[#19c8f0]/10 px-3 py-1 text-xs font-semibold text-[#19c8f0]">
                    Digital
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="rounded-2xl border border-white/10 bg-[#0c1533]/70 p-5">
                    <p className="text-xs uppercase tracking-[0.2em] text-slate-400">
                      Producto destacado
                    </p>
                    <h3 className="mt-2 text-lg font-semibold text-white">
                      Windows 11 Pro OEM Key
                    </h3>
                    <p className="mt-2 text-sm leading-6 text-slate-400">
                      Opción orientada a usuarios que buscan una alternativa más
                      accesible dentro de un flujo de compra claro y moderno.
                    </p>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                      <p className="text-xs uppercase tracking-[0.2em] text-slate-400">
                        Catálogo
                      </p>
                      <p className="mt-2 text-2xl font-bold text-white">
                        Licencias y servicios
                      </p>
                      <p className="mt-2 text-sm text-slate-400">
                        Productos digitales y soporte técnico en una sola plataforma.
                      </p>
                    </div>

                    <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                      <p className="text-xs uppercase tracking-[0.2em] text-slate-400">
                        Experiencia
                      </p>
                      <p className="mt-2 text-2xl font-bold text-white">
                        Compra guiada
                      </p>
                      <p className="mt-2 text-sm text-slate-400">
                        Navegación simple, carrito funcional y cierre de compra ordenado.
                      </p>
                    </div>
                  </div>

                  <div className="rounded-2xl border border-[#ec0f7f]/20 bg-[#ec0f7f]/10 p-4">
                    <p className="text-xs uppercase tracking-[0.2em] text-[#ec0f7f]">
                      Valor agregado
                    </p>
                    <p className="mt-2 text-sm leading-6 text-slate-200">
                      TechKey combina venta de licencias con activación guiada,
                      instalación básica y soporte remoto orientado a usuarios
                      con distintos niveles de experiencia técnica.
                    </p>
                  </div>
                </div>
              </div>
            </Motion.div>
          </div>
        </div>
      </section>

      <section className="tk-section">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mb-10 max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-[#ec0f7f]">
              Categorías destacadas
            </p>

            <h2 className="mt-4 text-3xl font-bold text-white md:text-4xl">
              Todo lo necesario para productividad, seguridad y soporte en un
              solo lugar
            </h2>

            <p className="mt-4 text-lg leading-8 text-slate-400">
              El catálogo de TechKey está organizado para facilitar la búsqueda
              de licencias, herramientas y servicios complementarios.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-5">
            {highlightedCategories.map((category, index) => (
              <Motion.article
                key={category.name}
                custom={index * 0.08}
                variants={fadeUp}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, amount: 0.2 }}
                className="tk-surface rounded-3xl p-6 transition-transform duration-300 hover:-translate-y-1"
              >
                <div className="mb-4 h-1.5 w-14 rounded-full tk-gradient-bar" />

                <h3 className="text-xl font-semibold text-white">
                  {category.name}
                </h3>

                <p className="mt-4 text-sm leading-7 text-slate-400">
                  {category.description}
                </p>
              </Motion.article>
            ))}
          </div>
        </div>
      </section>

      <section className="tk-section">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mb-10 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-3xl">
              <p className="text-sm font-semibold uppercase tracking-[0.3em] text-[#19c8f0]">
                Productos destacados
              </p>

              <h2 className="mt-4 text-3xl font-bold text-white md:text-4xl">
                Selección principal del catálogo TechKey
              </h2>

              <p className="mt-4 text-lg leading-8 text-slate-400">
                Una combinación de licencias, herramientas y servicios pensada
                para reflejar el enfoque principal de la plataforma.
              </p>
            </div>

            <div>
              <Link
                to="/catalogo"
                className="inline-flex rounded-2xl border border-white/15 bg-white/5 px-5 py-3 font-semibold text-white transition-all duration-300 hover:bg-white/10"
              >
                Ver todo el catálogo
              </Link>
            </div>
          </div>

          <div className="grid items-stretch gap-6 md:grid-cols-2 xl:grid-cols-3">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      <section className="tk-section">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.3em] text-[#ec0f7f]">
                Servicios
              </p>

              <h2 className="mt-4 text-3xl font-bold text-white md:text-4xl">
                Soporte y acompañamiento para una experiencia más completa
              </h2>

              <p className="mt-5 text-lg leading-8 text-slate-400">
                TechKey no se limita a vender licencias. También ofrece servicios
                orientados a instalación, activación y asistencia técnica remota
                para complementar la experiencia del usuario.
              </p>

              <div className="mt-8">
                <Link
                  to="/servicios"
                  className="inline-flex rounded-2xl bg-[#19c8f0] px-6 py-3 font-semibold text-[#09122e] transition-all duration-300 hover:shadow-[0_0_30px_rgba(25,200,240,0.30)]"
                >
                  Ver servicios
                </Link>
              </div>
            </div>

            <div className="grid gap-6">
              {featuredServices.map((service, index) => (
                <Motion.article
                  key={service.title}
                  custom={index * 0.08}
                  variants={fadeUp}
                  initial="hidden"
                  whileInView="show"
                  viewport={{ once: true, amount: 0.2 }}
                  className="tk-surface rounded-3xl p-8"
                >
                  <div className="mb-4 h-1.5 w-16 rounded-full tk-gradient-bar" />

                  <h3 className="text-2xl font-semibold text-white">
                    {service.title}
                  </h3>

                  <p className="mt-4 text-sm leading-7 text-slate-400">
                    {service.description}
                  </p>
                </Motion.article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="tk-section">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mb-10 max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-[#19c8f0]">
              Cómo funciona
            </p>

            <h2 className="mt-4 text-3xl font-bold text-white md:text-4xl">
              Un flujo de compra pensado para ser simple, claro y ordenado
            </h2>

            <p className="mt-4 text-lg leading-8 text-slate-400">
              Desde la exploración del catálogo hasta la confirmación del pedido,
              todo el recorrido está diseñado para sentirse consistente y fácil
              de seguir.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {purchaseSteps.map((step, index) => (
              <Motion.article
                key={step.number}
                custom={index * 0.08}
                variants={fadeUp}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, amount: 0.2 }}
                className="tk-surface rounded-3xl p-6"
              >
                <p className="text-sm font-semibold uppercase tracking-[0.3em] text-[#ec0f7f]">
                  {step.number}
                </p>

                <h3 className="mt-4 text-xl font-semibold text-white">
                  {step.title}
                </h3>

                <p className="mt-4 text-sm leading-7 text-slate-400">
                  {step.description}
                </p>
              </Motion.article>
            ))}
          </div>
        </div>
      </section>

      <section className="tk-section">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mb-10 max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-[#ec0f7f]">
              Beneficios principales
            </p>

            <h2 className="mt-4 text-3xl font-bold text-white md:text-4xl">
              Una propuesta orientada a accesibilidad, soporte y experiencia de
              usuario
            </h2>

            <p className="mt-4 text-lg leading-8 text-slate-400">
              TechKey busca combinar catálogo, claridad visual y apoyo técnico
              dentro de una sola plataforma digital.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {keyBenefits.map((item, index) => (
              <Motion.article
                key={item.title}
                custom={index * 0.08}
                variants={fadeUp}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, amount: 0.2 }}
                className="tk-surface rounded-3xl p-6 transition-transform duration-300 hover:-translate-y-1"
              >
                <div className="mb-4 h-1.5 w-16 rounded-full tk-gradient-bar" />

                <h3 className="text-xl font-semibold text-white">
                  {item.title}
                </h3>

                <p className="mt-4 text-sm leading-7 text-slate-400">
                  {item.description}
                </p>
              </Motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* Nuevo bloque de modelo de negocio */}
      <section className="tk-section">
        <div className="mx-auto max-w-7xl px-6">
          <div className="tk-surface-strong rounded-[2rem] p-10 md:p-12">
            <div className="grid gap-10 lg:grid-cols-[1fr_0.9fr] lg:items-center">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.3em] text-[#19c8f0]">
                  Modelo de negocio
                </p>

                <h2 className="mt-4 text-4xl font-bold text-white md:text-5xl">
                  Una propuesta pensada para ser viable, escalable y defendible
                  en presentación
                </h2>

                <p className="mt-5 max-w-3xl text-lg leading-8 text-slate-400">
                  Conoce la inversión estimada, las fuentes de ingreso, el mercado
                  objetivo y la lógica de rentabilidad que respaldan el proyecto
                  TechKey como emprendimiento digital.
                </p>
              </div>

              <div className="grid gap-4">
                <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
                  <p className="text-sm text-slate-400">Incluye</p>
                  <ul className="mt-4 space-y-3 text-sm leading-7 text-slate-300">
                    <li>Inversión inicial estimada</li>
                    <li>Fuentes de ingreso</li>
                    <li>Mercado objetivo</li>
                    <li>Observaciones de mercado</li>
                    <li>Rentabilidad y viabilidad</li>
                  </ul>
                </div>

                <Link
                  to="/modelo-negocio"
                  className="inline-flex justify-center rounded-2xl bg-[#19c8f0] px-6 py-3 font-semibold text-[#09122e] transition-all duration-300 hover:shadow-[0_0_30px_rgba(25,200,240,0.30)]"
                >
                  Ver modelo de negocio
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="tk-section-lg">
        <div className="mx-auto max-w-7xl px-6">
          <div className="tk-surface-strong overflow-hidden rounded-[2rem] p-10 md:p-12">
            <div className="grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.3em] text-[#19c8f0]">
                  TechKey
                </p>

                <h2 className="mt-4 text-4xl font-bold text-white md:text-5xl">
                  Encuentra licencias, herramientas y soporte en una experiencia
                  moderna y profesional
                </h2>

                <p className="mt-5 max-w-3xl text-lg leading-8 text-slate-400">
                  Explora el catálogo completo, revisa opciones OEM, descubre
                  servicios técnicos y construye tu pedido dentro de una
                  plataforma pensada para verse y sentirse como un producto real.
                </p>
              </div>

              <div className="flex flex-col gap-4 lg:items-end">
                <Link
                  to="/catalogo"
                  className="inline-flex justify-center rounded-2xl bg-[#19c8f0] px-6 py-3 font-semibold text-[#09122e] transition-all duration-300 hover:shadow-[0_0_30px_rgba(25,200,240,0.30)]"
                >
                  Ir al catálogo
                </Link>

                <Link
                  to="/servicios"
                  className="inline-flex justify-center rounded-2xl border border-white/15 bg-white/5 px-6 py-3 font-semibold text-white transition-all duration-300 hover:bg-white/10"
                >
                  Ver servicios
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}