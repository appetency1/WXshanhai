/**
 * 应用主组件
 * 负责整体布局管理和场景渲染
 */
import React, { useEffect } from 'react'
// 导入不周山3D场景组件
import BuzhoushanScene from '@scenes/BuzhoushanScene'
// 导入UI覆盖层组件
import UIOverlay from '@components/UIOverlay'
// 导入全局配置常量
import { APP_CONFIG } from '@config/constants'

/**
 * 主应用组件
 * 管理应用生命周期和全局状态
 */
function App() {
  /**
   * 组件挂载时执行初始化
   * 设置页面标题，禁止右键菜单（增强沉浸感）
   */
  useEffect(() => {
    // 设置页面标题
    document.title = APP_CONFIG.TITLE
    
    // 禁止右键菜单，避免破坏沉浸体验
    const handleContextMenu = (e) => {
      e.preventDefault()
    }
    document.addEventListener('contextmenu', handleContextMenu)
    
    // 组件卸载时清理事件监听
    return () => {
      document.removeEventListener('contextmenu', handleContextMenu)
    }
  }, [])

  return (
    // 主容器：全屏相对定位，作为3D场景和UI的父容器
    <div className="relative w-full h-full overflow-hidden bg-ink-900">
      {/* 
        3D场景层
        使用 absolute 定位覆盖整个视口
        z-index: 0 确保在最底层
      */}
      <div className="absolute inset-0 z-0">
        <BuzhoushanScene />
      </div>
      
      {/* 
        UI覆盖层
        位于3D场景之上，显示交互控件和信息面板
        z-index: 10 确保在场景之上
        pointer-events-none 允许点击穿透到3D场景
      */}
      <div className="absolute inset-0 z-10 pointer-events-none">
        <UIOverlay />
      </div>
    </div>
  )
}

export default App