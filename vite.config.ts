import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { viteSingleFile } from 'vite-plugin-singlefile'
import path from 'node:path'

// Resolves Figma Make's `figma:asset/<hash>.png` imports to ./assets
function figmaAssets(): Plugin {
  return {
    name: 'figma-asset-resolver',
    resolveId(id) {
      if (id.startsWith('figma:asset/')) {
        return path.resolve(__dirname, 'assets', path.basename(id.slice('figma:asset/'.length)))
      }
    },
  }
}

export default defineConfig({
  plugins: [figmaAssets(), react(), tailwindcss(), viteSingleFile()],
  build: { assetsInlineLimit: 100_000_000 },
})
