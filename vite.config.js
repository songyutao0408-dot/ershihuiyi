import { defineConfig } from 'vite'
import { viteSingleFile } from 'vite-plugin-singlefile'

export default defineConfig(({ mode }) =>
  mode === 'offline'
    ? { base: './', plugins: [viteSingleFile()], build: { outDir: 'offline' } }
    : { base: '/ershihuiyi/' },
)
