import { obtenerLibrosPorGenero } from "./librosGraphql"

describe("obtenerLibrosPorGenero", () => {
  test("obtiene todos los libros mediante GraphQL", async () => {
    const resultado =
      await obtenerLibrosPorGenero("Todos")

    expect(resultado).toHaveLength(8)
  })

  test("filtra libros por género", async () => {
    const resultado =
      await obtenerLibrosPorGenero("Fantasía")

    expect(resultado).toHaveLength(2)

    expect(
      resultado.every(
        (libro) => libro.genero === "Fantasía"
      )
    ).toBe(true)
  })
})
