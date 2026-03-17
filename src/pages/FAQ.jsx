/**
 * Preguntas frecuentes del sitio.
 *
 * Se priorizan dudas más realistas relacionadas con:
 * - licencias
 * - opciones OEM
 * - soporte técnico
 * - proceso de compra
 * - servicios complementarios
 */
const faqItems = [
  {
    question: '¿Qué tipo de licencias puedo encontrar en TechKey?',
    answer:
      'El catálogo incluye opciones para Windows, Office, antivirus y utilidades, además de servicios relacionados con activación, instalación y soporte técnico remoto.',
  },
  {
    question: '¿Qué diferencia hay entre una licencia OEM y una opción estándar?',
    answer:
      'Las opciones OEM suelen presentarse como alternativas más accesibles en precio, pensadas para usuarios que priorizan funcionalidad y presupuesto dentro del catálogo disponible.',
  },
  {
    question: '¿TechKey solo vende productos o también ofrece servicios?',
    answer:
      'Además del catálogo de licencias y herramientas, TechKey incorpora servicios como activación guiada, instalación básica, optimización remota y soporte técnico express.',
  },
  {
    question: '¿Puedo combinar productos y servicios en un mismo pedido?',
    answer:
      'Sí. El flujo de compra permite agregar distintos productos y servicios al carrito para construir un pedido más completo según la necesidad del usuario.',
  },
  {
    question: '¿Cómo funciona el proceso de compra dentro del sitio?',
    answer:
      'El usuario puede explorar el catálogo, revisar el detalle de los productos, agregarlos al carrito, ajustar cantidades y completar un proceso de checkout con resumen final del pedido.',
  },
  {
    question: '¿La plataforma está pensada solo para usuarios técnicos?',
    answer:
      'No. La propuesta está diseñada para usuarios con distintos niveles de experiencia, incluyendo personas que valoran una navegación simple y servicios de apoyo para instalación o activación.',
  },
  {
    question: '¿Qué beneficios ofrece el soporte técnico remoto?',
    answer:
      'El soporte técnico remoto busca complementar la compra con ayuda práctica en tareas como configuración inicial, activación guiada y resolución de consultas comunes.',
  },
  {
    question: '¿Puedo revisar información detallada antes de agregar un producto al carrito?',
    answer:
      'Sí. Cada producto cuenta con una vista de detalle donde se presenta información ampliada, beneficios principales y contexto de uso para facilitar la decisión de compra.',
  },
]

/**
 * Página de preguntas frecuentes.
 *
 * @returns {JSX.Element}
 */
export default function FAQ() {
  return (
    <section className="tk-section-lg">
      <div className="mx-auto max-w-5xl px-6">
        <div className="max-w-3xl">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-[#19c8f0]">
            FAQ
          </p>

          <h1 className="mt-4 text-4xl font-bold text-white md:text-5xl">
            Preguntas frecuentes
          </h1>

          <p className="mt-5 text-lg leading-8 text-slate-400">
            Respuestas a dudas comunes relacionadas con licencias, servicios,
            compra, soporte técnico y funcionamiento general de la plataforma.
          </p>
        </div>

        <div className="mt-12 space-y-4">
          {faqItems.map((item, index) => (
            <article key={item.question} className="tk-surface rounded-3xl p-8">
              <div className="mb-4 flex items-center gap-4">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#19c8f0]/20 bg-[#19c8f0]/10 text-sm font-bold text-[#19c8f0]">
                  {String(index + 1).padStart(2, '0')}
                </span>

                <h2 className="text-2xl font-semibold text-white">
                  {item.question}
                </h2>
              </div>

              <p className="text-sm leading-8 text-slate-400 md:text-base">
                {item.answer}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}