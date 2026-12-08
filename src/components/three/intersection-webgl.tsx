"use client";

import * as React from "react";
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";

interface IntersectionWebGLProps {
  className?: string;
  onError?: () => void;
}

export default function IntersectionWebGL({
  className,
  onError,
}: IntersectionWebGLProps) {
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
    const height = container.clientHeight || 380;

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
    renderer.setSize(width, height);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.12;
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();

    const pmrem = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    const envRT = pmrem.fromScene(roomEnv, 0.04);
    scene.environment = envRT.texture;
    roomEnv.dispose();
    pmrem.dispose();

    const camera = new THREE.PerspectiveCamera(38, width / height, 0.1, 40);
    camera.position.set(0, 0.15, 6.1);

    const root = new THREE.Group();
    scene.add(root);

    // 1. Central Refractive Crystal Core (the Intersection)
    const coreGeo = new THREE.OctahedronGeometry(0.95, 1);
    const coreMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color("#fff7ed"),
      transmission: 0.88,
      transparent: true,
      opacity: 1,
      roughness: 0.08,
      metalness: 0.05,
      ior: 1.48,
      thickness: 1.4,
      clearcoat: 1,
      iridescence: 0.32,
      attenuationColor: new THREE.Color("#ff6a1a"),
      attenuationDistance: 2.0,
    });
    const coreMesh = new THREE.Mesh(coreGeo, coreMat);
    root.add(coreMesh);

    const nucleusGeo = new THREE.OctahedronGeometry(0.42, 0);
    const nucleusMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color("#ff6a1a"),
      emissive: new THREE.Color("#ea580c"),
      emissiveIntensity: 0.65,
      metalness: 0.65,
      roughness: 0.2,
    });
    const nucleus = new THREE.Mesh(nucleusGeo, nucleusMat);
    root.add(nucleus);

    // 2. Three Interlocking Rings: Business (Charcoal), Software (Brushed Silver-Glass), Intelligence (Vibrant Orange)
    const ringGeo = new THREE.TorusGeometry(1.78, 0.042, 18, 84);

    const businessMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color("#1f2430"),
      metalness: 0.88,
      roughness: 0.22,
    });
    const ringBusiness = new THREE.Mesh(ringGeo, businessMat);
    ringBusiness.rotation.set(Math.PI * 0.34, Math.PI * 0.18, 0);
    root.add(ringBusiness);

    const softwareMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color("#e2e8f0"),
      metalness: 0.82,
      roughness: 0.14,
    });
    const ringSoftware = new THREE.Mesh(ringGeo, softwareMat);
    ringSoftware.rotation.set(-Math.PI * 0.34, Math.PI * 0.18, Math.PI * 0.2);
    root.add(ringSoftware);

    const intelligenceMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color("#ff6a1a"),
      emissive: new THREE.Color("#ff5500"),
      emissiveIntensity: 0.45,
      metalness: 0.72,
      roughness: 0.18,
    });
    const ringIntelligence = new THREE.Mesh(ringGeo, intelligenceMat);
    ringIntelligence.rotation.set(Math.PI * 0.08, Math.PI * 0.5, 0);
    root.add(ringIntelligence);

    // 3. Three Orbiting Pillar Nodes
    const nodeGeo = new THREE.SphereGeometry(0.12, 16, 16);
    const nodeBusiness = new THREE.Mesh(nodeGeo, businessMat);
    const nodeSoftware = new THREE.Mesh(nodeGeo, softwareMat);
    const nodeIntelligence = new THREE.Mesh(nodeGeo, intelligenceMat);
    root.add(nodeBusiness, nodeSoftware, nodeIntelligence);

    // Warm studio lighting
    const warmKey = new THREE.PointLight("#ff7a2f", 18, 16);
    warmKey.position.set(3.2, 2.4, 3.4);
    scene.add(warmKey);

    const fillLight = new THREE.PointLight("#fff7ed", 14, 16);
    fillLight.position.set(-3.2, -1.6, 3.0);
    scene.add(fillLight);

    const topLight = new THREE.DirectionalLight("#ffffff", 1.8);
    topLight.position.set(0, 5, 3);
    scene.add(topLight);

    const pointer = { x: 0, y: 0 };
    const onPointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      pointer.y = (((e.clientX - rect.left) / rect.width) * 2 - 1) * 0.4;
      pointer.x = (((e.clientY - rect.top) / rect.height) * 2 - 1) * 0.26;
    };
    const onPointerLeave = () => {
      pointer.x = 0;
      pointer.y = 0;
    };
    container.addEventListener("pointermove", onPointerMove, { passive: true });
    container.addEventListener("pointerleave", onPointerLeave);

    const ro = new ResizeObserver((entries) => {
      const entry = entries[0];
      if (!entry) return;
      const w = Math.max(entry.contentRect.width, 1);
      const h = Math.max(entry.contentRect.height, 1);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    });
    ro.observe(container);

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

      coreMesh.rotation.y = t * 0.28;
      coreMesh.rotation.x = Math.sin(t * 0.4) * 0.16;
      nucleus.rotation.y = -t * 0.6;
      nucleus.rotation.z = t * 0.4;

      ringBusiness.rotation.z = t * 0.22;
      ringSoftware.rotation.z = -t * 0.18;
      ringIntelligence.rotation.z = t * 0.26;

      nodeBusiness.position.set(Math.cos(t * 0.6) * 1.78, Math.sin(t * 0.6) * 0.9, Math.sin(t * 0.6) * 1.1);
      nodeSoftware.position.set(Math.cos(t * 0.55 + 2.1) * 1.78, -Math.sin(t * 0.55 + 2.1) * 0.95, Math.sin(t * 0.55 + 2.1) * 1.1);
      nodeIntelligence.position.set(Math.sin(t * 0.65 + 4.2) * 0.85, Math.cos(t * 0.65 + 4.2) * 1.72, Math.cos(t * 0.65 + 4.2) * 0.8);

      root.rotation.y += (pointer.y - root.rotation.y) * 0.05;
      root.rotation.x += (pointer.x - root.rotation.x) * 0.05;
      root.position.y = Math.sin(t * 0.95) * 0.07;

      renderer.render(scene, camera);
    };
    animate();

    return () => {
      window.cancelAnimationFrame(rafId);
      io.disconnect();
      ro.disconnect();
      container.removeEventListener("pointermove", onPointerMove);
      container.removeEventListener("pointerleave", onPointerLeave);

      coreGeo.dispose();
      coreMat.dispose();
      nucleusGeo.dispose();
      nucleusMat.dispose();
      ringGeo.dispose();
      businessMat.dispose();
      softwareMat.dispose();
      intelligenceMat.dispose();
      nodeGeo.dispose();
      envRT.dispose();
      renderer.dispose();

      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [onError]);

  return (
    <div
      ref={containerRef}
      className={className}
      role="img"
      aria-label="Interactive 3D intersection of Business, Software, and Intelligence"
    />
  );
}
