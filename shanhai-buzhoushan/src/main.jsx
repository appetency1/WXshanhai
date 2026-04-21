/**
 * 项目入口文件
 * 负责初始化 React 应用，挂载到 DOM
 */
import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App'
// 导入全局样式文件，包含 Tailwind CSS 和自定义样式
import './index.css'

// 获取根元素并创建 React 根实例
const root = ReactDOM.createRoot(document.getElementById('root'))

// 渲染应用，使用 StrictMode 启用额外的开发检查
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
)