import { jest } from "@jest/globals"
import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import ErrorPeticion from "./ErrorPeticion"

describe("ErrorPeticion", () => {
  test("ejecuta reintento mediante interacción del usuario", async () => {
    const usuario = userEvent.setup()
    const reintentar = jest.fn()

    render(
      <ErrorPeticion
        mensaje="Error de prueba"
        onReintentar={reintentar}
      />
    )

    await usuario.click(
      screen.getByRole("button", { name: /reintentar/i })
    )

    expect(reintentar).toHaveBeenCalledTimes(1)
  })
})
