import { useRef, useMemo } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useTexture, Float, RoundedBox } from "@react-three/drei";
import { EffectComposer, Bloom, DepthOfField, Vignette, ChromaticAberration } from "@react-three/postprocessing";
import { BlendFunction } from "postprocessing";
import * as THREE from "three";

function FoodObject({ textureUrl, scale = 1 }) {
  const texture = useTexture(textureUrl);
  texture.colorSpace = THREE.SRGBColorSpace;

  return (
    <RoundedBox args={[2 * scale, 2 * scale, 0.3 * scale]} radius={0.05 * scale} smoothness={4}>
      <meshPhysicalMaterial
        map={texture}
        roughness={0.1}
        metalness={0.3}
        clearcoat={0.8}
        clearcoatRoughness={0.2}
      />
    </RoundedBox>
  );
}

function FloatingFood({
  textureUrl,
  position = [0, 0, 0],
  scale = 1,
  speed = 1,
}) {
  const groupRef = useRef();

  useFrame((state) => {
    if (groupRef.current) {
      const t = state.clock.elapsedTime * speed;
      // Smooth anti-gravity rotation
      groupRef.current.rotation.y = t * 0.3;
      groupRef.current.rotation.x = Math.sin(t * 0.5) * 0.2;
      groupRef.current.rotation.z = Math.cos(t * 0.4) * 0.15;
      
      // Slight breathing scale effect
      const breathe = 1 + Math.sin(t * 1.5) * 0.03;
      groupRef.current.scale.setScalar(scale * breathe);
    }
  });

  return (
    <Float speed={speed * 2} rotationIntensity={0.2} floatIntensity={1.5}>
      <group ref={groupRef} position={position}>
        <FoodObject textureUrl={textureUrl} scale={1} />
      </group>
    </Float>
  );
}

function OrbitingFood({ textureUrl, radius = 3, speed = 1, size = 0.5, offset = 0 }) {
  const groupRef = useRef();

  useFrame((state) => {
    if (groupRef.current) {
      const t = (state.clock.elapsedTime * speed) + offset;
      
      // Orbital movement
      groupRef.current.position.x = Math.cos(t) * radius;
      groupRef.current.position.z = Math.sin(t) * radius;
      groupRef.current.position.y = Math.sin(t * 1.2) * 0.8;
      
      // Self rotation
      groupRef.current.rotation.y = t * 1.5;
      groupRef.current.rotation.x = Math.sin(t * 0.8) * 0.5;

      // Slight breathing scale effect
      const breathe = 1 + Math.sin(state.clock.elapsedTime * 2) * 0.04;
      groupRef.current.scale.setScalar(size * breathe);
    }
  });

  return (
    <group ref={groupRef}>
      <FoodObject textureUrl={textureUrl} scale={1} />
    </group>
  );
}

function Particles({ count = 300 }) {
  const { sizes, positions, colors } = useMemo(() => {
    const positions = new Float32Array(count * 3);
    const sizes = new Float32Array(count);
    const colors = new Float32Array(count * 3);
    
    const colorOptions = [
      new THREE.Color("#d97706"), // amber/spices
      new THREE.Color("#fcd34d"), // light dust
      new THREE.Color("#78350f"), // dark seeds
    ];

    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 15;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 15;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 15;
      sizes[i] = Math.random() * 0.15 + 0.02;
      
      const color = colorOptions[Math.floor(Math.random() * colorOptions.length)];
      colors[i * 3] = color.r;
      colors[i * 3 + 1] = color.g;
      colors[i * 3 + 2] = color.b;
    }
    return { positions, sizes, colors };
  }, [count]);

  const pointsRef = useRef();

  useFrame((state) => {
    if (pointsRef.current) {
      const positionsAttr = pointsRef.current.geometry.attributes.position;
      const positionsArray = positionsAttr.array;
      for (let i = 0; i < count; i++) {
        // Slow rising floating effect
        positionsArray[i * 3 + 1] += Math.sin(state.clock.elapsedTime * 0.5 + i) * 0.003 + 0.005;
        // Subtle drift
        positionsArray[i * 3] += Math.cos(state.clock.elapsedTime * 0.3 + i) * 0.002;
        
        // Wrap around
        if (positionsArray[i * 3 + 1] > 7.5) positionsArray[i * 3 + 1] = -7.5;
      }
      positionsAttr.needsUpdate = true;
    }
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" count={count} array={positions} itemSize={3} />
        <bufferAttribute attach="attributes-color" count={count} array={colors} itemSize={3} />
      </bufferGeometry>
      <pointsMaterial 
        size={0.06} 
        vertexColors 
        transparent 
        opacity={0.8} 
        sizeAttenuation 
        depthWrite={false}
      />
    </points>
  );
}

function CinematicLights() {
  return (
    <>
      <ambientLight intensity={0.15} />
      
      {/* Key Light (Warm, from top right) */}
      <spotLight
        position={[4, 6, 4]}
        angle={0.6}
        penumbra={0.8}
        intensity={3}
        color="#fff1f2"
        castShadow
      />
      
      {/* Rim Light 1 (Orange/Warm, from behind left) for depth */}
      <spotLight
        position={[-6, 2, -5]}
        angle={0.5}
        penumbra={1}
        intensity={6}
        color="#ea580c"
      />
      
      {/* Rim Light 2 (Darker amber, from behind right) */}
      <spotLight
        position={[5, -2, -6]}
        angle={0.8}
        penumbra={1}
        intensity={5}
        color="#b45309"
      />
      
      {/* Fill Light (Soft cool/neutral light for contrast) */}
      <pointLight position={[0, -2, 5]} intensity={0.4} color="#f8fafc" />
    </>
  );
}

function ParallaxCamera() {
  const { camera, pointer } = useThree();

  useFrame((state) => {
    // Combine automatic drift with pointer movement for smooth parallax
    const t = state.clock.elapsedTime * 0.1;
    const targetX = Math.sin(t) * 0.5 + (pointer.x * 0.5);
    const targetY = Math.cos(t * 0.7) * 0.3 + (pointer.y * 0.5);
    
    camera.position.x += (targetX - camera.position.x) * 0.05;
    camera.position.y += (targetY - camera.position.y) * 0.05;
    camera.lookAt(0, 0, 0);
  });

  return null;
}

function PostFX() {
  return (
    <EffectComposer disableNormalPass>
      <Bloom 
        intensity={1.2} 
        luminanceThreshold={0.5} 
        luminanceSmoothing={0.9} 
        mipmapBlur 
      />
      <DepthOfField 
        focusDistance={0.01} 
        focalLength={0.03} 
        bokehScale={4} 
      />
      <Vignette eskil={false} offset={0.3} darkness={0.6} />
      <ChromaticAberration blendFunction={BlendFunction.NORMAL} offset={[0.0015, 0.0015]} />
    </EffectComposer>
  );
}

const sceneConfigs = {
  1: { main: "pic1", orbit1: "pic2", orbit2: "pic3" },
  2: { main: "pic3", orbit1: "pic1", orbit2: "pic2" },
  3: { main: "pic2", orbit1: "pic3", orbit2: "pic1" }
};

export default function AntiGravityScene({ scene = 1, className = "" }) {
  // Add some fallback handling if an invalid scene number is provided
  const config = sceneConfigs[scene] || sceneConfigs[1];
  const baseUrl = "/images";

  const textures = {
    pic1: `${baseUrl}/pic1.jpeg`,
    pic2: `${baseUrl}/pic2.jpeg`,
    pic3: `${baseUrl}/pic3.jpeg`
  };

  return (
    <div className={`w-full h-screen bg-black ${className}`}>
      <Canvas shadows camera={{ position: [0, 0, 6], fov: 45 }}>
        <color attach="background" args={["#050505"]} />
        <fog attach="fog" args={["#050505", 5, 18]} />
        
        <CinematicLights />
        <ParallaxCamera />
        
        {/* Main Center Object */}
        <FloatingFood 
          textureUrl={textures[config.main]} 
          position={[0, 0, 0]} 
          scale={1.4} 
          speed={0.4} 
        />
        
        {/* Orbiting Objects */}
        <OrbitingFood 
          textureUrl={textures[config.orbit1]} 
          radius={3.5} 
          speed={0.3} 
          size={0.6} 
          offset={0} 
        />
        <OrbitingFood 
          textureUrl={textures[config.orbit2]} 
          radius={4.5} 
          speed={-0.2} 
          size={0.45} 
          offset={Math.PI} 
        />
        
        <Particles count={400} />
        
        <PostFX />
      </Canvas>
    </div>
  );
}