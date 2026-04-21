/**
 * 全局常量配置文件
 * 集中管理所有硬编码的常量、配置项
 * 禁止在组件中直接使用魔法数字或字符串
 */

// ============================================
// 应用基础配置
// ============================================

/**
 * 应用基本信息配置
 */
export const APP_CONFIG = {
  /** 应用标题 */
  TITLE: '山海经·不周山',
  /** 应用版本号 */
  VERSION: '0.1.0',
  /** 应用描述 */
  DESCRIPTION: '沉浸式3D网页体验 - 探索上古神山不周山',
}

// ============================================
// 3D 场景配置
// ============================================

/**
 * Three.js 渲染器配置
 */
export const RENDERER_CONFIG = {
  /** 是否开启抗锯齿 */
  ANTIALIAS: true,
  /** 是否开启透明通道 */
  ALPHA: false,
  /** 像素比限制（避免高DPI设备性能问题） */
  PIXEL_RATIO: Math.min(window.devicePixelRatio, 2),
  /** 是否开启阴影 */
  SHADOWS: true,
  /** 阴影贴图尺寸 */
  SHADOW_MAP_SIZE: 2048,
}

/**
 * 相机配置
 */
export const CAMERA_CONFIG = {
  /** 视野角度（度） */
  FOV: 60,
  /** 近裁剪面 */
  NEAR: 0.1,
  /** 远裁剪面 */
  FAR: 1000,
  /** 初始位置 */
  INITIAL_POSITION: [0, 0, 50],
  /** 最小视距（防止穿模） */
  MIN_DISTANCE: 10,
  /** 最大视距 */
  MAX_DISTANCE: 200,
}

/**
 * 不周山场景特定配置
 */
export const BUZHOUSHAN_CONFIG = {
  /** 山的高度分段数（影响细节程度） */
  HEIGHT_SEGMENTS: 128,
  /** 山的旋转分段数 */
  RADIAL_SEGMENTS: 64,
  /** 基础高度 */
  BASE_HEIGHT: 100,
  /** 基础半径 */
  BASE_RADIUS: 30,
  /** 垂直游历范围（米） */
  TRAVEL_RANGE: {
    MIN: -50,  // 山脚
    MAX: 150,  // 山顶
  },
  /** 滚轮阻尼系数（控制滚动平滑度，值越大越平滑） */
  SCROLL_DAMPING: 0.08,
  /** 滚轮灵敏度 */
  SCROLL_SENSITIVITY: 0.5,
}

// ============================================
// 颜色配置（与 Tailwind 配置保持一致）
// ============================================

/**
 * 新国风主题色彩配置
 * 用于 Three.js 材质和动态样式
 */
export const COLORS = {
  // 墨黑系列
  INK: {
    900: 0x0a0a0a,
    800: 0x141414,
    700: 0x1a1a1a,
    600: 0x2d2d2d,
  },
  // 鎏金系列
  GOLD: {
    500: 0xc9a96e,
    400: 0xd4b87a,
    300: 0xe0c88f,
  },
  // 石青系列
  STONE: {
    500: 0x4a6741,
    400: 0x5a7d52,
    300: 0x6b9363,
  },
  // 功能色
  CINNABAR: 0xc93756,  // 朱砂红
  JADE: 0x6b8e6b,      // 玉色
}

// ============================================
// 动画配置
// ============================================

/**
 * GSAP 动画默认配置
 */
export const ANIMATION_CONFIG = {
  /** 默认动画时长（秒） */
  DEFAULT_DURATION: 0.6,
  /** 默认缓动函数 */
  DEFAULT_EASE: 'power2.out',
  /** 快速动画时长 */
  FAST_DURATION: 0.3,
  /** 慢速动画时长 */
  SLOW_DURATION: 1.2,
}

// ============================================
// UI 配置
// ============================================

/**
 * UI 面板配置
 */
export const UI_CONFIG = {
  /** 面板动画时长（毫秒） */
  PANEL_ANIMATION_DURATION: 300,
  /** 提示显示时长（毫秒） */
  TOAST_DURATION: 3000,
  /** 安全区域边距（像素） */
  SAFE_AREA_MARGIN: 40,
}

// ============================================
// 性能配置
// ============================================

/**
 * 性能优化配置
 */
export const PERFORMANCE_CONFIG = {
  /** 目标帧率 */
  TARGET_FPS: 60,
  /** 降级渲染阈值（FPS低于此值启用简化渲染） */
  DEGRADE_THRESHOLD: 30,
  /** 远景渲染距离 */
  FAR_RENDER_DISTANCE: 500,
  /** 近景高精度距离 */
  NEAR_RENDER_DISTANCE: 100,
}