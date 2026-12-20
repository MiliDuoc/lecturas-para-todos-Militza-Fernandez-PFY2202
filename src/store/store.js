import { configureStore } from "@reduxjs/toolkit"
import catalogoReducer from "./catalogoSlice"

export const store = configureStore({
  reducer: {
    catalogo: catalogoReducer,
  },
})
