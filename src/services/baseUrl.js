export function obtenerBaseUrl() {
  if (typeof window !== "undefined" && window.location?.origin) {
    return window.location.origin
  }

  return "http://localhost"
}
