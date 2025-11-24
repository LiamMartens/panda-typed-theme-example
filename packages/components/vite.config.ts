import { defineConfig } from "vite"
import react from "@vitejs/plugin-react"
import wyw from '@wyw-in-js/vite';
import path from "node:path"

export default defineConfig({
  plugins: [react(), wyw({
    include: ['**/*.{ts,tsx}'],
    babelOptions: {
      presets: ['@babel/preset-typescript', '@babel/preset-react'],
    },
  })],
  build: {
    lib: {
      entry: path.resolve(__dirname, "src/index.ts"),
      name: "components",
      fileName: "index",
      formats: ["es"],
    },
    rollupOptions: {
      external: ["react", "react-dom"],
    },
  },
})
