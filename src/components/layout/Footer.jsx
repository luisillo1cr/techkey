/**
 * Footer principal del proyecto.
 *
 * Objetivos:
 * - reforzar identidad del emprendimiento
 * - mantener una salida visual limpia y profesional
 * - servir como base para futuras ampliaciones
 */
export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#050816]/80">
      <div className="mx-auto max-w-7xl px-6 py-12">
        <div className="grid gap-8 md:grid-cols-3">
          <div>
            <h3 className="text-lg font-semibold text-white">
              Tech<span className="text-[#19c8f0]">Key</span>
            </h3>

            <p className="mt-3 text-sm leading-6 text-slate-400">
              Licencias digitales y soporte técnico en un solo lugar.
            </p>
          </div>

          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-slate-300">
              Soluciones digitales
            </h4>

            <p className="mt-3 text-sm leading-6 text-slate-400">
              Catálogo de licencias, herramientas informáticas y servicios de
              apoyo técnico orientados a usuarios, estudiantes y pequeños
              negocios.
            </p>
          </div>

          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-slate-300">
              Contacto
            </h4>

            <p className="mt-3 text-sm text-slate-400">
              contacto@techkeysolutions.com
            </p>

            <p className="mt-2 text-sm text-slate-400">
              San José, Costa Rica
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}