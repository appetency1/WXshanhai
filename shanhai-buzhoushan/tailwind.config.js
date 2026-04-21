/**
 * Tailwind CSS 配置文件
 * 预设新国风主题色彩：墨黑主色、鎏金强调色、石青辅助色
 */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      // 自定义颜色配置 - 新国风主题
      colors: {
        // 墨黑主色 - 深邃墨色，用于主背景
        ink: {
          900: '#0a0a0a',  // 最深墨色，主背景
          800: '#141414',  // 深墨色，卡片背景
          700: '#1a1a1a',  // 墨色，次级背景
          600: '#2d2d2d',  // 浅墨色，边框
          500: '#3d3d3d',  // 中墨色，分割线
        },
        // 鎏金强调色 - 用于高亮、按钮、重要元素
        gold: {
          500: '#c9a96e',  // 主鎏金色
          400: '#d4b87a',  // 亮鎏金色
          300: '#e0c88f',  // 浅鎏金色
          600: '#b8945f',  // 深鎏金色
        },
        // 石青辅助色 - 用于辅助信息、装饰
        stone: {
          500: '#4a6741',  // 主石青色
          400: '#5a7d52',  // 亮石青色
          300: '#6b9363',  // 浅石青色
          600: '#3d5236',  // 深石青色
        },
        // 传统色彩辅助
        cinnabar: '#c93756',  // 朱砂红，用于警告、错误
        jade: '#6b8e6b',      // 玉色，用于成功状态
      },
      // 自定义字体
      fontFamily: {
        'serif-cn': ['"Noto Serif SC"', '"Source Han Serif SC"', 'serif'],
        'sans-cn': ['"Noto Sans SC"', '"Source Han Sans SC"', 'sans-serif'],
      },
      // 自定义动画
      animation: {
        'fade-in': 'fadeIn 0.5s ease-in-out',
        'slide-up': 'slideUp 0.6s ease-out',
        'glow-pulse': 'glowPulse 2s ease-in-out infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        glowPulse: {
          '0%, 100%': { boxShadow: '0 0 20px rgba(201, 169, 110, 0.3)' },
          '50%': { boxShadow: '0 0 40px rgba(201, 169, 110, 0.6)' },
        },
      },
    },
  },
  plugins: [],
}