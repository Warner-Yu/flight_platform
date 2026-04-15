import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd())
  
  return {
    plugins: [react()],
    base: mode === 'production' ? '/flight_platform/' : '/', // 生产环境使用仓库名，本地开发使用根路径
    server: {
      port: 5173,
      host: '0.0.0.0',
      open: false,
    },
    build: {
      outDir: 'dist',
      sourcemap: true,
    },
  }
})
