"use client";

import React, { useRef, useMemo, useState, useEffect } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Points, PointMaterial } from "@react-three/drei";
import * as THREE from "three";

function FloatingShapes() {
  const meshRefs = useRef<THREE.Mesh[]>([]);
  const count = 28;
  const colors = ["#FF6B6B", "#FFD93D", "#6BCB77", "#4D96FF", "#C77DFF"];

  const shapesData = useMemo(() => {
    return Array.from({ length: count }).map(() => ({
      position: [
        (Math.random() - 0.5) * 40,
        (Math.random() - 0.5) * 30,
        (Math.random() - 0.5) * 15 - 5,
      ] as [number, number, number],
      scale: 0.4 + Math.random() * 1.2,
      color: colors[Math.floor(Math.random() * colors.length)],
      geometry: [
        new THREE.IcosahedronGeometry(1, 0),
        new THREE.OctahedronGeometry(1, 0),
        new THREE.TetrahedronGeometry(1, 0),
        new THREE.BoxGeometry(1.2, 1.2, 1.2),
        new THREE.TorusGeometry(0.8, 0.25, 8, 12),
      ][Math.floor(Math.random() * 5)],
      speed: {
        rx: (Math.random() - 0.5) * 0.008,
        ry: (Math.random() - 0.5) * 0.008,
        rz: (Math.random() - 0.5) * 0.006,
        t: Math.random() * 100,
      },
      opacity: 0.06 + Math.random() * 0.05,
    }));
  }, []);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    meshRefs.current.forEach((mesh, i) => {
      if (!mesh) return;
      const data = shapesData[i];
      mesh.rotation.x += data.speed.rx;
      mesh.rotation.y += data.speed.ry;
      mesh.rotation.z += data.speed.rz;
      mesh.position.y += Math.sin(t * 0.5 + data.speed.t) * 0.002;
    });
  });

  return (
    <>
      {shapesData.map((data, i) => (
        <mesh
          key={i}
          ref={(el) => { if (el) meshRefs.current[i] = el; }}
          position={data.position}
          geometry={data.geometry}
          scale={data.scale}
        >
          <meshBasicMaterial
            color={data.color}
            wireframe
            transparent
            opacity={data.opacity}
          />
        </mesh>
      ))}
    </>
  );
}

function StarField() {
  const points = useMemo(() => {
    const pts = new Float32Array(300 * 3);
    for (let i = 0; i < 300; i++) {
      pts[i * 3] = (Math.random() - 0.5) * 60;
      pts[i * 3 + 1] = (Math.random() - 0.5) * 50;
      pts[i * 3 + 2] = (Math.random() - 0.5) * 20 - 5;
    }
    return pts;
  }, []);

  return (
    <Points positions={points} stride={3} frustumCulled={false}>
      <PointMaterial
        transparent
        color="#4D96FF"
        size={0.05}
        sizeAttenuation={true}
        depthWrite={false}
        opacity={0.35}
      />
    </Points>
  );
}

function Rig() {
  const [mouse, setMouse] = useState({ x: 0, y: 0 });
  const [scroll, setScroll] = useState(0);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMouse({
        x: (e.clientX / window.innerWidth - 0.5) * 2,
        y: (e.clientY / window.innerHeight - 0.5) * 2,
      });
    };
    const handleScroll = () => {
      setScroll(window.scrollY);
    };

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  useFrame((state) => {
    state.camera.position.x += (mouse.x * 1.5 - state.camera.position.x) * 0.02;
    state.camera.position.y += (-mouse.y * 1.0 - state.camera.position.y) * 0.02;
    // Parallax scrolling
    state.camera.position.y = -scroll * 0.01; 
  });

  return null;
}

export default function BackgroundScene() {
  return (
    <div className="bg-canvas-container">
      <Canvas
        camera={{ position: [0, 0, 18], fov: 60 }}
        gl={{ antialias: true, alpha: true }}
        dpr={[1, 2]}
      >
        <FloatingShapes />
        <StarField />
        <Rig />
      </Canvas>
    </div>
  );
}
