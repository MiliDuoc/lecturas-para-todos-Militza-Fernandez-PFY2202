import catalogoReducer, {
  cambiarGenero,
} from "./catalogoSlice"

describe("catalogoSlice", () => {
  test("cambia el género seleccionado", () => {
    const estadoInicial = {
      generoSeleccionado: "Todos",
    }

    const resultado = catalogoReducer(
      estadoInicial,
      cambiarGenero("Fantasía")
    )

    expect(resultado.generoSeleccionado).toBe("Fantasía")
  })
})
