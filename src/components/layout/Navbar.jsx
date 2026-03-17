import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { AnimatePresence, motion as Motion } from 'framer-motion'
import { useCart } from '../../hooks/useCart'

/**
 * Navbar principal del sitio.
 *
 * Objetivos:
 * - mantener navegación clara y consistente
 * - soportar escritorio y móvil
 * - exponer acceso rápido al carrito
 * - reforzar identidad visual del proyecto
 */
const navItems = [
  { to: '/', label: 'Inicio' },
  { to: '/catalogo', label: 'Catálogo' },
  { to: '/servicios', label: 'Servicios' },
  { to: '/nosotros', label: 'Nosotros' },
  { to: '/modelo-negocio', label: 'Modelo de negocio' },
  { to: '/faq', label: 'FAQ' },
]

/**
 * Devuelve clases para enlaces del menú de escritorio.
 *
 * @param {boolean} isActive
 * @returns {string}
 */
function getDesktopLinkClasses(isActive) {
  const baseClasses =
    'relative text-sm font-medium transition-colors duration-300'

  const activeClasses = 'text-[#19c8f0]'
  const inactiveClasses = 'text-slate-300 hover:text-white'

  return `${baseClasses} ${isActive ? activeClasses : inactiveClasses}`
}

/**
 * Devuelve clases para enlaces del menú móvil.
 *
 * @param {boolean} isActive
 * @returns {string}
 */
function getMobileLinkClasses(isActive) {
  const baseClasses =
    'block rounded-2xl px-4 py-3 text-sm font-semibold transition-all duration-300'

  const activeClasses =
    'bg-[#19c8f0]/12 text-[#19c8f0] border border-[#19c8f0]/20'

  const inactiveClasses =
    'border border-white/10 bg-white/5 text-slate-200 hover:bg-white/10'

  return `${baseClasses} ${isActive ? activeClasses : inactiveClasses}`
}

export default function Navbar() {
  const { totalItems } = useCart()
  const location = useLocation()

  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  /**
   * Cierra el menú móvil automáticamente al navegar.
   */
  useEffect(() => {
    setIsMobileMenuOpen(false)
  }, [location.pathname])

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#070d24]/70 backdrop-blur-xl">
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex items-center justify-between py-4">
          {/* Marca principal */}
          <Link to="/" className="text-xl font-bold tracking-tight text-white">
            Tech<span className="text-[#19c8f0]">Key</span>
          </Link>

          {/* Navegación escritorio */}
          <nav className="hidden items-center gap-6 xl:flex">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) => getDesktopLinkClasses(isActive)}
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          {/* Acciones lado derecho */}
          <div className="flex items-center gap-3">
            <Link
              to="/carrito"
              className="inline-flex items-center gap-3 rounded-xl border border-[#19c8f0]/30 bg-[#19c8f0]/10 px-4 py-2 text-sm font-semibold text-[#19c8f0] transition-all duration-300 hover:bg-[#19c8f0]/20 hover:shadow-[0_0_24px_rgba(25,200,240,0.18)]"
            >
              <span>Carrito</span>

              <Motion.span
                key={totalItems}
                initial={{ scale: 0.85, opacity: 0.7 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{
                  type: 'spring',
                  stiffness: 380,
                  damping: 18,
                }}
                className="rounded-full bg-[#19c8f0] px-2 py-0.5 text-xs font-bold text-[#09122e]"
              >
                {totalItems}
              </Motion.span>
            </Link>

            {/* Botón móvil/tablet */}
            <button
              type="button"
              onClick={() => setIsMobileMenuOpen((current) => !current)}
              className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-white transition-all duration-300 hover:bg-white/10 xl:hidden"
              aria-label="Abrir menú de navegación"
              aria-expanded={isMobileMenuOpen}
            >
              <span className="relative block h-5 w-5">
                <span
                  className={`absolute left-0 top-1 h-0.5 w-5 rounded-full bg-white transition-all duration-300 ${
                    isMobileMenuOpen ? 'translate-y-1.5 rotate-45' : ''
                  }`}
                />
                <span
                  className={`absolute left-0 top-2.5 h-0.5 w-5 rounded-full bg-white transition-all duration-300 ${
                    isMobileMenuOpen ? 'opacity-0' : ''
                  }`}
                />
                <span
                  className={`absolute left-0 top-4 h-0.5 w-5 rounded-full bg-white transition-all duration-300 ${
                    isMobileMenuOpen ? '-translate-y-1.5 -rotate-45' : ''
                  }`}
                />
              </span>
            </button>
          </div>
        </div>

        {/* Menú móvil/tablet */}
        <AnimatePresence>
          {isMobileMenuOpen ? (
            <Motion.div
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.22, ease: 'easeOut' }}
              className="pb-4 xl:hidden"
            >
              <div className="tk-surface rounded-3xl p-4">
                <nav className="grid gap-3">
                  {navItems.map((item) => (
                    <NavLink
                      key={item.to}
                      to={item.to}
                      className={({ isActive }) => getMobileLinkClasses(isActive)}
                    >
                      {item.label}
                    </NavLink>
                  ))}
                </nav>
              </div>
            </Motion.div>
          ) : null}
        </AnimatePresence>
      </div>
    </header>
  )
}