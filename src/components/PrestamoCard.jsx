export default function PrestamoCard({ prestamo }) {
  return (
    <article className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <div className="mb-4">
        <span className="rounded-full bg-blue-100 px-3 py-1 text-sm font-semibold text-blue-800">
          Préstamo activo
        </span>
      </div>

      <h2 className="text-xl font-bold text-slate-900">
        {prestamo.usuario.nombre}
      </h2>

      <p className="mb-5 text-sm text-slate-500">
        {prestamo.usuario.email}
      </p>

      <div className="space-y-2">
        <p>
          <strong>Libro:</strong> {prestamo.libro.titulo}
        </p>

        <p>
          <strong>Autor:</strong> {prestamo.libro.autor}
        </p>

        <p>
          <strong>ISBN:</strong> {prestamo.libro.isbn}
        </p>

        <p>
          <strong>Fecha de préstamo:</strong>{" "}
          {prestamo.fechaPrestamo}
        </p>

        <p>
          <strong>Fecha de devolución:</strong>{" "}
          {prestamo.fechaDevolucion}
        </p>
      </div>
    </article>
  )
}
