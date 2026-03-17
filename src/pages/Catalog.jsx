import { useMemo, useState } from 'react'
import ProductCard from '../components/shop/ProductCard'
import { productCategories, products } from '../data/products'

/**
 * Página principal del catálogo.
 *
 * Incluye:
 * - filtro por categoría
 * - búsqueda por texto
 * - grilla de productos
 */
export default function Catalog() {
  const [selectedCategory, setSelectedCategory] = useState('Todos')
  const [searchTerm, setSearchTerm] = useState('')

  /**
   * Filtra productos según categoría y término de búsqueda.
   */
  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const matchesCategory =
        selectedCategory === 'Todos' || product.category === selectedCategory

      const searchableContent = [
        product.name,
        product.category,
        product.shortDescription,
        product.tag || '',
      ]
        .join(' ')
        .toLowerCase()

      const matchesSearch = searchableContent.includes(
        searchTerm.trim().toLowerCase(),
      )

      return matchesCategory && matchesSearch
    })
  }, [selectedCategory, searchTerm])

  return (
    <section className="tk-section-lg">
      <div className="mx-auto max-w-7xl px-6">
        {/* Encabezado */}
        <div className="max-w-3xl">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-[#19c8f0]">
            Catálogo
          </p>

          <h1 className="mt-4 text-4xl font-bold text-white md:text-5xl">
            Soluciones digitales para productividad, seguridad y soporte técnico
          </h1>

          <p className="mt-5 text-lg leading-8 text-slate-400">
            Explora licencias, herramientas informáticas y servicios pensados
            para usuarios, estudiantes y pequeños negocios.
          </p>
        </div>

        {/* Filtros */}
        <div className="tk-surface mt-12 rounded-3xl p-6">
          <div className="grid gap-6 lg:grid-cols-[1fr_auto] lg:items-end">
            <div>
              <label
                htmlFor="catalog-search"
                className="mb-3 block text-sm font-semibold text-slate-300"
              >
                Buscar producto
              </label>

              <input
                id="catalog-search"
                type="text"
                value={searchTerm}
                onChange={(event) => setSearchTerm(event.target.value)}
                placeholder="Buscar por nombre, categoría, descripción o etiqueta"
                className="w-full rounded-2xl border border-white/10 bg-[#0c1533]/70 px-4 py-3 text-white outline-none transition-all duration-300 placeholder:text-slate-500 focus:border-[#19c8f0]/40"
              />
            </div>

            <div>
              <p className="mb-3 text-sm font-semibold text-slate-300">
                Categorías
              </p>

              <div className="flex flex-wrap gap-3">
                {productCategories.map((category) => {
                  const isActive = category === selectedCategory

                  return (
                    <button
                      key={category}
                      type="button"
                      onClick={() => setSelectedCategory(category)}
                      className={`rounded-2xl px-4 py-2.5 text-sm font-semibold transition-all duration-300 ${
                        isActive
                          ? 'bg-[#19c8f0] text-[#09122e] shadow-[0_0_24px_rgba(25,200,240,0.20)]'
                          : 'border border-white/10 bg-white/5 text-slate-200 hover:bg-white/10'
                      }`}
                    >
                      {category}
                    </button>
                  )
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Resultados */}
        <div className="mt-10 flex items-center justify-between gap-4">
          <p className="text-sm text-slate-400">
            Mostrando <span className="font-semibold text-white">{filteredProducts.length}</span>{' '}
            productos
          </p>
        </div>

        {/* Grilla */}
        {filteredProducts.length > 0 ? (
          <div className="mt-8 grid items-stretch gap-6 md:grid-cols-2 xl:grid-cols-3">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="tk-surface mt-8 rounded-3xl p-8">
            <h2 className="text-2xl font-semibold text-white">
              No se encontraron resultados
            </h2>
            <p className="mt-3 text-slate-400">
              Intenta cambiar la categoría seleccionada o ajusta el término de búsqueda.
            </p>
          </div>
        )}
      </div>
    </section>
  )
}