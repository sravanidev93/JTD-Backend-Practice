import { defineConfig, loadEnv } from 'vite'

export default defineConfig(({ mode }) => {

  return {
    
    root: 'src',
    server: {
      port: 3000
    },
  }
})