import { render, screen } from "@testing-library/react"
import { MemoryRouter } from "react-router"
import Home from "./Home"

describe("Home", () => {
  test("muestra portada y accesos principales", () => {
    render(
      <MemoryRouter>
        <Home />
      </MemoryRouter>
    )

    expect(
      screen.getByRole("heading", {
        name: "Lecturas para Todos",
      })
    ).toBeInTheDocument()

    expect(
      screen.getByRole("link", {
        name: /ver préstamos/i,
      })
    ).toBeInTheDocument()

    expect(
      screen.getByRole("link", {
        name: /explorar catálogo/i,
      })
    ).toBeInTheDocument()

    expect(screen.getByText("REST")).toBeInTheDocument()
    expect(screen.getByText("GraphQL")).toBeInTheDocument()
    expect(screen.getByText("Redux")).toBeInTheDocument()
  })
})
