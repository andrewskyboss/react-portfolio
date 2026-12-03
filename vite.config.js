import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
// export default defineConfig({
//   plugins: [react()],
//   base: '/react-portfolio/',
// })

export default defineConfig(({ command }) => {
  return {
    plugins: [react()],
    base: command === 'build' ? '/react-portfolio/' : '/',
  }
})
