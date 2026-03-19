"use client"

import { useRef } from "react"
import { Canvas, useFrame } from "@react-three/fiber"
import { Points, PointMaterial } from "@react-three/drei"
import * as THREE from "three"

function StarParticleSystem() {
    const ref = useRef<THREE.Points>(null)

    // Generate random positions using simple array mapping
    const sphere = new Float32Array(500 * 3)
    for (let i = 0; i < 500; i++) {
        // Random point in sphere logic
        const u = Math.random()
        const v = Math.random()
        const theta = u * 2.0 * Math.PI
        const phi = Math.acos(2.0 * v - 1.0)
        const r = Math.cbrt(Math.random()) * 1.5
        const sinPhi = Math.sin(phi)

        sphere[i * 3] = r * sinPhi * Math.cos(theta)
        sphere[i * 3 + 1] = r * sinPhi * Math.sin(theta)
        sphere[i * 3 + 2] = r * Math.cos(phi)
    }

    useFrame((state, delta) => {
        if (ref.current) {
            ref.current.rotation.x -= delta / 10
            ref.current.rotation.y -= delta / 15
        }
    })

    return (
        <group rotation={[0, 0, Math.PI / 4]}>
            <Points ref={ref} positions={sphere} stride={3} frustumCulled={false}>
                <PointMaterial
                    transparent
                    color="#8b5cf6"
                    size={0.005}
                    sizeAttenuation={true}
                    depthWrite={false}
                />
            </Points>
        </group>
    )
}

export function AnimatedBackground() {
    return (
        <div className="fixed inset-0 z-[-1] bg-black">
            <Canvas camera={{ position: [0, 0, 1] }}>
                <StarParticleSystem />
            </Canvas>
            {/* Background gradient glow overlay */}
            <div className="absolute top-0 right-0 -z-10 w-[500px] h-[500px] bg-purple-500/20 rounded-full blur-[120px] mix-blend-screen" />
            <div className="absolute bottom-[-10%] left-[-10%] -z-10 w-[600px] h-[600px] bg-pink-500/10 rounded-full blur-[120px] mix-blend-screen" />
        </div>
    )
}
