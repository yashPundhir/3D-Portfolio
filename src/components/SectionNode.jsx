import { Text } from "@react-three/drei";
import { useState } from "react";
import { useAtomValue, useSetAtom } from "jotai";

import { activeSectionAtom } from "../store/portfolioStore";

export default function SectionNode({ position, section, label }) {
  const [hovered, setHovered] = useState(false);

  const active = useAtomValue(activeSectionAtom);

  const setSection = useSetAtom(activeSectionAtom);

  const isActive = active === section;

  return (
    <group position={position}>
      <mesh
        scale={isActive ? 1.8 : hovered ? 1.3 : 1}
        onClick={() => setSection(section)}
        onPointerOver={() => {
          document.body.style.cursor = "pointer";
          setHovered(true);
        }}
        onPointerOut={() => {
          document.body.style.cursor = "default";
          setHovered(false);
        }}
      >
        <sphereGeometry args={[0.18]} />

        <meshStandardMaterial
          color="#f59e0b"
          emissive="#f59e0b"
          emissiveIntensity={isActive ? 4 : hovered ? 2 : 0.5}
        />
      </mesh>

      <Text
        position={[0, -0.45, 0]}
        fontSize={0.18}
        color={isActive ? "#f59e0b" : "#e4e4e7"}
        anchorX="center"
      >
        {label}
      </Text>
    </group>
  );
}
