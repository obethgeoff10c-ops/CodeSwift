"use client";

import * as React from "react";
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";

interface SpatialPrismWebGLProps {
  className?: string;
  interactive?: boolean;
  onError?: () => void;
}

export default function SpatialPrismWebGL({
  className,
  interactive = true,
  onError,
}: SpatialPrismWebGLProps) {
  const containerRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      });
    } catch {
      onError?.();
      return;
    }

    const width = container.clientWidth || 420;
    const height = container.clientHeight || 420;

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
    renderer.setSize(width, height);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();

    // Procedural studio environment for realistic glass & metallic reflections
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    const envRT = pmremGenerator.fromScene(roomEnv, 0.04);
    scene.environment = envRT.texture;
    roomEnv.dispose();
    pmremGenerator.dispose();

    const camera = new THREE.PerspectiveCamera(38, width / height, 0.1, 40);
    camera.position.set(0, 0.15, 6.2);

    const rootGroup = new THREE.Group();
    scene.add(rootGroup);

    // 1. Liquid-Glass Faceted Core (optimized low-poly geometry)
    const prismGeo = new THREE.IcosahedronGeometry(1.18, 1);
    const prismMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color("#dbeafe"),
      transmission: 0.9,
      opacity: 1,
      transparent: true,
      roughness: 0.08,
      metalness: 0.05,
      ior: 1.46,
      thickness: 1.5,
      specularIntensity: 1,
      clearcoat: 1,
      clearcoatRoughness: 0.06,
      iridescence: 0.48,
      iridescenceIOR: 1.32,
      attenuationColor: new THREE.Color("#3b82f6"),
      attenuationDistance: 2.2,
    });
    const prismMesh = new THREE.Mesh(prismGeo, prismMat);
    rootGroup.add(prismMesh);

    // 2. Inner Luminous Nucleus
    const coreGeo = new THREE.OctahedronGeometry(0.54, 0);
    const coreMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color("#60a5fa"),
      emissive: new THREE.Color("#4f46e5"),
      emissiveIntensity: 0.85,
      metalness: 0.85,
      roughness: 0.18,
    });
    const coreMesh = new THREE.Mesh(coreGeo, coreMat);
    rootGroup.add(coreMesh);

    // Crisp Swiss wireframe overlay on core
    const wireGeo = new THREE.IcosahedronGeometry(1.205, 1);
    const wireMat = new THREE.MeshBasicMaterial({
      color: new THREE.Color("#93c5fd"),
      wireframe: true,
      transparent: true,
      opacity: 0.12,
    });
    const wireMesh = new THREE.Mesh(wireGeo, wireMat);
    rootGroup.add(wireMesh);

    // 3. Brushed Dark-Titanium & Violet Metallic Orbital Rings
    const ring1Geo = new THREE.TorusGeometry(1.86, 0.026, 16, 72);
    const ring1Mat = new THREE.MeshStandardMaterial({
      color: new THREE.Color("#94a3b8"),
      metalness: 0.94,
      roughness: 0.16,
    });
    const ring1 = new THREE.Mesh(ring1Geo, ring1Mat);
    ring1.rotation.set(Math.PI * 0.36, Math.PI * 0.12, 0);
    rootGroup.add(ring1);

    const ring2Geo = new THREE.TorusGeometry(2.24, 0.016, 12, 72);
    const ring2Mat = new THREE.MeshStandardMaterial({
      color: new THREE.Color("#a78bfa"),
      emissive: new THREE.Color("#6d28d9"),
      emissiveIntensity: 0.35,
      metalness: 0.9,
      roughness: 0.2,
    });
    const ring2 = new THREE.Mesh(ring2Geo, ring2Mat);
    ring2.rotation.set(-Math.PI * 0.28, -Math.PI * 0.22, Math.PI * 0.15);
    rootGroup.add(ring2);

    // 4. Floating Geometric Shards (shared geometry for minimal draw cost)
    const shardGeo = new THREE.OctahedronGeometry(0.11, 0);
    const shardBlueMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color("#60a5fa"),
      emissive: new THREE.Color("#2563eb"),
      emissiveIntensity: 0.55,
      metalness: 0.75,
      roughness: 0.15,
    });
    const shardVioletMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color("#c4b5fd"),
      emissive: new THREE.Color("#7c3aed"),
      emissiveIntensity: 0.55,
      metalness: 0.75,
      roughness: 0.15,
    });

    const shards: { mesh: THREE.Mesh; radius: number; speed: number; phase: number; yAmp: number }[] = [];
    for (let i = 0; i < 6; i++) {
      const mesh = new THREE.Mesh(shardGeo, i % 2 === 0 ? shardBlueMat : shardVioletMat);
      const radius = 1.85 + (i % 3) * 0.28;
      const phase = (i / 6) * Math.PI * 2;
      shards.push({
        mesh,
        radius,
        speed: 0.26 + (i % 3) * 0.08,
        phase,
        yAmp: 0.35 + (i % 2) * 0.25,
      });
      rootGroup.add(mesh);
    }

    // 5. Atmospheric Studio Lighting
    const keyLight = new THREE.PointLight("#3b82f6", 18, 16);
    keyLight.position.set(3.2, 2.4, 3.5);
    scene.add(keyLight);

    const rimLight = new THREE.PointLight("#8b5cf6", 16, 16);
    rimLight.position.set(-3.4, -1.8, 2.4);
    scene.add(rimLight);

    const topLight = new THREE.DirectionalLight("#f8fafc", 1.6);
    topLight.position.set(0, 5, 3);
    scene.add(topLight);

    // Pointer tracking
    const targetRot = { x: 0, y: 0 };
    const handlePointerMove = (event: PointerEvent) => {
      if (!interactive) return;
      const rect = container.getBoundingClientRect();
      const nx = ((event.clientX - rect.left) / rect.width) * 2 - 1;
      const ny = ((event.clientY - rect.top) / rect.height) * 2 - 1;
      targetRot.y = nx * 0.42;
      targetRot.x = ny * 0.28;
    };
    const handlePointerLeave = () => {
      targetRot.x = 0;
      targetRot.y = 0;
    };

    container.addEventListener("pointermove", handlePointerMove, { passive: true });
    container.addEventListener("pointerleave", handlePointerLeave);

    // Resize handling
    const resizeObserver = new ResizeObserver((entries) => {
      const entry = entries[0];
      if (!entry) return;
      const nextW = Math.max(entry.contentRect.width, 1);
      const nextH = Math.max(entry.contentRect.height, 1);
      camera.aspect = nextW / nextH;
      camera.updateProjectionMatrix();
      renderer.setSize(nextW, nextH);
    });
    resizeObserver.observe(container);

    // Pause animation when off-screen
    let isVisible = true;
    const io = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.05 }
    );
    io.observe(container);

    let rafId = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      rafId = window.requestAnimationFrame(animate);
      if (!isVisible) return;

      const t = clock.getElapsedTime();

      prismMesh.rotation.y = t * 0.22;
      prismMesh.rotation.x = Math.sin(t * 0.35) * 0.16;
      wireMesh.rotation.copy(prismMesh.rotation);

      coreMesh.rotation.y = -t * 0.55;
      coreMesh.rotation.z = t * 0.35;

      ring1.rotation.z = t * 0.16;
      ring2.rotation.z = -t * 0.12;

      for (const s of shards) {
        const angle = t * s.speed + s.phase;
        s.mesh.position.set(
          Math.cos(angle) * s.radius,
          Math.sin(angle * 1.4) * s.yAmp,
          Math.sin(angle) * s.radius * 0.65
        );
        s.mesh.rotation.x = t * 0.8 + s.phase;
        s.mesh.rotation.y = t * 0.6;
      }

      rootGroup.rotation.y += (targetRot.y - rootGroup.rotation.y) * 0.05;
      rootGroup.rotation.x += (targetRot.x - rootGroup.rotation.x) * 0.05;
      rootGroup.position.y = Math.sin(t * 0.9) * 0.08;

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      window.cancelAnimationFrame(rafId);
      io.disconnect();
      resizeObserver.disconnect();
      container.removeEventListener("pointermove", handlePointerMove);
      container.removeEventListener("pointerleave", handlePointerLeave);

      prismGeo.dispose();
      prismMat.dispose();
      coreGeo.dispose();
      coreMat.dispose();
      wireGeo.dispose();
      wireMat.dispose();
      ring1Geo.dispose();
      ring1Mat.dispose();
      ring2Geo.dispose();
      ring2Mat.dispose();
      shardGeo.dispose();
      shardBlueMat.dispose();
      shardVioletMat.dispose();
      envRT.dispose();
      renderer.dispose();

      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [interactive, onError]);

  return (
    <div
      ref={containerRef}
      className={className}
      aria-label="Interactive 3D CodeSwift liquid-glass prism"
      role="img"
    />
  );
}
