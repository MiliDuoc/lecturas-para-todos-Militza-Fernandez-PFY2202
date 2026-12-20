import { Link } from "react-router"

export default function NoEncontrado() {
  return (
    <main className="mx-auto max-w-4xl px-6 py-24 text-center">
      <p className="text-7xl font-bold text-slate-300">
        404
      </p>

      <h1 className="mt-4 text-3xl font-bold">
        Página no encontrada
      </h1>

      <Link
        to="/"
        className="mt-8 inline-block rounded-xl bg-slate-900 px-6 py-3 font-semibold text-white"
      >
        Volver al inicio
      </Link>
    </main>
  )
}
