import { useEffect, useState } from "react"
import { useDispatch, useSelector } from "react-redux"
import ErrorPeticion from "../components/ErrorPeticion"
import EstadoCarga from "../components/EstadoCarga"
import LibroCard from "../components/LibroCard"
import { generos } from "../data/bibliotecaData"
import { obtenerLibrosPorGenero } from "../services/librosGraphql"
import { cambiarGenero } from "../store/catalogoSlice"

export default function Catalogo() {
  const dispatch = useDispatch()

  const generoSeleccionado = useSelector(
    (state) => state.catalogo.generoSeleccionado
  )

  const [libros, setLibros] = useState([])
  const [cargando, setCargando] = useState(true)
  const [error, setError] = useState("")

  useEffect(() => {
    let activo = true

    async function cargarLibros() {
      try {
        setCargando(true)
        setError("")

        const datos = await obtenerLibrosPorGenero(
          generoSeleccionado
        )

        if (activo) {
          setLibros(datos)
        }
      } catch {
        if (activo) {
          setError("No fue posible obtener el catálogo.")
        }
      } finally {
        if (activo) {
          setCargando(false)
        }
      }
    }

    cargarLibros()

    return () => {
      activo = false
    }
  }, [generoSeleccionado])

  return (
    <main className="mx-auto max-w-6xl px-6 py-12">
      <div className="mb-8">
        <p className="font-semibold text-emerald-700">
          GraphQL + Redux
        </p>

        <h1 className="text-3xl font-bold text-slate-900">
          Catálogo de libros
        </h1>

        <p className="mt-2 text-slate-600">
          Filtra los libros por género literario.
        </p>
      </div>

      <div className="mb-8 max-w-md">
        <label
          htmlFor="genero"
          className="mb-2 block font-semibold"
        >
          Género literario
        </label>

        <select
          id="genero"
          value={generoSeleccionado}
          onChange={(evento) =>
            dispatch(cambiarGenero(evento.target.value))
          }
          className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 focus:border-emerald-600 focus:outline-none"
        >
          {generos.map((genero) => (
            <option key={genero} value={genero}>
              {genero}
            </option>
          ))}
        </select>
      </div>

      {cargando && (
        <EstadoCarga mensaje="Consultando catálogo..." />
      )}

      {error && (
        <ErrorPeticion mensaje={error} />
      )}

      {!cargando && !error && (
        <>
          <p className="mb-5 text-sm text-slate-500">
            {libros.length} libro(s) encontrado(s). Máximo 10 por género.
          </p>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {libros.map((libro) => (
              <LibroCard
                key={libro.id}
                libro={libro}
              />
            ))}
          </div>
        </>
      )}
    </main>
  )
}
