import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <section className="mx-auto flex min-h-[70vh] max-w-4xl items-center justify-center px-6 py-20">
      <div className="text-center">
        <h1 className="text-5xl font-bold text-white">404</h1>
        <p className="mt-4 text-slate-300">La página que buscas no existe.</p>
        <Link
          to="/"
          className="mt-6 inline-block rounded-2xl bg-cyan-400 px-6 py-3 font-semibold text-slate-950"
        >
          Volver al inicio
        </Link>
      </div>
    </section>
  )
}