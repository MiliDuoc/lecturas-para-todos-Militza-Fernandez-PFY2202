import { render, screen } from "@testing-library/react"
import { MemoryRouter, Routes, Route } from "react-router"
import App from "./App"

describe("App", () => {
  test("muestra encabezado y contenido de ruta hija", () => {
    render(
      <MemoryRouter initialEntries={["/"]}>
        <Routes>
          <Route path="/" element={<App />}>
            <Route
              index
              element={<p>Contenido principal</p>}
            />
          </Route>
        </Routes>
      </MemoryRouter>
    )

    expect(
      screen.getByText("Lecturas para Todos")
    ).toBeInTheDocument()

    expect(
      screen.getByText("Contenido principal")
    ).toBeInTheDocument()
  })
})
