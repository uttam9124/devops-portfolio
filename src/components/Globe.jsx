import { useEffect, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Line, Stars } from "@react-three/drei";
import { useReducedMotion } from "framer-motion";
import * as THREE from "three";

const radius = 2;

const nodes = Array.from({ length: 48 }, (_, i) => {
  const phi = Math.acos(1 - (2 * (i + 0.5)) / 48);
  const theta = Math.PI * (1 + Math.sqrt(5)) * i;

  return new THREE.Vector3(
    radius * Math.sin(phi) * Math.cos(theta),
    radius * Math.cos(phi),
    radius * Math.sin(phi) * Math.sin(theta)
  );
});

const connections = nodes.flatMap((node, i) =>
  nodes.slice(i + 1).flatMap((other, j) =>
    node.distanceTo(other) < 1.35
      ? [{ start: i, end: i + j + 1 }]
      : []
  )
);

function NetworkGlobe({ reducedMotion }) {
  const globeRef = useRef(null);
  const ringRef = useRef(null);

  useFrame((_, delta) => {
    if (reducedMotion) return;

    if (globeRef.current) {
      globeRef.current.rotation.y += delta * 0.18;
    }

    if (ringRef.current) {
      ringRef.current.rotation.z += delta * 0.08;
    }
  });

  return (
    <group>
      <group ref={globeRef} rotation={[0.15, 0, 0.12]}>
        <mesh>
          <sphereGeometry args={[1.97, 32, 32]} />
          <meshBasicMaterial color="#03140d" />
        </mesh>

        <mesh>
          <sphereGeometry args={[2, 32, 24]} />
          <meshBasicMaterial
            color="#00ff88"
            wireframe
            transparent
            opacity={0.14}
          />
        </mesh>

        {nodes.map((node, index) => (
          <mesh key={index} position={node}>
            <sphereGeometry args={[0.035, 8, 8]} />
            <meshBasicMaterial color="#7dffba" />
          </mesh>
        ))}

        {connections.map(({ start, end }) => (
          <Line
            key={`${start}-${end}`}
            points={[nodes[start], nodes[end]]}
            color="#00ff88"
            lineWidth={0.8}
            transparent
            opacity={0.35}
          />
        ))}
      </group>

      <group ref={ringRef}>
        <mesh rotation={[Math.PI / 2.5, 0, 0.4]}>
          <torusGeometry args={[2.45, 0.012, 8, 100]} />
          <meshBasicMaterial
            color="#00ff88"
            transparent
            opacity={0.65}
          />
        </mesh>

        <mesh rotation={[0.4, Math.PI / 2, 0.5]}>
          <torusGeometry args={[2.7, 0.009, 8, 100]} />
          <meshBasicMaterial
            color="#00ffaa"
            transparent
            opacity={0.3}
          />
        </mesh>
      </group>
    </group>
  );
}

export default function Globe() {
  const reducedMotion = useReducedMotion();
  const wrapperRef = useRef(null);
  const [isVisible, setIsVisible] = useState(true);
  const [isTabActive, setIsTabActive] = useState(
    () => !document.hidden
  );

  useEffect(() => {
    const element = wrapperRef.current;

    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(entry.isIntersecting);
      },
      { threshold: 0.01 }
    );

    observer.observe(element);

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const handleVisibility = () => {
      setIsTabActive(!document.hidden);
    };

    document.addEventListener(
      "visibilitychange",
      handleVisibility
    );

    return () => {
      document.removeEventListener(
        "visibilitychange",
        handleVisibility
      );
    };
  }, []);

  const shouldAnimate =
    isVisible && isTabActive && !reducedMotion;

  return (
    <div
      ref={wrapperRef}
      className="globe-wrapper"
      aria-hidden="true"
    >
      <div className="globe-glow" />

      <Canvas
        camera={{ position: [0, 0, 7.5], fov: 48 }}
        dpr={[1, 1.25]}
        frameloop={shouldAnimate ? "always" : "demand"}
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: "low-power",
        }}
        fallback={<div className="globe-fallback" />}
      >
        <Stars
          radius={30}
          depth={20}
          count={250}
          factor={2}
          saturation={0}
          fade
          speed={shouldAnimate ? 0.3 : 0}
        />

        <NetworkGlobe reducedMotion={!shouldAnimate} />
      </Canvas>

      <div className="globe-caption">
        GLOBAL INFRASTRUCTURE // VISUALIZATION
      </div>
    </div>
  );
}
