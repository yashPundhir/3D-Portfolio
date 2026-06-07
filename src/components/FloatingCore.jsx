import { useRef } from "react";
import { useFrame } from "@react-three/fiber";

export default function FloatingCore() {
  const meshRef = useRef();

  useFrame((state) => {
    meshRef.current.rotation.y += 0.004;

    meshRef.current.position.y = Math.sin(state.clock.elapsedTime) * 0.15;
  });

  return (
    <mesh ref={meshRef}>
      <sphereGeometry args={[1, 64, 64]} />

      <meshStandardMaterial
        wireframe
        color="#f59e0b"
        emissive="#f59e0b"
        emissiveIntensity={1}
      />
    </mesh>
  );
}
