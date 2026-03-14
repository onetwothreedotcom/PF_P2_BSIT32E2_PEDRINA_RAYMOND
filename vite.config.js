import { defineConfig } from 'vite'
import react, { reactCompilerPreset } from '@vitejs/plugin-react'
import babel from '@rolldown/plugin-babel'

export default defineConfig({
  plugins: [react(), babel(reactCompilerPreset)],
  // Use relative paths so the app works from any subfolder (GitHub Pages, etc.)
  base: './',
  build: {
    outDir: 'docs',
    emptyOutDir: true,
  },
})
