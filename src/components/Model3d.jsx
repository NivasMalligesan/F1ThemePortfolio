import React, { Suspense, useRef, useState, useEffect } from "react";
import * as THREE from "three";
import { Canvas, useFrame } from "@react-three/fiber";
import { useGLTF, Environment } from "@react-three/drei";

const ModelLoader = () => (
  <div className="w-full h-full flex items-center justify-center">
    <div className="text-center">
      <div className="w-12 h-12 border-4 border-red-600 border-t-transparent rounded-full mx-auto mb-4 animate-spin" />
      <p className="text-red-400 font-mono tracking-widest text-sm">LOADING MODEL...</p>
    </div>
  </div>
);

function Model({ onLoad }) {
  const { scene } = useGLTF("/model.glb");
  const modelRef = useRef();
  const hasCalledOnLoad = useRef(false);

  // ✅ FIX: Only call onLoad once
  useEffect(() => {
    if (scene && onLoad && !hasCalledOnLoad.current) {
      hasCalledOnLoad.current = true;
      onLoad();
    }
  }, [scene, onLoad]);

  useFrame((state) => {
    if (!modelRef.current) return;
    const time = state.clock.elapsedTime;
    // ✅ FIX: Reduced vibration math to minimum
    const engineVibe = Math.sin(time * 15) * 0.015;
    const exhaustPulse = Math.sin(time * 25) * 0.01;
    const angle4oclock = Math.PI * 2.1;
    modelRef.current.position.set(-0.6, 0.3 + engineVibe, 0);
    modelRef.current.rotation.set(0.02, angle4oclock, exhaustPulse);
    modelRef.current.scale.set(1.25, 1.25, 1.25);
  });

  return <primitive ref={modelRef} object={scene} />;
}

// ✅ FIX: Preload the model so it starts fetching immediately
useGLTF.preload("/model.glb");

export default function Model3d({ onLoad }) {
  const [modelLoaded, setModelLoaded] = useState(false);

  const handleModelLoad = () => {
    setModelLoaded(true);
    if (onLoad) onLoad();
  };

  return (
    <div className="w-full h-full relative">
      {!modelLoaded && <ModelLoader />}

      <Canvas
        camera={{ position: [0, 1.5, 8], fov: 35 }}
        // ✅ FIX: Added performance hints
        gl={{
          toneMapping: THREE.ACESFilmicToneMapping,
          alpha: true,
          powerPreference: "high-performance", // ✅ request GPU
          antialias: false,                    // ✅ disable AA = big perf win
        }}
        // ✅ FIX: Limit framerate on low-end devices
        frameloop="always"
        performance={{ min: 0.5 }}
        style={{
          background: "transparent",
          width: "100%",
          height: "100%",
          opacity: modelLoaded ? 1 : 0,
          transition: "opacity 0.5s ease-in-out",
          position: modelLoaded ? "relative" : "absolute",
        }}
      >
        <ambientLight intensity={1.0} />
        <directionalLight position={[6, 10, 8]} intensity={2.5} color="#ffffff" />
        <directionalLight position={[-6, 6, 6]} intensity={1.3} color="#ffe070" />
        <spotLight position={[10, 12, 10]} angle={0.3} penumbra={1} intensity={2} color="#ffffff" />
        <Environment preset="sunset" background={false} />
        <fog attach="fog" args={["#f4f4f4", 10, 30]} />

        <Suspense fallback={null}>
          <Model onLoad={handleModelLoad} />
        </Suspense>
      </Canvas>
    </div>
  );
}