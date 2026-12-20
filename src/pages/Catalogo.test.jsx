import { configureStore } from "@reduxjs/toolkit"
import { Provider } from "react-redux"
import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import catalogoReducer from "../store/catalogoSlice"
import Catalogo from "./Catalogo"

function renderizarCatalogo() {
  const store = configureStore({
    reducer: {
      catalogo: catalogoReducer,
    },
  })

  return render(
    <Provider store={store}>
      <Catalogo />
    </Provider>
  )
}

describe("Catalogo", () => {
  test("carga libros mediante GraphQL", async () => {
    renderizarCatalogo()

    expect(
      screen.getByText(/consultando catálogo/i)
    ).toBeInTheDocument()

    expect(
      await screen.findByText("Cien años de soledad")
    ).toBeInTheDocument()

    expect(
      screen.getByText("1984")
    ).toBeInTheDocument()
  })

  test("filtra por género usando Redux y GraphQL", async () => {
    const usuario = userEvent.setup()

    renderizarCatalogo()

    await screen.findByText("Cien años de soledad")

    await usuario.selectOptions(
      screen.getByLabelText(/género literario/i),
      "Fantasía"
    )

    expect(
      await screen.findByText("El Hobbit")
    ).toBeInTheDocument()

    expect(
      screen.getByText(
        "Harry Potter y la piedra filosofal"
      )
    ).toBeInTheDocument()

    expect(
      screen.queryByText("1984")
    ).not.toBeInTheDocument()
  })
})
