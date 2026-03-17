/**
 * Página institucional del emprendimiento.
 *
 * Presenta una versión más sólida y realista de:
 * - misión
 * - visión
 * - propuesta de valor
 * - enfoque comercial
 * - público objetivo
 */
const corePillars = [
  {
    title: 'Accesibilidad',
    description:
      'Opciones orientadas a distintos presupuestos, incluyendo alternativas más económicas dentro del catálogo.',
  },
  {
    title: 'Acompañamiento',
    description:
      'Servicios de activación, instalación y soporte pensados para usuarios que requieren una experiencia guiada.',
  },
  {
    title: 'Orden y claridad',
    description:
      'Una plataforma estructurada para que el usuario encuentre productos y complete su compra sin fricción innecesaria.',
  },
]

const audienceGroups = [
  'Estudiantes que necesitan herramientas de productividad y software esencial.',
  'Usuarios domésticos que buscan alternativas más accesibles para sus equipos.',
  'Trabajadores independientes que requieren licencias y soporte técnico puntual.',
  'Pequeños negocios que necesitan soluciones digitales con una experiencia de compra clara.',
]

/**
 * Página "Nosotros" de TechKey.
 *
 * @returns {JSX.Element}
 */
export default function About() {
  return (
    <section className="tk-section-lg">
      <div className="mx-auto max-w-7xl px-6">
        {/* Encabezado principal */}
        <div className="max-w-3xl">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-[#19c8f0]">
            Nosotros
          </p>

          <h1 className="mt-4 text-4xl font-bold text-white md:text-5xl">
            Una propuesta digital enfocada en licencias, soporte y experiencia de usuario
          </h1>

          <p className="mt-6 text-lg leading-8 text-slate-400">
            TechKey nace como una propuesta orientada a facilitar el acceso a
            licencias digitales, herramientas informáticas y servicios de apoyo
            técnico dentro de una experiencia moderna, clara y profesional.
          </p>
        </div>

        {/* Introducción institucional */}
        <div className="tk-surface mt-12 rounded-[2rem] p-8 md:p-10">
          <h2 className="text-2xl font-semibold text-white">
            ¿Qué es TechKey?
          </h2>

          <p className="mt-4 text-sm leading-8 text-slate-400 md:text-base">
            TechKey es una plataforma orientada a la comercialización de
            licencias digitales y servicios informáticos complementarios. Su
            enfoque combina accesibilidad, organización del catálogo y apoyo
            técnico para responder a necesidades reales de usuarios, estudiantes,
            trabajadores independientes y pequeños negocios.
          </p>

          <p className="mt-4 text-sm leading-8 text-slate-400 md:text-base">
            Más allá de la venta de productos, la propuesta busca transmitir
            confianza mediante una experiencia de navegación consistente, una
            presentación profesional y servicios que agregan valor al proceso de
            compra.
          </p>
        </div>

        {/* Misión y visión */}
        <div className="mt-6 grid gap-6 lg:grid-cols-2">
          <article className="tk-surface rounded-[2rem] p-8">
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-[#19c8f0]">
              Misión
            </p>

            <h2 className="mt-4 text-3xl font-bold text-white">
              Facilitar el acceso a soluciones digitales
            </h2>

            <p className="mt-5 text-sm leading-8 text-slate-400 md:text-base">
              Brindar a usuarios y pequeños negocios una forma más clara,
              accesible y ordenada de adquirir licencias digitales, herramientas
              informáticas y servicios de soporte, combinando catálogo, guía y
              experiencia de uso dentro de una sola plataforma.
            </p>
          </article>

          <article className="tk-surface rounded-[2rem] p-8">
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-[#ec0f7f]">
              Visión
            </p>

            <h2 className="mt-4 text-3xl font-bold text-white">
              Consolidar una experiencia confiable y moderna
            </h2>

            <p className="mt-5 text-sm leading-8 text-slate-400 md:text-base">
              Posicionar a TechKey como una propuesta digital reconocida por su
              organización, accesibilidad y valor de servicio, capaz de combinar
              productos tecnológicos y soporte práctico dentro de una experiencia
              profesional y centrada en el usuario.
            </p>
          </article>
        </div>

        {/* Propuesta de valor */}
        <div className="tk-surface mt-6 rounded-[2rem] p-8 md:p-10">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-[#19c8f0]">
            Propuesta de valor
          </p>

          <h2 className="mt-4 text-3xl font-bold text-white md:text-4xl">
            Licencias, servicios y soporte en una sola experiencia digital
          </h2>

          <p className="mt-5 text-sm leading-8 text-slate-400 md:text-base">
            La propuesta de valor de TechKey se basa en integrar productos
            digitales y servicios de apoyo técnico dentro de una plataforma que
            reduzca fricción para el usuario. Esto permite no solo ofrecer
            opciones de compra, sino también acompañamiento en procesos de
            activación, configuración y uso básico de herramientas informáticas.
          </p>

          <p className="mt-4 text-sm leading-8 text-slate-400 md:text-base">
            En lugar de presentar únicamente un catálogo, TechKey plantea una
            experiencia más completa: selección de productos, navegación clara,
            carrito funcional, proceso de compra ordenado y servicios que
            complementan el valor del producto adquirido.
          </p>
        </div>

        {/* Pilares */}
        <div className="mt-6 grid gap-6 md:grid-cols-3">
          {corePillars.map((pillar) => (
            <article key={pillar.title} className="tk-surface rounded-3xl p-8">
              <div className="mb-4 h-1.5 w-16 rounded-full tk-gradient-bar" />

              <h3 className="text-2xl font-semibold text-white">
                {pillar.title}
              </h3>

              <p className="mt-4 text-sm leading-7 text-slate-400">
                {pillar.description}
              </p>
            </article>
          ))}
        </div>

        {/* Público objetivo */}
        <div className="mt-6 grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
          <article className="tk-surface rounded-[2rem] p-8">
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-[#ec0f7f]">
              Público objetivo
            </p>

            <h2 className="mt-4 text-3xl font-bold text-white">
              Usuarios que buscan una experiencia más simple y accesible
            </h2>

            <p className="mt-5 text-sm leading-8 text-slate-400 md:text-base">
              TechKey está orientado a personas que necesitan resolver compras
              tecnológicas de forma práctica, sin perder claridad ni soporte en
              el proceso.
            </p>
          </article>

          <article className="tk-surface rounded-[2rem] p-8">
            <ul className="space-y-4">
              {audienceGroups.map((item) => (
                <li
                  key={item}
                  className="rounded-2xl border border-white/10 bg-white/5 px-4 py-4 text-sm leading-7 text-slate-300"
                >
                  {item}
                </li>
              ))}
            </ul>
          </article>
        </div>
      </div>
    </section>
  )
}