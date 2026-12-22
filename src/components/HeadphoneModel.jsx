
import { useFrame } from '@react-three/fiber';
import { RoundedBox } from '@react-three/drei';
import { useRef } from 'react';

export default function HeadphoneModel({ color }) {
  const headphone = useRef();

  // Slowly rotate the headphones
  useFrame((state, delta) => {
    if (headphone.current) {
      headphone.current.rotation.y += delta * 0.25;
    }
  });

  return (
    <group ref={headphone} position={[0, 0, 0]}>

      {/* Headband */}
      <mesh position={[0, 0.15, 0]}>
        <torusGeometry args={[0.95, 0.09, 24, 100, Math.PI]} />
        <meshStandardMaterial color={color} metalness={0.7} roughness={0.25} />
      </mesh>

      {/* Left support */}
      <RoundedBox
        args={[0.13, 0.5, 0.15]}
        radius={0.05}
        position={[-0.92, -0.05, 0]}
      >
        <meshStandardMaterial color="#777777" metalness={0.6} />
      </RoundedBox>

      {/* Right support */}
      <RoundedBox
        args={[0.13, 0.5, 0.15]}
        radius={0.05}
        position={[0.92, -0.05, 0]}
      >
        <meshStandardMaterial color="#777777" metalness={0.6} />
      </RoundedBox>

      {/* Left ear cup */}
      <RoundedBox
        args={[0.34, 0.75, 0.72]}
        radius={0.16}
        position={[-1.0, -0.42, 0]}
        smoothness={6}
      >
        <meshStandardMaterial
          color={color}
          metalness={0.4}
          roughness={0.3}
        />
      </RoundedBox>

      {/* Right ear cup */}
      <RoundedBox
        args={[0.34, 0.75, 0.72]}
        radius={0.16}
        position={[1.0, -0.42, 0]}
        smoothness={6}
      >
        <meshStandardMaterial
          color={color}
          metalness={0.4}
          roughness={0.3}
        />
      </RoundedBox>

      {/* Ear cushions */}
      <RoundedBox
        args={[0.12, 0.58, 0.55]}
        radius={0.1}
        position={[-1.2, -0.42, 0]}
      >
        <meshStandardMaterial color="#222222" roughness={0.9} />
      </RoundedBox>

      <RoundedBox
        args={[0.12, 0.58, 0.55]}
        radius={0.1}
        position={[1.2, -0.42, 0]}
      >
        <meshStandardMaterial color="#222222" roughness={0.9} />
      </RoundedBox>

    </group>
  );
}
