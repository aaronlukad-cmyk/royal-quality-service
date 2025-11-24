'use client'

import { Canvas } from '@react-three/fiber'
import { useTexture } from '@react-three/drei'
import { Suspense } from 'react'
import * as THREE from 'three'

function FlagSphere({ countryCode }: { countryCode: string }) {
  const flagUrls: Record<string, string> = {
    DE: 'https://flagcdn.com/w1280/de.png',
    GB: 'https://flagcdn.com/w1280/gb.png',
    IT: 'https://flagcdn.com/w1280/it.png',
    ES: 'https://flagcdn.com/w1280/es.png',
  }

  const texture = useTexture(flagUrls[countryCode] || flagUrls.DE)
  
  texture.wrapS = THREE.RepeatWrapping
  texture.wrapT = THREE.RepeatWrapping
  texture.colorSpace = THREE.SRGBColorSpace
  texture.minFilter = THREE.LinearFilter
  texture.magFilter = THREE.LinearFilter
  texture.repeat.set(1, 1)
  texture.offset.set(0, 0)
  texture.center.set(0.5, 0.5)
  texture.rotation = 0

  return (
    <mesh rotation={[0, Math.PI * 0.25, 0]}>
      <sphereGeometry args={[1, 128, 128]} />
      <meshPhongMaterial
        map={texture}
        shininess={80}
        specular="#ffffff"
        side={THREE.FrontSide}
      />
    </mesh>
  )
}

export function FlagSphereComponent({ countryCode }: { countryCode: string }) {
  return (
    <div className="w-8 h-8">
      <Canvas 
        camera={{ position: [0, 0, 2.5], fov: 50 }}
        gl={{ 
          antialias: true,
          toneMapping: THREE.NoToneMapping,
          outputColorSpace: THREE.SRGBColorSpace
        }}
      >
        <Suspense fallback={null}>
          <ambientLight intensity={1.8} />
          <directionalLight position={[2, 2, 5]} intensity={2.8} color="#ffffff" />
          <pointLight position={[-2, 1, 3]} intensity={1.2} />
          <FlagSphere countryCode={countryCode} />
        </Suspense>
      </Canvas>
    </div>
  )
}
