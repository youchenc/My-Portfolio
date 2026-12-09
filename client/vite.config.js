// import react from '@vitejs/plugin-react'
// import { defineConfig } from 'vite'
// const { PORT = 3000} = process.env;

// // https://vite.dev/config/
// export default defineConfig({
//   plugins: [react()],
//   server:{
//     proxy:{
//         '/api':{
//             target:`http://localhost:${PORT}`,
//             changeOrigin: true,
//         },
//         '/auth': {
//             target:`http://localhost:${PORT}`,
//             changeOrigin: true,
//         },
//     },
//   }
// })
import react from '@vitejs/plugin-react'
import { defineConfig, loadEnv } from 'vite'

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')

  return {
    plugins: [react()],
    server: {
      proxy: {
        '/api': {
          target: `http://localhost:${env.PORT || 3000}`,
          changeOrigin: true,
        },
        '/auth': {
          target: `http://localhost:${env.PORT || 3000}`,
          changeOrigin: true,
        },
      },
    },
  }
})