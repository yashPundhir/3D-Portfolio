import { Canvas, useFrame } from "@react-three/fiber";
import { Stars, Line } from "@react-three/drei";
import { useRef } from "react";

import FloatingCore from "./FloatingCore";
import SectionNode from "./SectionNode";

function OrbitRing() {
  const ringRef = useRef();

  useFrame(() => {
    ringRef.current.rotation.z += 0.0015;
  });

  const positions = {
    skills: [0, 3, 0],

    projects: [2.85, 0.93, 0],

    contact: [1.76, -2.43, 0],

    education: [-1.76, -2.43, 0],

    experience: [-2.85, 0.93, 0],
  };

  return (
    <group ref={ringRef}>
      {/* CONNECTIONS */}

      <Line points={[positions.skills, positions.projects]} color="#f59e0b" />

      <Line points={[positions.projects, positions.contact]} color="#f59e0b" />

      <Line points={[positions.contact, positions.education]} color="#f59e0b" />

      <Line
        points={[positions.education, positions.experience]}
        color="#f59e0b"
      />

      <Line points={[positions.experience, positions.skills]} color="#f59e0b" />

      {/* NODES */}

      <SectionNode
        position={positions.skills}
        section="skills"
        label="Skills"
      />

      <SectionNode
        position={positions.projects}
        section="projects"
        label="Projects"
      />

      <SectionNode
        position={positions.contact}
        section="contact"
        label="Contact"
      />

      <SectionNode
        position={positions.education}
        section="education"
        label="Education"
      />

      <SectionNode
        position={positions.experience}
        section="experience"
        label="Experience"
      />
    </group>
  );
}

export default function Scene3D() {
  return (
    <Canvas
      camera={{
        position: [0, 0, 8],
        fov: 50,
      }}
    >
      <ambientLight intensity={1.5} />

      <pointLight position={[5, 5, 5]} intensity={20} />

      <Stars radius={100} depth={50} count={3000} factor={4} />

      <mesh position={[0, 0, -0.2]}>
        <sphereGeometry args={[1.5, 32, 32]} />

        <meshBasicMaterial color="#f59e0b" transparent opacity={0.08} />
      </mesh>

      <FloatingCore />

      <OrbitRing />
    </Canvas>
  );
}
