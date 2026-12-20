import { useEffect, useState } from "react"
import ErrorPeticion from "../components/ErrorPeticion"
import EstadoCarga from "../components/EstadoCarga"
import PrestamoCard from "../components/PrestamoCard"
import { obtenerPrestamos } from "../services/prestamosApi"

export default function Prestamos() {
  const [prestamos, setPrestamos] = useState([])
  const [cargando, setCargando] = useState(true)
  const [error, setError] = useState("")

  async function cargarPrestamos(signal) {
    setCargando(true)
    setError("")

    try {
      const datos = await obtenerPrestamos(signal)
      setPrestamos(datos)
    } catch (errorPeticion) {
      if (errorPeticion.name !== "AbortError") {
        setError(errorPeticion.message)
      }
    } finally {
      setCargando(false)
    }
  }

  useEffect(() => {
    const controller = new AbortController()

    const cargarInicial = async () => {
      try {
        const datos = await obtenerPrestamos(controller.signal)
        setPrestamos(datos)
      } catch (errorPeticion) {
        if (errorPeticion.name !== "AbortError") {
          setError(errorPeticion.message)
        }
      } finally {
        setCargando(false)
      }
    }

    cargarInicial()

    return () => controller.abort()
  }, [])

  if (cargando) {
    return (
      <main className="mx-auto max-w-6xl px-6 py-12">
        <EstadoCarga mensaje="Cargando préstamos..." />
      </main>
    )
  }

  if (error) {
    return (
      <main className="mx-auto max-w-6xl px-6 py-12">
        <ErrorPeticion
          mensaje={error}
          onReintentar={() => cargarPrestamos()}
        />
      </main>
    )
  }

  return (
    <main className="mx-auto max-w-6xl px-6 py-12">
      <div className="mb-8">
        <p className="font-semibold text-blue-700">
          API REST
        </p>

        <h1 className="text-3xl font-bold text-slate-900">
          Usuarios y libros prestados
        </h1>

        <p className="mt-2 text-slate-600">
          Información de los préstamos actualmente registrados.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {prestamos.map((prestamo) => (
          <PrestamoCard
            key={prestamo.id}
            prestamo={prestamo}
          />
        ))}
      </div>
    </main>
  )
}
