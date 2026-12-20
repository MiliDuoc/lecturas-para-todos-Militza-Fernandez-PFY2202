import { obtenerBaseUrl } from "./baseUrl"

describe("obtenerBaseUrl", () => {
  test("obtiene el origin del navegador", () => {
    expect(obtenerBaseUrl()).toBe(window.location.origin)
  })
})
