import { render, screen } from "@testing-library/react"
import PrestamoCard from "./PrestamoCard"
import { prestamos } from "../data/bibliotecaData"

describe("PrestamoCard", () => {
  test("muestra usuario y libro prestado", () => {
    render(<PrestamoCard prestamo={prestamos[0]} />)

    expect(screen.getByText("Camila Rojas")).toBeInTheDocument()
    expect(screen.getByText(/Cien años de soledad/i)).toBeInTheDocument()
    expect(screen.getByText(/Gabriel García Márquez/i)).toBeInTheDocument()
    expect(screen.getByText(/2026-12-22/i)).toBeInTheDocument()
  })
})
