import { defineConfig } from "vite"
import react from "@vitejs/plugin-react"
import tailwindcss from "@tailwindcss/vite"

export default defineConfig({
  base: "/lecturas-para-todos-Militza-Fernandez-PFY2202/",
  plugins: [
    react(),
    tailwindcss(),
  ],
})
