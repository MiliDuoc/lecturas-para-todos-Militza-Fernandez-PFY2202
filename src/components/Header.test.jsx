import { render, screen } from "@testing-library/react"
import { MemoryRouter } from "react-router"
import Header from "./Header"

describe("Header", () => {
  test("muestra navegación principal", () => {
    render(
      <MemoryRouter>
        <Header />
      </MemoryRouter>
    )

    expect(screen.getByText("Lecturas para Todos")).toBeInTheDocument()
    expect(screen.getByRole("link", { name: "Inicio" })).toBeInTheDocument()
    expect(screen.getByRole("link", { name: "Préstamos" })).toBeInTheDocument()
    expect(screen.getByRole("link", { name: "Catálogo" })).toBeInTheDocument()
  })
})
