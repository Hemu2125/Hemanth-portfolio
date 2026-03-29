import { useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Stars, Float } from "@react-three/drei";

function FloatingShapes() {
  const group = useRef(null);

  const shapes = useMemo(() => {
    return Array.from({ length: 12 }).map(() => ({
      position: [
        (Math.random() - 0.5) * 22,
        (Math.random() - 0.5) * 22,
        (Math.random() - 0.5) * 10 - 5,
      ],
      rotation: [Math.random() * Math.PI, Math.random() * Math.PI, 0],
      scale: Math.random() * 0.5 + 0.2,
      type: Math.floor(Math.random() * 3),
    }));
  }, []);

  useFrame((state) => {
    if (group.current) {
      group.current.rotation.y = state.clock.elapsedTime * 0.04;
      group.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.04) * 0.15;
    }
  });

  return (
    <group ref={group}>
      {shapes.map((shape, i) => (
        <Float
          key={i}
          speed={1.5}
          rotationIntensity={1.5}
          floatIntensity={1.5}
          position={shape.position}
        >
          <mesh rotation={shape.rotation} scale={shape.scale}>
            {shape.type === 0 && <icosahedronGeometry args={[1, 0]} />}
            {shape.type === 1 && <torusGeometry args={[0.8, 0.2, 16, 32]} />}
            {shape.type === 2 && <octahedronGeometry args={[1, 0]} />}
            <meshStandardMaterial
              color={i % 2 === 0 ? "#4f9cf9" : "#7c3aed"}
              wireframe={true}
              emissive={i % 2 === 0 ? "#4f9cf9" : "#7c3aed"}
              emissiveIntensity={0.5}
              transparent
              opacity={0.3}
            />
          </mesh>
        </Float>
      ))}
    </group>
  );
}

export default function ThreeScene() {
  return (
    <div className="absolute inset-0 -z-10 pointer-events-none overflow-hidden">
      <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] rounded-full bg-blue-500/10 blur-[120px]" />
      <div className="absolute bottom-[-20%] right-[-10%] w-[50%] h-[50%] rounded-full bg-purple-600/10 blur-[120px]" />
      <Canvas camera={{ position: [0, 0, 10], fov: 60 }}>
        <ambientLight intensity={0.2} />
        <pointLight position={[10, 10, 10]} intensity={1} color="#4f9cf9" />
        <pointLight position={[-10, -10, -10]} intensity={1} color="#7c3aed" />
        <Stars radius={100} depth={50} count={2500} factor={4} saturation={0} fade speed={1} />
        <FloatingShapes />
      </Canvas>
    </div>
  );
}
