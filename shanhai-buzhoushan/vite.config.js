import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

/**
 * Vite 配置文件
 * 配置 React 插件和路径别名，方便项目模块引用
 */
export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      // 配置路径别名，简化模块导入路径
      '@': '/src',
      '@components': '/src/components',
      '@scenes': '/src/scenes',
      '@hooks': '/src/hooks',
      '@utils': '/src/utils',
      '@assets': '/src/assets',
      '@config': '/src/config'
    }
  },
  // 开发服务器配置
  server: {
    port: 3000,
    open: true
  }
})