import { ApiError } from "./ApiError"
import { obtenerBaseUrl } from "./baseUrl"

export async function obtenerPrestamos(signal) {
  const respuesta = await fetch(
    `${obtenerBaseUrl()}/api/prestamos`,
    { signal }
  )

  if (!respuesta.ok) {
    throw new ApiError(
      "No fue posible obtener los préstamos.",
      respuesta.status
    )
  }

  return respuesta.json()
}
