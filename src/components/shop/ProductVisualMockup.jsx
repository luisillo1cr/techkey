/**
 * Mockup visual reutilizable para la columna izquierda del
 * detalle del producto.
 *
 * Objetivos:
 * - dar identidad visual al producto sin depender de imágenes
 * - reforzar la estética premium / tecnológica del proyecto
 * - evitar redundancia con la información comercial superior
 *
 * @param {object} props
 * @param {object} props.product
 * @returns {JSX.Element}
 */
export default function ProductVisualMockup({ product }) {
  const visual = product.visual || {}

  const accent = visual.accent || '#19c8f0'
  const accentSecondary = visual.accentSecondary || '#ec0f7f'
  const icon = visual.icon || 'grid'
  const label = visual.label || product.category
  const previewTitle = visual.previewTitle || 'Producto digital'
  const previewLines = visual.previewLines || ['Vista general', 'Información', 'Detalle']

  return (
    <div className="relative mt-6 overflow-hidden rounded-[1.75rem] border border-white/10 bg-[#081129]/90 p-6">
      {/* Fondos decorativos */}
      <div
        className="pointer-events-none absolute -left-12 -top-12 h-40 w-40 rounded-full blur-3xl"
        style={{ backgroundColor: `${accent}25` }}
      />
      <div
        className="pointer-events-none absolute -bottom-12 -right-10 h-44 w-44 rounded-full blur-3xl"
        style={{ backgroundColor: `${accentSecondary}22` }}
      />

      {/* Header del mockup */}
      <div className="relative z-10 flex items-center justify-between">
        <div>
          <p
            className="text-xs font-semibold uppercase tracking-[0.3em]"
            style={{ color: accent }}
          >
            Preview
          </p>
          <h3 className="mt-2 text-lg font-semibold text-white">
            {previewTitle}
          </h3>
        </div>

        <div
          className="rounded-full border px-3 py-1 text-xs font-semibold"
          style={{
            color: accent,
            borderColor: `${accent}33`,
            backgroundColor: `${accent}12`,
          }}
        >
          {label}
        </div>
      </div>

      {/* Área visual central */}
      <div className="relative z-10 mt-6 rounded-[1.5rem] border border-white/10 bg-[#0c1533]/75 p-5 shadow-[0_25px_60px_rgba(0,0,0,0.28)]">
        <div className="mb-4 flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/10" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/10" />
        </div>

        <div className="grid gap-4">
          {/* Tarjeta visual principal */}
          <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-xs uppercase tracking-[0.2em] text-slate-400">
                  Enfoque
                </p>
                <p className="mt-2 text-base font-semibold text-white">
                  {product.idealFor}
                </p>
              </div>

              <div
                className="flex h-14 w-14 items-center justify-center rounded-2xl border"
                style={{
                  borderColor: `${accent}30`,
                  background: `linear-gradient(135deg, ${accent}22 0%, ${accentSecondary}18 100%)`,
                }}
              >
                <MockupIcon icon={icon} accent={accent} />
              </div>
            </div>
          </div>

          {/* Vista rápida */}
          <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
            <p className="text-xs uppercase tracking-[0.2em] text-slate-400">
              Vista rápida
            </p>

            <div className="mt-4 space-y-3">
              {previewLines.map((line) => (
                <div
                  key={line}
                  className="flex items-center justify-between rounded-xl border border-white/10 bg-[#101b3f]/65 px-4 py-3"
                >
                  <span className="text-sm text-slate-200">{line}</span>
                  <span
                    className="h-2.5 w-14 rounded-full"
                    style={{
                      background: `linear-gradient(90deg, ${accent} 0%, ${accentSecondary} 100%)`,
                    }}
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Estado + soporte */}
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
              <p className="text-xs uppercase tracking-[0.2em] text-slate-400">
                Estado
              </p>

              <div className="mt-3 flex items-center gap-3">
                <span
                  className="h-3 w-3 rounded-full"
                  style={{ backgroundColor: accent }}
                />
                <span className="text-sm font-semibold text-white">
                  {product.availability}
                </span>
              </div>
            </div>

            <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
              <p className="text-xs uppercase tracking-[0.2em] text-slate-400">
                Soporte
              </p>
              <p className="mt-3 text-sm font-semibold text-white">
                {product.supportIncluded ? 'Disponible' : 'Opcional'}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

/**
 * Íconos SVG internos del mockup.
 *
 * @param {object} props
 * @param {string} props.icon
 * @param {string} props.accent
 * @returns {JSX.Element}
 */
function MockupIcon({ icon, accent }) {
  const commonProps = {
    stroke: accent,
    strokeWidth: '2',
    fill: 'none',
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
  }

  switch (icon) {
    case 'window':
      return (
        <svg width="26" height="26" viewBox="0 0 24 24" aria-hidden="true">
          <rect x="3" y="4" width="8" height="7" {...commonProps} />
          <rect x="13" y="4" width="8" height="7" {...commonProps} />
          <rect x="3" y="13" width="8" height="7" {...commonProps} />
          <rect x="13" y="13" width="8" height="7" {...commonProps} />
        </svg>
      )

    case 'grid':
      return (
        <svg width="26" height="26" viewBox="0 0 24 24" aria-hidden="true">
          <rect x="4" y="4" width="6" height="6" {...commonProps} />
          <rect x="14" y="4" width="6" height="6" {...commonProps} />
          <rect x="4" y="14" width="6" height="6" {...commonProps} />
          <rect x="14" y="14" width="6" height="6" {...commonProps} />
        </svg>
      )

    case 'cloud':
      return (
        <svg width="26" height="26" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M7 18h10a4 4 0 0 0 1-7.87A5 5 0 0 0 8.37 8 4.5 4.5 0 0 0 7 18Z" {...commonProps} />
        </svg>
      )

    case 'shield':
      return (
        <svg width="26" height="26" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M12 3l7 3v5c0 4.5-2.8 7.8-7 10-4.2-2.2-7-5.5-7-10V6l7-3Z" {...commonProps} />
        </svg>
      )

    case 'document':
      return (
        <svg width="26" height="26" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M8 3h6l4 4v14H8a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Z" {...commonProps} />
          <path d="M14 3v4h4" {...commonProps} />
        </svg>
      )

    case 'database':
      return (
        <svg width="26" height="26" viewBox="0 0 24 24" aria-hidden="true">
          <ellipse cx="12" cy="6" rx="7" ry="3" {...commonProps} />
          <path d="M5 6v6c0 1.7 3.1 3 7 3s7-1.3 7-3V6" {...commonProps} />
          <path d="M5 12v6c0 1.7 3.1 3 7 3s7-1.3 7-3v-6" {...commonProps} />
        </svg>
      )

    case 'support':
      return (
        <svg width="26" height="26" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M4 12a8 8 0 1 1 16 0" {...commonProps} />
          <path d="M4 13v3a2 2 0 0 0 2 2h2v-5H6a2 2 0 0 0-2 2Z" {...commonProps} />
          <path d="M20 13v3a2 2 0 0 1-2 2h-2v-5h2a2 2 0 0 1 2 2Z" {...commonProps} />
          <path d="M12 18v2" {...commonProps} />
        </svg>
      )

    case 'tools':
      return (
        <svg width="26" height="26" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M14 5a4 4 0 0 0 5 5l-9 9-3-3 9-9a4 4 0 0 0-2-2Z" {...commonProps} />
          <path d="M5 19l-1 1" {...commonProps} />
        </svg>
      )

    case 'pulse':
      return (
        <svg width="26" height="26" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M3 12h4l2-4 4 8 2-4h6" {...commonProps} />
        </svg>
      )

    default:
      return (
        <svg width="26" height="26" viewBox="0 0 24 24" aria-hidden="true">
          <rect x="4" y="4" width="16" height="16" rx="3" {...commonProps} />
        </svg>
      )
  }
}