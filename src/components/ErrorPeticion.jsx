export default function ErrorPeticion({ mensaje, onReintentar }) {
  return (
    <div
      role="alert"
      className="rounded-xl border border-red-200 bg-red-50 p-5 text-red-800"
    >
      <p className="font-semibold">
        Ocurrió un problema
      </p>

      <p className="mt-1">{mensaje}</p>

      {onReintentar && (
        <button
          type="button"
          onClick={onReintentar}
          className="mt-4 rounded-lg bg-red-700 px-4 py-2 font-semibold text-white hover:bg-red-800"
        >
          Reintentar
        </button>
      )}
    </div>
  )
}
