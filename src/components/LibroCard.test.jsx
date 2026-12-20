import { render, screen } from "@testing-library/react"
import LibroCard from "./LibroCard"
import { libros } from "../data/bibliotecaData"

describe("LibroCard", () => {
  test("muestra información y usuario con préstamo", () => {
    const libro = {
      ...libros[0],
      copiasDisponibles: 4,
    }

    render(<LibroCard libro={libro} />)

    expect(screen.getByText("Cien años de soledad")).toBeInTheDocument()
    expect(screen.getByText("Camila Rojas")).toBeInTheDocument()
    expect(screen.getByText("4")).toBeInTheDocument()
  })

  test("informa cuando no existen préstamos activos", () => {
    const libro = {
      ...libros[5],
      copiasDisponibles: 4,
    }

    render(<LibroCard libro={libro} />)

    expect(
      screen.getByText("No hay préstamos activos.")
    ).toBeInTheDocument()
  })
})
