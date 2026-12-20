export default function EstadoCarga({ mensaje = "Cargando información..." }) {
  return (
    <div
      role="status"
      className="rounded-xl border border-blue-200 bg-blue-50 p-5 text-blue-800"
    >
      {mensaje}
    </div>
  )
}
