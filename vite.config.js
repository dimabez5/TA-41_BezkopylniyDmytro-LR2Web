import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

const php = 'http://127.0.0.1:8000'

export default defineConfig({
  plugins: [vue()],
  // PHP обслуговує public/. Збірка додає в цю папку лише HTML, CSS і JS.
  publicDir: false,
  build: {
    outDir: 'public',
    emptyOutDir: false,
  },
  server: {
    host: '127.0.0.1',
    proxy: { '/api': php, '/images': php, '/favicon.ico': php },
    fs: { deny: ['.env', '.env.*', '*.{crt,pem}', '**/.git/**', '**/database/**', '**/runtime/**', '**/*.php'] },
  },
})
