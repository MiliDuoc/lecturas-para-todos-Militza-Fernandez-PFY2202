import { http, HttpResponse } from "msw/http"
import { graphql } from "msw/graphql"
import { libros, prestamos } from "../data/bibliotecaData"

const graphqlApi = graphql.link("*/graphql")

export const handlers = [
  http.get("*/api/prestamos", () => {
    return HttpResponse.json(prestamos)
  }),

  graphqlApi.query("LibrosPorGenero", ({ variables }) => {
    const { genero } = variables

    const resultado =
      genero === "Todos"
        ? libros
        : libros.filter((libro) => libro.genero === genero)

    const librosRespuesta = resultado
      .slice(0, 10)
      .map((libro) => ({
        ...libro,
        copiasDisponibles:
          libro.copiasTotales - libro.copiasPrestadas,
      }))

    return HttpResponse.json({
      data: {
        librosPorGenero: librosRespuesta,
      },
    })
  }),
]
