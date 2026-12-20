import { http, HttpResponse } from "msw/http"
import { server } from "../mocks/server"
import { obtenerPrestamos } from "./prestamosApi"

describe("obtenerPrestamos", () => {
  test("obtiene préstamos desde REST mock", async () => {
    const resultado = await obtenerPrestamos()

    expect(resultado).toHaveLength(3)
    expect(resultado[0].usuario.nombre).toBe("Camila Rojas")
  })

  test("genera ApiError cuando REST responde con error", async () => {
    server.use(
      http.get("*/api/prestamos", () => {
        return new HttpResponse(null, {
          status: 503,
        })
      })
    )

    await expect(
      obtenerPrestamos()
    ).rejects.toMatchObject({
      name: "ApiError",
      status: 503,
    })
  })
})
