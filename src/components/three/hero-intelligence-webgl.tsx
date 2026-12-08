"use client";

import * as React from "react";
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";

interface HeroIntelligenceWebGLProps {
  className?: string;
  onError?: () => void;
}

export default function HeroIntelligenceWebGL({
  className,
  onError,
}: HeroIntelligenceWebGLProps) {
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

    const width = container.clientWidth || 520;
    const height = container.clientHeight || 520;

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
    renderer.setSize(width, height);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.18;
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();

    // Procedural studio reflection environment (zero external HDRI fetches)
    const pmrem = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    const envRT = pmrem.fromScene(roomEnv, 0.04);
    scene.environment = envRT.texture;
    roomEnv.dispose();
    pmrem.dispose();

    const camera = new THREE.PerspectiveCamera(38, width / height, 0.1, 50);
    camera.position.set(0, 0.12, 6.9);

    const rootGroup = new THREE.Group();
    scene.add(rootGroup);

    // 1. Floating Transparent Glass Sphere
    const sphereGeo = new THREE.SphereGeometry(1.32, 36, 36);
    const sphereMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color("#e0f2fe"),
      transmission: 0.92,
      opacity: 1,
      transparent: true,
      roughness: 0.06,
      metalness: 0.02,
      ior: 1.48,
      thickness: 1.85,
      specularIntensity: 1,
      clearcoat: 1,
      clearcoatRoughness: 0.05,
      iridescence: 0.48,
      iridescenceIOR: 1.33,
      attenuationColor: new THREE.Color("#3b82f6"),
      attenuationDistance: 2.5,
    });
    const glassSphere = new THREE.Mesh(sphereGeo, sphereMat);
    rootGroup.add(glassSphere);

    // 2. Inner Metallic Geometric Core (brushed titanium icosahedron + wireframe)
    const coreGeo = new THREE.IcosahedronGeometry(0.64, 0);
    const coreMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color("#cbd5e1"),
      emissive: new THREE.Color("#2563eb"),
      emissiveIntensity: 0.42,
      metalness: 0.92,
      roughness: 0.14,
    });
    const coreMesh = new THREE.Mesh(coreGeo, coreMat);
    rootGroup.add(coreMesh);

    const coreWireGeo = new THREE.IcosahedronGeometry(0.84, 1);
    const coreWireMat = new THREE.MeshBasicMaterial({
      color: new THREE.Color("#93c5fd"),
      wireframe: true,
      transparent: true,
      opacity: 0.16,
    });
    const coreWire = new THREE.Mesh(coreWireGeo, coreWireMat);
    rootGroup.add(coreWire);

    // 3. Precision Metallic Orbital Rings
    const ring1Geo = new THREE.TorusGeometry(1.96, 0.024, 16, 84);
    const ring1Mat = new THREE.MeshStandardMaterial({
      color: new THREE.Color("#94a3b8"),
      metalness: 0.94,
      roughness: 0.16,
    });
    const ring1 = new THREE.Mesh(ring1Geo, ring1Mat);
    ring1.rotation.set(Math.PI * 0.38, Math.PI * 0.14, 0);
    rootGroup.add(ring1);

    const ring2Geo = new THREE.TorusGeometry(2.36, 0.015, 12, 84);
    const ring2Mat = new THREE.MeshStandardMaterial({
      color: new THREE.Color("#a78bfa"),
      emissive: new THREE.Color("#6d28d9"),
      emissiveIntensity: 0.42,
      metalness: 0.9,
      roughness: 0.2,
    });
    const ring2 = new THREE.Mesh(ring2Geo, ring2Mat);
    ring2.rotation.set(-Math.PI * 0.3, -Math.PI * 0.2, Math.PI * 0.18);
    rootGroup.add(ring2);

    // 4. Glowing Interconnected Neural Nodes (Fibonacci shell)
    const nodeCount = 16;
    const nodeRadius = 1.72;
    const nodePositions: THREE.Vector3[] = [];
    const nodeGeo = new THREE.SphereGeometry(0.055, 12, 12);
    const nodeBlueMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color("#93c5fd"),
      emissive: new THREE.Color("#3b82f6"),
      emissiveIntensity: 1.4,
      metalness: 0.4,
      roughness: 0.15,
    });
    const nodeVioletMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color("#ddd6fe"),
      emissive: new THREE.Color("#8b5cf6"),
      emissiveIntensity: 1.4,
      metalness: 0.4,
      roughness: 0.15,
    });

    const nodeGroup = new THREE.Group();
    const goldenAngle = Math.PI * (3 - Math.sqrt(5));

    for (let i = 0; i < nodeCount; i++) {
      const y = 1 - (i / (nodeCount - 1)) * 2;
      const r = Math.sqrt(1 - y * y);
      const theta = goldenAngle * i;
      const pos = new THREE.Vector3(
        Math.cos(theta) * r * nodeRadius,
        y * nodeRadius * 0.88,
        Math.sin(theta) * r * nodeRadius
      );
      nodePositions.push(pos);

      const nodeMesh = new THREE.Mesh(
        nodeGeo,
        i % 2 === 0 ? nodeBlueMat : nodeVioletMat
      );
      nodeMesh.position.copy(pos);
      nodeGroup.add(nodeMesh);
    }

    // Interconnecting edges between nearby nodes
    const lineCoords: number[] = [];
    for (let i = 0; i < nodePositions.length; i++) {
      for (let j = i + 1; j < nodePositions.length; j++) {
        if (nodePositions[i].distanceTo(nodePositions[j]) < 1.85) {
          lineCoords.push(
            nodePositions[i].x,
            nodePositions[i].y,
            nodePositions[i].z,
            nodePositions[j].x,
            nodePositions[j].y,
            nodePositions[j].z
          );
        }
      }
    }
    const edgesGeo = new THREE.BufferGeometry();
    edgesGeo.setAttribute(
      "position",
      new THREE.Float32BufferAttribute(lineCoords, 3)
    );
    const edgesMat = new THREE.LineBasicMaterial({
      color: new THREE.Color("#60a5fa"),
      transparent: true,
      opacity: 0.24,
    });
    const edgesLines = new THREE.LineSegments(edgesGeo, edgesMat);
    nodeGroup.add(edgesLines);
    rootGroup.add(nodeGroup);

    // 5. Animated Data Stream Pulses orbiting along 3 trajectories
    const pulseGeo = new THREE.OctahedronGeometry(0.075, 0);
    const pulseCyanMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color("#e0f2fe"),
      emissive: new THREE.Color("#38bdf8"),
      emissiveIntensity: 1.6,
      metalness: 0.3,
      roughness: 0.1,
    });
    const pulses: {
      mesh: THREE.Mesh;
      rx: number;
      rz: number;
      speed: number;
      phase: number;
      tiltX: number;
      tiltZ: number;
    }[] = [];

    for (let i = 0; i < 6; i++) {
      const mesh = new THREE.Mesh(
        pulseGeo,
        i % 2 === 0 ? pulseCyanMat : nodeVioletMat
      );
      pulses.push({
        mesh,
        rx: 1.98 + (i % 3) * 0.2,
        rz: 1.45 + (i % 2) * 0.35,
        speed: 0.55 + (i % 3) * 0.16,
        phase: (i / 6) * Math.PI * 2,
        tiltX: i % 2 === 0 ? 0.55 : -0.45,
        tiltZ: i % 3 === 0 ? 0.3 : -0.35,
      });
      rootGroup.add(mesh);
    }

    // 6. Subtle Ambient Particle Field
    const particleCount = 96;
    const particlePositions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      const radius = 2.1 + (i % 7) * 0.24;
      const theta = i * 2.39996;
      const phi = Math.acos(1 - (2 * (i + 0.5)) / particleCount);
      particlePositions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
      particlePositions[i * 3 + 1] = radius * Math.cos(phi) * 0.9;
      particlePositions[i * 3 + 2] = radius * Math.sin(phi) * Math.sin(theta);
    }
    const particlesGeo = new THREE.BufferGeometry();
    particlesGeo.setAttribute(
      "position",
      new THREE.BufferAttribute(particlePositions, 3)
    );
    const particlesMat = new THREE.PointsMaterial({
      color: new THREE.Color("#93c5fd"),
      size: 0.035,
      transparent: true,
      opacity: 0.52,
      sizeAttenuation: true,
    });
    const particles = new THREE.Points(particlesGeo, particlesMat);
    rootGroup.add(particles);

    // 7. Dynamic Lighting
    const blueLight = new THREE.PointLight("#3b82f6", 20, 18);
    blueLight.position.set(3.4, 2.2, 3.6);
    scene.add(blueLight);

    const violetLight = new THREE.PointLight("#8b5cf6", 18, 18);
    violetLight.position.set(-3.5, -2.0, 2.8);
    scene.add(violetLight);

    const topLight = new THREE.DirectionalLight("#f8fafc", 1.7);
    topLight.position.set(0.5, 5, 3);
    scene.add(topLight);

    // Pointer + Scroll responsiveness
    const pointerTarget = { x: 0, y: 0 };
    let scrollProgress = 0;

    const handlePointerMove = (event: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      const nx = ((event.clientX - rect.left) / rect.width) * 2 - 1;
      const ny = ((event.clientY - rect.top) / rect.height) * 2 - 1;
      pointerTarget.y = nx * 0.44;
      pointerTarget.x = ny * 0.28;
    };

    const handlePointerLeave = () => {
      pointerTarget.x = 0;
      pointerTarget.y = 0;
    };

    const handleScroll = () => {
      scrollProgress = Math.min(Math.max(window.scrollY / 900, 0), 1);
    };

    container.addEventListener("pointermove", handlePointerMove, { passive: true });
    container.addEventListener("pointerleave", handlePointerLeave);
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    // Resize observer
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

    // Offscreen pause guard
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

      // Dynamic light orbit
      blueLight.position.x = Math.cos(t * 0.45) * 3.6;
      blueLight.position.y = Math.sin(t * 0.35) * 2.2 + 0.8;
      violetLight.position.x = Math.cos(t * 0.4 + Math.PI) * 3.5;
      violetLight.position.y = Math.sin(t * 0.3 + Math.PI) * 2.0 - 0.6;

      // Core & wireframe motion
      coreMesh.rotation.y = t * 0.42;
      coreMesh.rotation.x = t * 0.24;
      coreWire.rotation.y = -t * 0.22;
      coreWire.rotation.z = t * 0.14;

      // Neural node constellation drift
      nodeGroup.rotation.y = t * 0.14;
      nodeGroup.rotation.x = Math.sin(t * 0.22) * 0.14;

      // Metallic rings counter-rotation
      ring1.rotation.z = t * 0.18;
      ring2.rotation.z = -t * 0.14;

      // Data stream pulses
      for (const p of pulses) {
        const a = t * p.speed + p.phase;
        const x = Math.cos(a) * p.rx;
        const z = Math.sin(a) * p.rz;
        const y = Math.sin(a * 1.5) * p.tiltX + Math.cos(a) * p.tiltZ;
        p.mesh.position.set(x, y, z);
        p.mesh.rotation.y = t * 1.4;
      }

      // Subtle particle field rotation
      particles.rotation.y = -t * 0.06;

      // Pointer + scroll depth blending
      const targetRotY = pointerTarget.y + scrollProgress * 0.65;
      const targetRotX = pointerTarget.x + scrollProgress * 0.22;
      rootGroup.rotation.y += (targetRotY - rootGroup.rotation.y) * 0.055;
      rootGroup.rotation.x += (targetRotX - rootGroup.rotation.x) * 0.055;
      rootGroup.position.y = Math.sin(t * 0.9) * 0.09 - scrollProgress * 0.35;

      const targetZ = 6.9 + scrollProgress * 0.75;
      camera.position.z += (targetZ - camera.position.z) * 0.06;

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      window.cancelAnimationFrame(rafId);
      io.disconnect();
      resizeObserver.disconnect();
      container.removeEventListener("pointermove", handlePointerMove);
      container.removeEventListener("pointerleave", handlePointerLeave);
      window.removeEventListener("scroll", handleScroll);

      sphereGeo.dispose();
      sphereMat.dispose();
      coreGeo.dispose();
      coreMat.dispose();
      coreWireGeo.dispose();
      coreWireMat.dispose();
      ring1Geo.dispose();
      ring1Mat.dispose();
      ring2Geo.dispose();
      ring2Mat.dispose();
      nodeGeo.dispose();
      nodeBlueMat.dispose();
      nodeVioletMat.dispose();
      edgesGeo.dispose();
      edgesMat.dispose();
      pulseGeo.dispose();
      pulseCyanMat.dispose();
      particlesGeo.dispose();
      particlesMat.dispose();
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
      aria-label="Interactive 3D CodeSwift glass sphere with metallic geometry, interconnected neural nodes, and data streams"
    />
  );
}
