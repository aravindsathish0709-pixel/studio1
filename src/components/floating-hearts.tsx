"use client";

import * as THREE from 'three'
import { useRef, useState, useMemo } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Points, PointMaterial } from '@react-three/drei'

export default function FloatingHearts() {
  return (
    <div className="fixed inset-0 z-0 pointer-events-none">
      <Canvas camera={{ position: [0, 0, 1] }}>
        <Stars />
      </Canvas>
    </div>
  )
}

function Stars(props) {
  const ref = useRef<THREE.Points>(null!)
  const [sphere] = useState(() => {
    // Create a sphere of points
    const points = []
    const radius = 1.5
    const numPoints = 5000
    for (let i = 0; i < numPoints; i++) {
      const u = Math.random()
      const v = Math.random()
      const theta = 2 * Math.PI * u
      const phi = Math.acos(2 * v - 1)
      const x = radius * Math.sin(phi) * Math.cos(theta)
      const y = radius * Math.sin(phi) * Math.sin(theta)
      const z = radius * Math.cos(phi)
      points.push(x, y, z)
    }
    return new Float32Array(points)
  })

  useFrame((state, delta) => {
    if (ref.current) {
      ref.current.rotation.x -= delta / 25
      ref.current.rotation.y -= delta / 20
    }
  })

  const heartTexture = useMemo(() => {
    const canvas = document.createElement('canvas')
    const context = canvas.getContext('2d')!
    canvas.width = 64
    canvas.height = 64
    
    context.fillStyle = 'white'
    context.shadowColor = 'rgba(255,215,0, 0.7)';
    context.shadowBlur = 10;
    
    context.beginPath();
    const x = 32, y = 24;
    context.moveTo(x, y + 15);
    context.bezierCurveTo(x + 10, y, x + 30, y, x + 30, y + 15);
    context.bezierCurveTo(x + 30, y + 30, x, y + 25, x, y + 40);
    context.bezierCurveTo(x, y + 25, x - 30, y + 30, x - 30, y + 15);
    context.bezierCurveTo(x - 30, y, x - 10, y, x, y + 15);
    context.closePath();
    context.fill();

    return new THREE.CanvasTexture(canvas);
  }, []);


  return (
    <group rotation={[0, 0, Math.PI / 1.25]}>
      <Points ref={ref} positions={sphere} stride={3} frustumCulled={false} {...props}>
        <PointMaterial
          transparent
          color="hsl(var(--primary))"
          size={0.03}
          sizeAttenuation={true}
          depthWrite={false}
          map={heartTexture}
          opacity={0.8}
        />
      </Points>
    </group>
  )
}
