export default function LibroCard({ libro }) {
  return (
    <article className="flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <span className="mb-3 w-fit rounded-full bg-emerald-100 px-3 py-1 text-sm font-semibold text-emerald-800">
        {libro.genero}
      </span>

      <h2 className="text-xl font-bold text-slate-900">
        {libro.titulo}
      </h2>

      <p className="mt-1 text-slate-600">
        {libro.autor}
      </p>

      <p className="mt-3 text-sm text-slate-500">
        ISBN: {libro.isbn}
      </p>

      <div className="mt-5 grid grid-cols-2 gap-3">
        <div className="rounded-xl bg-slate-100 p-3">
          <p className="text-xs uppercase text-slate-500">
            Prestadas
          </p>

          <p className="text-2xl font-bold">
            {libro.copiasPrestadas}
          </p>
        </div>

        <div className="rounded-xl bg-emerald-50 p-3">
          <p className="text-xs uppercase text-emerald-700">
            Disponibles
          </p>

          <p className="text-2xl font-bold text-emerald-700">
            {libro.copiasDisponibles}
          </p>
        </div>
      </div>

      <div className="mt-5">
        <h3 className="font-semibold">
          Usuarios con copias prestadas
        </h3>

        {libro.usuariosPrestamo.length === 0 ? (
          <p className="mt-1 text-sm text-slate-500">
            No hay préstamos activos.
          </p>
        ) : (
          <ul className="mt-2 list-inside list-disc text-sm text-slate-600">
            {libro.usuariosPrestamo.map((usuario) => (
              <li key={usuario}>{usuario}</li>
            ))}
          </ul>
        )}
      </div>
    </article>
  )
}
