import { createHashRouter } from "react-router"
import App from "../App"
import Catalogo from "../pages/Catalogo"
import Home from "../pages/Home"
import NoEncontrado from "../pages/NoEncontrado"
import Prestamos from "../pages/Prestamos"

export const router = createHashRouter([
  {
    path: "/",
    element: <App />,
    children: [
      {
        index: true,
        element: <Home />,
      },
      {
        path: "prestamos",
        element: <Prestamos />,
      },
      {
        path: "catalogo",
        element: <Catalogo />,
      },
      {
        path: "*",
        element: <NoEncontrado />,
      },
    ],
  },
])
