import {
  ApolloClient,
  HttpLink,
  InMemoryCache,
  gql,
} from "@apollo/client"
import { obtenerBaseUrl } from "./baseUrl"

const cliente = new ApolloClient({
  link: new HttpLink({
    uri: `${obtenerBaseUrl()}/graphql`,
  }),
  cache: new InMemoryCache(),
})

export const LIBROS_POR_GENERO = gql`
  query LibrosPorGenero($genero: String!) {
    librosPorGenero(genero: $genero) {
      id
      titulo
      autor
      isbn
      genero
      copiasTotales
      copiasPrestadas
      copiasDisponibles
      usuariosPrestamo
    }
  }
`

export async function obtenerLibrosPorGenero(genero) {
  const { data } = await cliente.query({
    query: LIBROS_POR_GENERO,
    variables: { genero },
    fetchPolicy: "no-cache",
  })

  return data.librosPorGenero
}
