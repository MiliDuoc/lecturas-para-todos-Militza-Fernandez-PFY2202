import { StrictMode } from "react"
import { createRoot } from "react-dom/client"
import { Provider } from "react-redux"
import { RouterProvider } from "react-router/dom"
import "./index.css"
import { router } from "./routes/router"
import { store } from "./store/store"

function montarAplicacion() {
  createRoot(document.getElementById("root")).render(
    <StrictMode>
      <Provider store={store}>
        <RouterProvider router={router} />
      </Provider>
    </StrictMode>
  )
}

async function iniciarAplicacion() {
  try {
    const { worker } = await import("./mocks/browser")

    await worker.start({
      onUnhandledRequest: "bypass",
      serviceWorker: {
        url: `${import.meta.env.BASE_URL}mockServiceWorker.js`,
      },
    })

    console.log("[MSW] Mocking enabled.")
  } catch (error) {
    console.error("Error iniciando MSW:", error)
  }

  montarAplicacion()
}

iniciarAplicacion()