import { render, screen } from "@testing-library/react"
import EstadoCarga from "./EstadoCarga"

describe("EstadoCarga", () => {
  test("muestra mensaje de carga", () => {
    render(<EstadoCarga mensaje="Cargando libros..." />)

    expect(
      screen.getByRole("status")
    ).toHaveTextContent("Cargando libros...")
  })
})
