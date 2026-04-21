/**
 * 自定义 Hook：监听滚动位置
 * 用于获取当前垂直游历位置，触发相关事件
 */
import { useState, useEffect, useRef } from 'react'
import { BUZHOUSHAN_CONFIG } from '@config/constants'

/**
 * 使用滚动位置的 Hook
 * @returns {Object} 包含当前高度和进度百分比
 */
export function useScrollPosition() {
  // 当前高度状态
  const [altitude, setAltitude] = useState(0)
  // 进度百分比（0-100）
  const [progress, setProgress] = useState(0)
  // 使用 ref 存储目标值，避免频繁更新
  const targetAltitude = useRef(0)
  
  useEffect(() => {
    /**
     * 处理滚轮事件
     * 更新目标高度并触发自定义事件
     */
    const handleWheel = (e) => {
      // 阻止默认滚动行为
      e.preventDefault()
      
      // 计算新的目标高度
      const delta = e.deltaY * BUZHOUSHAN_CONFIG.SCROLL_SENSITIVITY * 0.01
      const newAltitude = targetAltitude.current - delta
      
      // 限制在有效范围内
      const clampedAltitude = Math.max(
        BUZHOUSHAN_CONFIG.TRAVEL_RANGE.MIN,
        Math.min(BUZHOUSHAN_CONFIG.TRAVEL_RANGE.MAX, newAltitude)
      )
      
      targetAltitude.current = clampedAltitude
      
      // 更新状态
      setAltitude(clampedAltitude)
      
      // 计算进度百分比
      const range = BUZHOUSHAN_CONFIG.TRAVEL_RANGE.MAX - BUZHOUSHAN_CONFIG.TRAVEL_RANGE.MIN
      const currentProgress = ((clampedAltitude - BUZHOUSHAN_CONFIG.TRAVEL_RANGE.MIN) / range) * 100
      setProgress(currentProgress)
      
      // 触发自定义事件，通知其他组件高度变化
      window.dispatchEvent(new CustomEvent('altitude-change', {
        detail: { altitude: clampedAltitude, progress: currentProgress }
      }))
    }
    
    // 添加滚轮监听
    window.addEventListener('wheel', handleWheel, { passive: false })
    
    // 清理函数
    return () => {
      window.removeEventListener('wheel', handleWheel)
    }
  }, [])
  
  return { altitude, progress }
}

export default useScrollPosition