import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { http, HttpResponse } from "msw/http"
import { server } from "../mocks/server"
import Prestamos from "./Prestamos"

describe("Prestamos", () => {
  test("carga y muestra préstamos desde REST", async () => {
    render(<Prestamos />)

    expect(
      screen.getByText(/cargando préstamos/i)
    ).toBeInTheDocument()

    expect(
      await screen.findByText("Camila Rojas")
    ).toBeInTheDocument()

    expect(
      screen.getByText("Diego Morales")
    ).toBeInTheDocument()

    expect(
      screen.getByText("Fernanda Soto")
    ).toBeInTheDocument()
  })

  test("muestra error REST y permite reintentar", async () => {
    const usuario = userEvent.setup()

    let intentos = 0

    server.use(
      http.get("*/api/prestamos", () => {
        intentos += 1

        if (intentos === 1) {
          return new HttpResponse(null, {
            status: 500,
          })
        }

        return HttpResponse.json([
          {
            id: 99,
            usuario: {
              id: 999,
              nombre: "Usuario Recuperado",
              email: "recuperado@email.cl",
            },
            libro: {
              id: 999,
              titulo: "Libro Recuperado",
              autor: "Autor Prueba",
              isbn: "123456789",
              genero: "Prueba",
            },
            fechaPrestamo: "2026-12-20",
            fechaDevolucion: "2026-12-30",
          },
        ])
      })
    )

    render(<Prestamos />)

    expect(
      await screen.findByText(/ocurrió un problema/i)
    ).toBeInTheDocument()

    await usuario.click(
      screen.getByRole("button", {
        name: /reintentar/i,
      })
    )

    expect(
      await screen.findByText("Usuario Recuperado")
    ).toBeInTheDocument()
  })
})
