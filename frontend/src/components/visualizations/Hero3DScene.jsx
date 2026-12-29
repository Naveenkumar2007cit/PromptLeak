import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float } from "@react-three/drei";

function SecurityCore() {
  const outerRef = useRef();
  const innerRef = useRef();
  const ringRef = useRef();

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();
    if (outerRef.current) {
      outerRef.current.rotation.y += delta * 0.18;
      outerRef.current.rotation.x = Math.sin(t * 0.3) * 0.12;
    }
    if (innerRef.current) {
      innerRef.current.rotation.y -= delta * 0.25;
    }
    if (ringRef.current) {
      ringRef.current.rotation.z += delta * 0.22;
    }
    // Subtle mouse-responsive camera movement
    state.camera.position.x += (state.pointer.x * 0.45 - state.camera.position.x) * 0.04;
    state.camera.position.y += (state.pointer.y * 0.35 - state.camera.position.y) * 0.04;
    state.camera.lookAt(0, 0, 0);
  });

  return (
    <group>
      <Float speed={1.4} rotationIntensity={0.2} floatIntensity={0.35}>
        {/* Outer geometric shield */}
        <mesh ref={outerRef}>
          <icosahedronGeometry args={[1.45, 1]} />
          <meshStandardMaterial
            color="#38D9F5"
            wireframe
            transparent
            opacity={0.35}
          />
        </mesh>

        {/* Protected inner data core */}
        <mesh ref={innerRef}>
          <octahedronGeometry args={[0.72, 0]} />
          <meshStandardMaterial
            color="#14B8A6"
            emissive="#14B8A6"
            emissiveIntensity={0.35}
            roughness={0.25}
            metalness={0.8}
          />
        </mesh>
      </Float>

      {/* Orbital data stream ring */}
      <mesh ref={ringRef} rotation={[Math.PI / 3, 0.2, 0]}>
        <torusGeometry args={[2.05, 0.015, 12, 64]} />
        <meshBasicMaterial color="#5685C7" transparent opacity={0.45} />
      </mesh>

      {/* Intercepted threat node */}
      <mesh position={[1.85, 0.65, -0.3]}>
        <sphereGeometry args={[0.075, 16, 16]} />
        <meshBasicMaterial color="#EF4444" />
      </mesh>

      {/* Safe agent node */}
      <mesh position={[-1.75, -0.55, 0.4]}>
        <sphereGeometry args={[0.065, 16, 16]} />
        <meshBasicMaterial color="#38D9F5" />
      </mesh>
    </group>
  );
}

export default function Hero3DScene() {
  return (
    <div
      style={{
        width: "100%",
        height: "380px",
        borderRadius: "var(--radius-lg)",
        border: "1px solid var(--border-subtle)",
        background:
          "radial-gradient(circle at 50% 50%, rgba(56, 217, 245, 0.07), rgba(8, 11, 16, 0.95) 70%)",
        overflow: "hidden",
      }}
      aria-label="Interactive 3D cybersecurity core visualization"
    >
      <Canvas camera={{ position: [0, 0, 4.6], fov: 45 }} dpr={[1, 1.5]}>
        <ambientLight intensity={0.6} />
        <pointLight position={[4, 4, 4]} intensity={1.2} color="#38D9F5" />
        <pointLight position={[-4, -3, 2]} intensity={0.7} color="#14B8A6" />
        <SecurityCore />
      </Canvas>
    </div>
  );
}
