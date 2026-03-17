/**
 * Página de servicios.
 *
 * Presenta las principales soluciones complementarias
 * del emprendimiento, con enfoque comercial y técnico.
 */
const services = [
  {
    title: 'Activación guiada remota',
    description:
      'Acompañamiento paso a paso para usuarios que desean apoyo durante el proceso de activación de productos y licencias.',
  },
  {
    title: 'Instalación y configuración básica',
    description:
      'Servicio orientado a dejar herramientas y productos listos para su uso inicial de forma clara, ordenada y eficiente.',
  },
  {
    title: 'Optimización de PC remota',
    description:
      'Apoyo técnico para mejorar organización, ajustes básicos de rendimiento y experiencia general del equipo.',
  },
  {
    title: 'Soporte técnico express',
    description:
      'Atención enfocada en consultas comunes, configuración puntual y resolución de incidencias leves en menor tiempo.',
  },
]

export default function Services() {
  return (
    <section className="tk-section-lg">
      <div className="mx-auto max-w-7xl px-6">
        <div className="max-w-3xl">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-[#19c8f0]">
            Servicios
          </p>

          <h1 className="mt-4 text-4xl font-bold text-white md:text-5xl">
            Soporte y asistencia técnica para acompañar cada compra
          </h1>

          <p className="mt-5 text-lg leading-8 text-slate-400">
            TechKey combina venta de licencias digitales con servicios orientados
            a facilitar la instalación, configuración y uso de productos
            informáticos.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {services.map((service) => (
            <article key={service.title} className="tk-surface rounded-3xl p-8">
              <div className="mb-4 h-1.5 w-16 rounded-full tk-gradient-bar" />

              <h2 className="text-2xl font-semibold text-white">
                {service.title}
              </h2>

              <p className="mt-4 text-sm leading-7 text-slate-400">
                {service.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}