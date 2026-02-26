import { Canvas, useFrame, useLoader } from "@react-three/fiber";
import { OrbitControls, Stars } from "@react-three/drei";
import { TextureLoader, DoubleSide } from "three";
import { useRef } from "react";

import earth from "../../assets/textures/earth.jpg";
import mars from "../../assets/textures/mars.jpg";
import jupiter from "../../assets/textures/jupiter.jpg";
import lava from "../../assets/textures/lava.jpg";

function Sphere({ planet }) {
  const meshRef = useRef();

  // 🔥 Unique size based on radius
  const size = 1.8 + planet.radius * 0.05;

  // 🔥 Unique rotation speed based on mass
  const rotationSpeed = 0.001 + planet.mass * 0.00001;

  useFrame(() => {
    if (meshRef.current) {
      meshRef.current.rotation.y += rotationSpeed;
    }
  });

  // 🎯 Select base texture
  let texturePath = earth;

  if (planet.radius > 8) texturePath = jupiter;        // Gas giant
  else if (planet.habitabilityScore > 80) texturePath = earth;
  else if (planet.habitabilityScore < 20) texturePath = lava;
  else texturePath = mars;

  const texture = useLoader(TextureLoader, texturePath);

  return (
    <>
      {/* 🌍 Main Planet */}
      <mesh ref={meshRef}>
        <sphereGeometry args={[size, 128, 128]} />
        <meshStandardMaterial
          map={texture}
          color={`hsl(${planet.discoveryYear % 360}, 70%, 60%)`}
          roughness={0.7}
          metalness={0.1}
        />
      </mesh>

      {/* ✨ Atmosphere Glow */}
      <mesh>
        <sphereGeometry args={[size + 0.2, 128, 128]} />
        <meshBasicMaterial
          color={`hsl(${planet.habitabilityScore * 3}, 100%, 70%)`}
          transparent
          opacity={0.12}
        />
      </mesh>

      {/* 💍 Rings for Gas Giants */}
      {planet.radius > 8 && (
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <ringGeometry args={[size + 0.5, size + 1.3, 64]} />
          <meshBasicMaterial
            color="#aaaaaa"
            side={DoubleSide}
            transparent
            opacity={0.5}
          />
        </mesh>
      )}
    </>
  );
}

function Planet3D({ planet }) {
  return (
    <Canvas style={{ height: "500px" }}>
      {/* 🌌 Star background */}
      <Stars radius={100} depth={50} count={3000} factor={4} />

      {/* 💡 Lighting */}
      <ambientLight intensity={0.4} />
      <directionalLight position={[5, 5, 5]} intensity={1.2} />
      <pointLight position={[-5, -5, -5]} intensity={0.5} />

      <Sphere planet={planet} />

      <OrbitControls enableZoom={true} />
    </Canvas>
  );
}

export default Planet3D;