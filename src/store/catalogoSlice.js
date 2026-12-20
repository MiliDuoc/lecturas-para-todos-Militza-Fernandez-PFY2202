import { createSlice } from "@reduxjs/toolkit"

const catalogoSlice = createSlice({
  name: "catalogo",
  initialState: {
    generoSeleccionado: "Todos",
  },
  reducers: {
    cambiarGenero: (state, action) => {
      state.generoSeleccionado = action.payload
    },
  },
})

export const { cambiarGenero } = catalogoSlice.actions
export default catalogoSlice.reducer
