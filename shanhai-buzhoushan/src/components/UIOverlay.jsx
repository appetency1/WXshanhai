/**
 * UI 覆盖层组件
 * 显示在3D场景之上的用户界面
 * 包含标题、导航提示、信息面板等
 */
import React, { useState, useEffect } from 'react'
import { gsap } from 'gsap'
import { UI_CONFIG } from '@config/constants'

/**
 * 标题组件
 * 显示项目名称和副标题
 */
function Title() {
  return (
    <div className="absolute top-8 left-8 pointer-events-auto">
      {/* 主标题：使用鎏金渐变效果 */}
      <h1 className="text-4xl font-serif-cn font-bold text-gold-gradient mb-2">
        山海经·不周山
      </h1>
      {/* 副标题 */}
      <p className="text-stone-400 text-sm tracking-widest">
        上古神山 · 天柱遗踪
      </p>
    </div>
  )
}

/**
 * 导航提示组件
 * 显示交互操作说明
 */
function NavigationHint() {
  const [visible, setVisible] = useState(true)

  useEffect(() => {
    // 5秒后自动淡出提示
    const timer = setTimeout(() => {
      gsap.to('.nav-hint', {
        opacity: 0,
        y: 20,
        duration: 0.8,
        ease: 'power2.in',
        onComplete: () => setVisible(false)
      })
    }, 5000)

    return () => clearTimeout(timer)
  }, [])

  if (!visible) return null

  return (
    <div className="nav-hint absolute bottom-12 left-1/2 -translate-x-1/2 pointer-events-auto">
      <div className="glass-panel px-8 py-4 rounded-full text-center">
        <p className="text-gold-400 text-sm mb-1">
          滚动鼠标滚轮探索不周山
        </p>
        <p className="text-stone-500 text-xs">
          从上古山脚至天际云端
        </p>
      </div>
    </div>
  )
}

/**
 * 高度指示器组件
 * 显示当前所处高度位置
 */
function AltitudeIndicator() {
  const [altitude, setAltitude] = useState(0)

  useEffect(() => {
    // 监听相机高度变化（通过自定义事件）
    const handleAltitudeChange = (e) => {
      setAltitude(Math.round(e.detail.altitude))
    }
    
    window.addEventListener('altitude-change', handleAltitudeChange)
    return () => window.removeEventListener('altitude-change', handleAltitudeChange)
  }, [])

  return (
    <div className="absolute right-8 top-1/2 -translate-y-1/2 pointer-events-auto">
      <div className="glass-panel px-4 py-6 rounded-2xl">
        {/* 高度数值显示 */}
        <div className="text-center mb-4">
          <span className="text-3xl font-bold text-gold-400">{altitude}</span>
          <span className="text-stone-500 text-sm ml-1">米</span>
        </div>
        
        {/* 垂直进度条 */}
        <div className="w-2 h-32 bg-ink-700 rounded-full mx-auto relative overflow-hidden">
          <div 
            className="absolute bottom-0 left-0 w-full bg-gradient-to-t from-stone-500 to-gold-400 rounded-full transition-all duration-300"
            style={{ height: `${Math.max(0, Math.min(100, (altitude + 50) / 2))}%` }}
          />
        </div>
        
        {/* 标签 */}
        <div className="mt-4 text-center">
          <span className="text-xs text-stone-500">海拔</span>
        </div>
      </div>
    </div>
  )
}

/**
 * 信息面板组件
 * 可展开的详细信息面板
 */
function InfoPanel() {
  const [isOpen, setIsOpen] = useState(false)

  const togglePanel = () => {
    setIsOpen(!isOpen)
    // 使用 GSAP 动画展开/收起面板
    gsap.to('.info-panel-content', {
      height: isOpen ? 0 : 'auto',
      opacity: isOpen ? 0 : 1,
      duration: ANIMATION_CONFIG.DEFAULT_DURATION,
      ease: ANIMATION_CONFIG.DEFAULT_EASE
    })
  }

  return (
    <div className="absolute bottom-8 left-8 pointer-events-auto">
      {/* 触发按钮 */}
      <button 
        onClick={togglePanel}
        className="glass-panel px-6 py-3 rounded-full flex items-center gap-2 hover:bg-ink-800 transition-colors"
      >
        <span className="text-gold-400 text-sm">关于不周山</span>
        <svg 
          className={`w-4 h-4 text-gold-400 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}
          fill="none" 
          viewBox="0 0 24 24" 
          stroke="currentColor"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>
      
      {/* 面板内容 */}
      <div className="info-panel-content overflow-hidden h-0 opacity-0 mt-4">
        <div className="glass-panel p-6 rounded-2xl max-w-md">
          <h3 className="text-gold-400 font-serif-cn text-lg mb-3">
            不周山传说
          </h3>
          <p className="text-stone-300 text-sm leading-relaxed">
            不周山，上古神话中的天柱，位于西北海之外，大荒之隅。
            据《山海经》记载，此山"有山而不合，名曰不周"，
            是支撑天地的八根柱子之一。
          </p>
          <p className="text-stone-300 text-sm leading-relaxed mt-3">
            相传共工与颛顼争帝，怒触不周山，导致天柱折断，
            天倾西北，地不满东南，从此日月星辰移位，江河东流。
          </p>
        </div>
      </div>
    </div>
  )
}

/**
 * UI 覆盖层主组件
 * 组合所有 UI 元素
 */
function UIOverlay() {
  return (
    <div className="w-full h-full">
      {/* 左上角标题 */}
      <Title />
      
      {/* 底部中央导航提示 */}
      <NavigationHint />
      
      {/* 右侧高度指示器 */}
      <AltitudeIndicator />
      
      {/* 左下角信息面板 */}
      <InfoPanel />
    </div>
  )
}

export default UIOverlay