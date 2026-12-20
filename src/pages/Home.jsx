import { Link } from "react-router"

export default function Home() {
  return (
    <main>
      <section className="bg-gradient-to-br from-slate-900 via-slate-800 to-emerald-900 text-white">
        <div className="mx-auto max-w-6xl px-6 py-24">
          <p className="mb-4 font-semibold uppercase tracking-widest text-emerald-300">
            Biblioteca
          </p>

          <h1 className="max-w-3xl text-4xl font-bold md:text-6xl">
            Lecturas para Todos
          </h1>

          <p className="mt-6 max-w-2xl text-lg text-slate-200">
            Consulta préstamos activos, usuarios, disponibilidad
            de ejemplares y explora el catálogo por género.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              to="/prestamos"
              className="rounded-xl bg-emerald-500 px-6 py-3 font-semibold text-slate-950 hover:bg-emerald-400"
            >
              Ver préstamos
            </Link>

            <Link
              to="/catalogo"
              className="rounded-xl border border-white/40 px-6 py-3 font-semibold hover:bg-white/10"
            >
              Explorar catálogo
            </Link>
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-6 px-6 py-14 md:grid-cols-3">
        <article className="rounded-2xl bg-white p-6 shadow-sm">
          <p className="text-3xl font-bold text-emerald-700">
            REST
          </p>
          <h2 className="mt-2 font-bold">
            Préstamos activos
          </h2>
          <p className="mt-2 text-slate-600">
            Consulta usuarios, libros y fechas mediante un backend mock REST.
          </p>
        </article>

        <article className="rounded-2xl bg-white p-6 shadow-sm">
          <p className="text-3xl font-bold text-blue-700">
            GraphQL
          </p>
          <h2 className="mt-2 font-bold">
            Catálogo
          </h2>
          <p className="mt-2 text-slate-600">
            Filtra libros por género y consulta disponibilidad mediante GraphQL.
          </p>
        </article>

        <article className="rounded-2xl bg-white p-6 shadow-sm">
          <p className="text-3xl font-bold text-purple-700">
            Redux
          </p>
          <h2 className="mt-2 font-bold">
            Estado global
          </h2>
          <p className="mt-2 text-slate-600">
            El género seleccionado se administra mediante React Redux.
          </p>
        </article>
      </section>
    </main>
  )
}
