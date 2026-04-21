/**
 * 不周山3D场景组件
 * 使用 React Three Fiber 渲染不周山天柱场景
 * 实现垂直游历交互：鼠标滚轮控制镜头上下移动
 */
import React, { useRef, useEffect, useState } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { 
  OrbitControls, 
  Stars, 
  Fog 
} from '@react-three/drei'
import { gsap } from 'gsap'
// 导入配置常量
import { 
  RENDERER_CONFIG, 
  CAMERA_CONFIG, 
  BUZHOUSHAN_CONFIG,
  COLORS 
} from '@config/constants'

/**
 * 不周山天柱模型组件
 * 渲染核心山体几何体
 */
function MountainPillar() {
  const meshRef = useRef()
  
  /**
   * 每帧更新回调
   * 可用于添加微妙的动画效果（如云雾飘动）
   */
  useFrame((state) => {
    if (meshRef.current) {
      // 添加轻微的旋转动画，增强生动感
      meshRef.current.rotation.y = state.clock.elapsedTime * 0.02
    }
  })

  return (
    <mesh ref={meshRef} position={[0, 0, 0]}>
      {/* 
        圆柱几何体作为山的基础形状
        args: [半径, 半径, 高度, 旋转分段, 高度分段]
      */}
      <cylinderGeometry 
        args={[
          BUZHOUSHAN_CONFIG.BASE_RADIUS,
          BUZHOUSHAN_CONFIG.BASE_RADIUS * 1.5,
          BUZHOUSHAN_CONFIG.BASE_HEIGHT,
          BUZHOUSHAN_CONFIG.RADIAL_SEGMENTS,
          BUZHOUSHAN_CONFIG.HEIGHT_SEGMENTS
        ]} 
      />
      {/* 山体材质：使用石青色，带有一些粗糙感 */}
      <meshStandardMaterial 
        color={COLORS.STONE[500]}
        roughness={0.8}
        metalness={0.2}
      />
    </mesh>
  )
}

/**
 * 星空背景组件
 * 营造上古神话氛围
 */
function StarField() {
  return (
    <Stars
      radius={500}        // 星空半径
      depth={50}          // 深度
      count={5000}        // 星星数量
      factor={4}          // 大小因子
      saturation={0.5}    // 饱和度
      fade                // 渐变效果
    />
  )
}

/**
 * 场景雾气效果
 * 增强深度感和神秘感
 */
function SceneFog() {
  return (
    <fog 
      attach="fog" 
      args={[COLORS.INK[900], 50, 300]}  // [颜色, 近处, 远处]
    />
  )
}

/**
 * 相机控制器组件
 * 处理滚轮交互，控制镜头垂直移动
 */
function CameraController() {
  const { camera } = useThree()
  const controlsRef = useRef()
  // 当前目标高度
  const [targetY, setTargetY] = useState(0)
  // 当前实际高度（用于平滑插值）
  const currentY = useRef(0)

  /**
   * 监听鼠标滚轮事件
   * 更新目标高度，限制在有效范围内
   */
  useEffect(() => {
    const handleWheel = (e) => {
      // 阻止默认滚动行为
      e.preventDefault()
      
      // 根据滚轮方向和灵敏度计算新位置
      const delta = e.deltaY * BUZHOUSHAN_CONFIG.SCROLL_SENSITIVITY * 0.01
      
      setTargetY(prev => {
        const newY = prev - delta
        // 限制在游历范围内
        return Math.max(
          BUZHOUSHAN_CONFIG.TRAVEL_RANGE.MIN,
          Math.min(BUZHOUSHAN_CONFIG.TRAVEL_RANGE.MAX, newY)
        )
      })
    }

    // 添加滚轮监听
    window.addEventListener('wheel', handleWheel, { passive: false })
    
    return () => {
      window.removeEventListener('wheel', handleWheel)
    }
  }, [])

  /**
   * 每帧更新相机位置
   * 使用阻尼效果实现丝滑移动
   */
  useFrame(() => {
    // 阻尼插值：当前值向目标值平滑过渡
    currentY.current += (targetY - currentY.current) * BUZHOUSHAN_CONFIG.SCROLL_DAMPING
    
    // 更新相机位置
    camera.position.y = currentY.current
    
    // 确保相机始终看向山体中心
    camera.lookAt(0, currentY.current * 0.3, 0)
  })

  return (
    <OrbitControls
      ref={controlsRef}
      enableZoom={false}        // 禁用缩放（使用滚轮控制高度代替）
      enableRotate={false}      // 禁用旋转（保持垂直视角）
      enablePan={false}         // 禁用平移
      minPolarAngle={Math.PI / 2}   // 限制垂直角度
      maxPolarAngle={Math.PI / 2}
    />
  )
}

/**
 * 不周山场景主组件
 * 配置 Canvas 渲染器和场景内容
 */
function BuzhoushanScene() {
  return (
    <Canvas
      // 相机初始配置
      camera={{
        fov: CAMERA_CONFIG.FOV,
        near: CAMERA_CONFIG.NEAR,
        far: CAMERA_CONFIG.FAR,
        position: CAMERA_CONFIG.INITIAL_POSITION,
      }}
      // 渲染器配置
      gl={{
        antialias: RENDERER_CONFIG.ANTIALIAS,
        alpha: RENDERER_CONFIG.ALPHA,
        pixelRatio: RENDERER_CONFIG.PIXEL_RATIO,
      }}
      // 场景背景色：墨黑
      style={{ background: '#0a0a0a' }}
    >
      {/* 环境光：提供基础照明 */}
      <ambientLight intensity={0.3} />
      
      {/* 定向光：模拟月光/天光 */}
      <directionalLight 
        position={[10, 50, 20]} 
        intensity={0.8}
        color={COLORS.GOLD[300]}
        castShadow
      />
      
      {/* 点光源：营造神秘氛围 */}
      <pointLight 
        position={[0, 20, 30]} 
        intensity={0.5}
        color={COLORS.STONE[400]}
        distance={100}
      />

      {/* 场景雾气 */}
      <SceneFog />
      
      {/* 星空背景 */}
      <StarField />
      
      {/* 不周山天柱 */}
      <MountainPillar />
      
      {/* 相机控制器 */}
      <CameraController />
    </Canvas>
  )
}

export default BuzhoushanScene