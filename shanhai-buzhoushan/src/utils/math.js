/**
 * 数学工具函数库
 * 提供3D场景和动画中常用的数学计算函数
 */

/**
 * 线性插值函数
 * 在两个值之间进行平滑过渡
 * @param {number} start - 起始值
 * @param {number} end - 结束值
 * @param {number} t - 插值因子（0-1）
 * @returns {number} 插值结果
 */
export function lerp(start, end, t) {
  return start + (end - start) * t
}

/**
 * 限制数值在指定范围内
 * @param {number} value - 输入值
 * @param {number} min - 最小值
 * @param {number} max - 最大值
 * @returns {number} 限制后的值
 */
export function clamp(value, min, max) {
  return Math.max(min, Math.min(max, value))
}

/**
 * 将数值映射到另一个范围
 * @param {number} value - 输入值
 * @param {number} inMin - 输入范围最小值
 * @param {number} inMax - 输入范围最大值
 * @param {number} outMin - 输出范围最小值
 * @param {number} outMax - 输出范围最大值
 * @returns {number} 映射后的值
 */
export function mapRange(value, inMin, inMax, outMin, outMax) {
  return (value - inMin) * (outMax - outMin) / (inMax - inMin) + outMin
}

/**
 * 生成随机数（指定范围）
 * @param {number} min - 最小值
 * @param {number} max - 最大值
 * @returns {number} 随机数
 */
export function randomRange(min, max) {
  return Math.random() * (max - min) + min
}

/**
 * 生成随机整数（指定范围）
 * @param {number} min - 最小值
 * @param {number} max - 最大值
 * @returns {number} 随机整数
 */
export function randomInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min
}

/**
 * 阻尼函数
 * 用于平滑动画，值越大越平滑
 * @param {number} current - 当前值
 * @param {number} target - 目标值
 * @param {number} factor - 阻尼因子（0-1）
 * @returns {number} 阻尼后的值
 */
export function damp(current, target, factor) {
  return current + (target - current) * factor
}

/**
 * 计算两点之间距离
 * @param {Object} p1 - 点1 {x, y, z}
 * @param {Object} p2 - 点2 {x, y, z}
 * @returns {number} 距离
 */
export function distance(p1, p2) {
  const dx = p2.x - p1.x
  const dy = p2.y - p1.y
  const dz = p2.z - p1.z
  return Math.sqrt(dx * dx + dy * dy + dz * dz)
}

/**
 * 缓动函数：easeOutCubic
 * 用于平滑的减速效果
 * @param {number} t - 时间因子（0-1）
 * @returns {number} 缓动后的值
 */
export function easeOutCubic(t) {
  return 1 - Math.pow(1 - t, 3)
}

/**
 * 缓动函数：easeInOutSine
 * 用于平滑的加速减速效果
 * @param {number} t - 时间因子（0-1）
 * @returns {number} 缓动后的值
 */
export function easeInOutSine(t) {
  return -(Math.cos(Math.PI * t) - 1) / 2
}