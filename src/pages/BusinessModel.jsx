/**
 * Página de modelo de negocio.
 *
 * Objetivos:
 * - reforzar la viabilidad del emprendimiento
 * - preparar al usuario para preguntas de exposición
 * - presentar una visión más comercial y estratégica
 * - mantener una estructura visual consistente y profesional
 */

const investmentItems = [
  { concept: 'Desarrollo y diseño de la plataforma', amount: '$350 - $600' },
  { concept: 'Dominio y presencia digital inicial', amount: '$20 - $60' },
  { concept: 'Publicidad inicial en redes sociales', amount: '$100 - $250' },
  { concept: 'Herramientas de soporte remoto y operación', amount: '$50 - $120' },
  { concept: 'Capital operativo inicial', amount: '$150 - $300' },
]

const revenueStreams = [
  {
    title: 'Venta de licencias digitales estándar',
    description:
      'Ingreso principal generado por la comercialización de licencias orientadas a productividad, seguridad y uso cotidiano.',
  },
  {
    title: 'Venta de licencias OEM de menor costo',
    description:
      'Línea enfocada en usuarios sensibles al precio, útil para ampliar alcance comercial y aumentar volumen de ventas.',
  },
  {
    title: 'Activación guiada para equipos adicionales',
    description:
      'Servicio cobrado cuando el cliente requiere apoyo en más de un dispositivo o acompañamiento extendido fuera del proceso básico.',
  },
  {
    title: 'Instalación y puesta en marcha para nuevos equipos',
    description:
      'Servicio orientado a usuarios que desean recibir el producto configurado y listo para empezar a trabajar desde el primer momento.',
  },
  {
    title: 'Soporte remoto puntual y mantenimiento express',
    description:
      'Atención específica para configuración, incidencias leves, optimización básica o ajustes posteriores a la compra.',
  },
]

const targetMarket = [
  'Estudiantes que requieren herramientas de productividad y software esencial.',
  'Usuarios domésticos que buscan opciones más económicas y fáciles de adquirir.',
  'Trabajadores independientes que necesitan soluciones digitales para sus equipos.',
  'Pequeños negocios con necesidad de licencias, organización y soporte puntual.',
]

const marketInsights = [
  {
    title: 'Demanda de software esencial',
    description:
      'Existe una necesidad constante de sistemas operativos, suites de oficina, antivirus y utilidades para estudio, trabajo y administración básica.',
  },
  {
    title: 'Interés por opciones accesibles',
    description:
      'Muchos usuarios priorizan soluciones funcionales con menor inversión inicial, especialmente cuando buscan resolver necesidades puntuales.',
  },
  {
    title: 'Falta de acompañamiento técnico',
    description:
      'Una parte del mercado necesita ayuda en procesos de instalación, activación y configuración, lo que abre espacio para servicios de valor agregado.',
  },
]

const profitabilityPoints = [
  {
    title: 'Margen por producto',
    description:
      'Las licencias digitales permiten trabajar con márgenes variables según tipo de producto, siendo las OEM y los servicios una oportunidad de entrada y escalamiento.',
  },
  {
    title: 'Margen por servicio',
    description:
      'Los servicios remotos de activación, instalación y soporte suelen tener costos operativos bajos frente al valor percibido por el cliente.',
  },
  {
    title: 'Ticket promedio',
    description:
      'La combinación de producto + servicio puede elevar el valor promedio por compra y mejorar la rentabilidad mensual del emprendimiento.',
  },
]

/**
 * Página "Modelo de negocio".
 *
 * @returns {JSX.Element}
 */
export default function BusinessModel() {
  return (
    <section className="tk-section-lg">
      <div className="mx-auto max-w-7xl px-6">
        {/* Encabezado */}
        <div className="max-w-3xl">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-[#19c8f0]">
            Modelo de negocio
          </p>

          <h1 className="mt-4 text-4xl font-bold text-white md:text-5xl">
            Viabilidad, mercado e inversión del emprendimiento
          </h1>

          <p className="mt-6 text-lg leading-8 text-slate-400">
            Esta sección resume el enfoque comercial de TechKey, su mercado
            objetivo, fuentes de ingreso, inversión inicial estimada y potencial
            de rentabilidad.
          </p>
        </div>

        {/* Resumen ejecutivo */}
        <div className="tk-surface mt-12 rounded-[2rem] p-8 md:p-10">
          <h2 className="text-2xl font-semibold text-white">
            Resumen ejecutivo
          </h2>

          <p className="mt-4 text-sm leading-8 text-slate-400 md:text-base">
            TechKey se plantea como un emprendimiento digital enfocado en la
            venta de licencias de software y servicios de soporte técnico
            complementarios. Su propuesta busca atender usuarios que necesitan
            soluciones accesibles, una experiencia de compra clara y acompañamiento
            en procesos de activación o configuración.
          </p>

          <p className="mt-4 text-sm leading-8 text-slate-400 md:text-base">
            El modelo combina catálogo digital, operación remota, bajo costo de
            infraestructura y servicios de valor agregado, lo que lo convierte
            en una idea escalable y viable para un entorno digital.
          </p>
        </div>

        {/* Inversión + ingresos */}
        <div className="mt-6 grid items-stretch gap-6 lg:grid-cols-2">
          <article className="tk-surface flex h-full flex-col rounded-[2rem] p-8">
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-[#19c8f0]">
              Inversión inicial estimada
            </p>

            <h2 className="mt-4 text-3xl font-bold text-white">
              Recursos necesarios para iniciar
            </h2>

            <div className="mt-6 space-y-4">
              {investmentItems.map((item) => (
                <div
                  key={item.concept}
                  className="flex flex-col gap-2 rounded-2xl border border-white/10 bg-white/5 px-4 py-4 md:flex-row md:items-center md:justify-between"
                >
                  <span className="text-sm text-slate-300">{item.concept}</span>
                  <span className="font-semibold text-white">{item.amount}</span>
                </div>
              ))}
            </div>
          </article>

          <article className="tk-surface flex h-full flex-col rounded-[2rem] p-8">
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-[#ec0f7f]">
              Fuentes de ingreso
            </p>

            <h2 className="mt-4 text-3xl font-bold text-white">
              Cómo generaría ingresos TechKey
            </h2>

            <div className="mt-6 space-y-4">
              {revenueStreams.map((item) => (
                <div
                  key={item.title}
                  className="rounded-2xl border border-white/10 bg-white/5 px-4 py-4"
                >
                  <h3 className="text-sm font-semibold text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-7 text-slate-400">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </article>
        </div>

        {/* Mercado objetivo */}
        <div className="mt-6 grid items-stretch gap-6 lg:grid-cols-2">
          <article className="tk-surface flex h-full flex-col rounded-[2rem] p-8">
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-[#19c8f0]">
              Mercado objetivo
            </p>

            <h2 className="mt-4 text-3xl font-bold text-white">
              Público al que está dirigido el emprendimiento
            </h2>

            <p className="mt-5 text-sm leading-8 text-slate-400 md:text-base">
              TechKey apunta a segmentos que valoran acceso rápido, precios
              razonables y apoyo técnico en el proceso de compra o uso del producto.
            </p>

            <div className="mt-auto pt-6">
              <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
                <p className="text-sm leading-7 text-slate-300">
                  La propuesta se enfoca en usuarios que necesitan resolver
                  compras tecnológicas sin procesos complejos y con una mayor
                  sensación de acompañamiento.
                </p>
              </div>
            </div>
          </article>

          <article className="tk-surface flex h-full flex-col rounded-[2rem] p-8">
            <ul className="space-y-4">
              {targetMarket.map((item) => (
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

        {/* Estudio de mercado */}
        <div className="mt-6">
          <div className="max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-[#ec0f7f]">
              Observaciones de mercado
            </p>

            <h2 className="mt-4 text-3xl font-bold text-white md:text-4xl">
              Factores que respaldan la oportunidad del proyecto
            </h2>
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {marketInsights.map((item) => (
              <article key={item.title} className="tk-surface rounded-3xl p-8">
                <div className="mb-4 h-1.5 w-16 rounded-full tk-gradient-bar" />

                <h3 className="text-2xl font-semibold text-white">
                  {item.title}
                </h3>

                <p className="mt-4 text-sm leading-7 text-slate-400">
                  {item.description}
                </p>
              </article>
            ))}
          </div>
        </div>

        {/* Rentabilidad */}
        <div className="mt-6 grid gap-6 lg:grid-cols-3">
          {profitabilityPoints.map((item) => (
            <article key={item.title} className="tk-surface rounded-[2rem] p-8">
              <p className="text-sm font-semibold uppercase tracking-[0.3em] text-[#19c8f0]">
                Rentabilidad
              </p>

              <h2 className="mt-4 text-2xl font-bold text-white">
                {item.title}
              </h2>

              <p className="mt-4 text-sm leading-8 text-slate-400">
                {item.description}
              </p>
            </article>
          ))}
        </div>

        {/* Viabilidad */}
        <div className="tk-surface mt-6 rounded-[2rem] p-8 md:p-10">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-[#ec0f7f]">
            Conclusión de viabilidad
          </p>

          <h2 className="mt-4 text-3xl font-bold text-white md:text-4xl">
            Un modelo digital con baja barrera operativa y potencial de crecimiento
          </h2>

          <p className="mt-5 text-sm leading-8 text-slate-400 md:text-base">
            TechKey presenta condiciones favorables para desarrollarse como un
            emprendimiento digital: catálogo escalable, operación remota,
            capacidad de combinar productos con servicios y una propuesta que
            responde tanto a necesidad de software como a falta de acompañamiento
            técnico en el mercado.
          </p>

          <p className="mt-4 text-sm leading-8 text-slate-400 md:text-base">
            Desde una perspectiva académica y comercial, el proyecto puede
            sostener una narrativa sólida de viabilidad porque integra demanda
            recurrente, costos operativos contenidos, posibilidad de diferenciación
            y una experiencia digital que refuerza percepción de confianza.
          </p>
        </div>
      </div>
    </section>
  )
}