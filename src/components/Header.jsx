import { Link } from "react-router"

export default function Header() {
  return (
    <header className="bg-slate-900 text-white shadow-lg">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-6 py-5 md:flex-row md:items-center md:justify-between">
        <div>
          <Link
            to="/"
            className="text-2xl font-bold tracking-tight"
          >
            Lecturas para Todos
          </Link>

          <p className="text-sm text-slate-300">
            Sistema de gestión bibliotecaria
          </p>
        </div>

        <nav className="flex flex-wrap gap-2">
          <Link
            to="/"
            className="rounded-lg px-4 py-2 hover:bg-slate-700"
          >
            Inicio
          </Link>

          <Link
            to="/prestamos"
            className="rounded-lg px-4 py-2 hover:bg-slate-700"
          >
            Préstamos
          </Link>

          <Link
            to="/catalogo"
            className="rounded-lg px-4 py-2 hover:bg-slate-700"
          >
            Catálogo
          </Link>
        </nav>
      </div>
    </header>
  )
}
