"use client";

import { useMemo, useRef } from "react";
import { Canvas, useFrame, type ThreeElements } from "@react-three/fiber";
import {
  Float,
  Environment,
  Lightformer,
  ContactShadows,
} from "@react-three/drei";
import * as THREE from "three";

/* A polished chrome "Silver Bits" bit — an extruded, bevelled octagon.
   Real WebGL: studio reflections via Lightformers, gentle float, and a
   pointer-reactive tilt. Restrained, Apple-like motion. */

function useBitGeometry() {
  return useMemo(() => {
    const shape = new THREE.Shape();
    const r = 1;
    const sides = 8;
    for (let i = 0; i < sides; i++) {
      const a = (i / sides) * Math.PI * 2 + Math.PI / 8;
      const x = Math.cos(a) * r;
      const y = Math.sin(a) * r;
      if (i === 0) shape.moveTo(x, y);
      else shape.lineTo(x, y);
    }
    shape.closePath();
    const geo = new THREE.ExtrudeGeometry(shape, {
      depth: 0.34,
      bevelEnabled: true,
      bevelThickness: 0.12,
      bevelSize: 0.1,
      bevelSegments: 6,
      curveSegments: 24,
    });
    geo.center();
    geo.computeVertexNormals();
    return geo;
  }, []);
}

function Bit(props: ThreeElements["group"]) {
  const group = useRef<THREE.Group>(null);
  const geo = useBitGeometry();

  useFrame((state, delta) => {
    const g = group.current;
    if (!g) return;
    // continuous slow spin
    g.rotation.y += delta * 0.35;
    // subtle pointer-reactive tilt, spring-eased
    const targetX = -state.pointer.y * 0.35;
    const targetZ = state.pointer.x * 0.2;
    g.rotation.x = THREE.MathUtils.lerp(g.rotation.x, targetX, 0.06);
    g.rotation.z = THREE.MathUtils.lerp(g.rotation.z, targetZ, 0.06);
  });

  return (
    <group {...props}>
      <Float speed={1.4} rotationIntensity={0} floatIntensity={0.9} floatingRange={[-0.12, 0.12]}>
        <group ref={group}>
          <mesh geometry={geo} castShadow>
            <meshStandardMaterial
              color="#f4f6fa"
              metalness={0.95}
              roughness={0.32}
              envMapIntensity={1.9}
            />
          </mesh>
          {/* inset accent ring for brand pop */}
          <mesh position={[0, 0, 0.19]}>
            <torusGeometry args={[0.52, 0.035, 24, 64]} />
            <meshStandardMaterial
              color="#2f5bff"
              metalness={0.6}
              roughness={0.25}
              emissive="#2f5bff"
              emissiveIntensity={0.25}
            />
          </mesh>
        </group>
      </Float>
    </group>
  );
}

export default function Hero3D() {
  return (
    <Canvas
      shadows
      camera={{ position: [0, 0, 5], fov: 38 }}
      gl={{ antialias: true, alpha: true }}
      dpr={[1, 2]}
      style={{ width: "100%", height: "100%" }}
    >
      <ambientLight intensity={0.35} />
      <spotLight
        position={[5, 6, 4]}
        angle={0.4}
        penumbra={0.8}
        intensity={40}
        castShadow
        shadow-mapSize={[1024, 1024]}
      />
      <Bit scale={1.15} />

      <ContactShadows
        position={[0, -1.7, 0]}
        opacity={0.35}
        scale={9}
        blur={2.6}
        far={4}
        color="#0b0d12"
      />

      {/* Studio reflections without external HDR files */}
      <Environment resolution={256}>
        {/* soft circular studio softboxes → graduated silver sheen, no hard block */}
        <Lightformer form="circle" intensity={1.5} position={[0, 1, 6]} scale={6} color="#ffffff" />
        <Lightformer form="circle" intensity={2} position={[-3, 3, 4]} scale={4} color="#ffffff" />
        <Lightformer form="ring" intensity={1.2} position={[4, -2, 3]} scale={4} color="#9db4ff" />
        <Lightformer intensity={0.9} position={[0, -4, 2]} scale={[8, 2, 1]} color="#dfe4ec" />
      </Environment>
    </Canvas>
  );
}
