import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server : {
    proxy :{
      '/api' : {
        target : 'http://localhost:3000'
      },
      '/images' : {
        target : 'http://localhost:3000'
      }
    }
  }
})

//that above is aka server proxy configuration, means that any req that starts with api and images , it will be made to the backend