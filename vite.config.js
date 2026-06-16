import { defineConfig } from 'vite'

export default defineConfig({
  server: {
    host: true,
    port: 5181,
    strictPort: true,
    allowedHosts: [
      '0086912559b8896f-47-31-84-74.serveousercontent.com',
      '.serveousercontent.com',
      'all'
    ],
    cors: true
  }
})
