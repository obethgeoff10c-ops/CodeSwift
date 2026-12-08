"use client";

import * as React from "react";
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";

interface HeroRibbonWebGLProps {
  className?: string;
  onError?: () => void;
}

/**
 * Lightweight interactive procedural 3D glowing orange energy ribbons
 * and floating chrome/amber spheres layered over the hero centerpiece.
 * Responds subtly to pointer movement and scroll position.
 */
export default function HeroRibbonWebGL({
  className,
  onError,
}: HeroRibbonWebGLProps) {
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
    const height = container.clientHeight || 480;

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
    renderer.setSize(width, height);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();

    const pmrem = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    const envRT = pmrem.fromScene(roomEnv, 0.04);
    scene.environment = envRT.texture;
    roomEnv.dispose();
    pmrem.dispose();

    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 40);
    camera.position.set(0, 0.1, 6.2);

    const root = new THREE.Group();
    scene.add(root);

    // 1. Primary Glowing Molten-Orange Energy Ribbon Ring
    const ribbon1Geo = new THREE.TorusGeometry(2.15, 0.042, 18, 96);
    const ribbon1Mat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color("#ff6a1a"),
      emissive: new THREE.Color("#ff5500"),
      emissiveIntensity: 0.72,
      roughness: 0.12,
      metalness: 0.35,
      clearcoat: 1,
      transparent: true,
      opacity: 0.92,
    });
    const ribbon1 = new THREE.Mesh(ribbon1Geo, ribbon1Mat);
    ribbon1.rotation.set(Math.PI * 0.41, -Math.PI * 0.14, 0.18);
    root.add(ribbon1);

    // 2. Secondary Thin Champagne-Chrome Orbital Ring
    const ribbon2Geo = new THREE.TorusGeometry(2.48, 0.018, 14, 96);
    const ribbon2Mat = new THREE.MeshStandardMaterial({
      color: new THREE.Color("#f5e6d8"),
      emissive: new THREE.Color("#ff8a3d"),
      emissiveIntensity: 0.25,
      metalness: 0.94,
      roughness: 0.14,
    });
    const ribbon2 = new THREE.Mesh(ribbon2Geo, ribbon2Mat);
    ribbon2.rotation.set(Math.PI * 0.36, Math.PI * 0.2, -0.22);
    root.add(ribbon2);

    // 3. Floating Chrome & Amber Glass Spheres
    const sphereGeo = new THREE.SphereGeometry(0.14, 24, 24);
    const chromeMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color("#e5e7eb"),
      metalness: 0.96,
      roughness: 0.08,
    });
    const amberGlassMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color("#ff8a3d"),
      emissive: new THREE.Color("#ff6a1a"),
      emissiveIntensity: 0.35,
      transmission: 0.72,
      roughness: 0.08,
      ior: 1.48,
      clearcoat: 1,
    });

    const orbs: {
      mesh: THREE.Mesh;
      rx: number;
      ry: number;
      rz: number;
      speed: number;
      phase: number;
    }[] = [
      { mesh: new THREE.Mesh(sphereGeo, amberGlassMat), rx: 2.3, ry: 0.95, rz: 1.1, speed: 0.36, phase: 0.4 },
      { mesh: new THREE.Mesh(sphereGeo, chromeMat), rx: 2.0, ry: -0.8, rz: 1.25, speed: 0.28, phase: 2.3 },
      { mesh: new THREE.Mesh(sphereGeo, amberGlassMat), rx: 2.45, ry: 0.45, rz: 0.9, speed: 0.32, phase: 4.1 },
      { mesh: new THREE.Mesh(sphereGeo, chromeMat), rx: 1.85, ry: 1.2, rz: 0.85, speed: 0.42, phase: 5.4 },
    ];
    orbs.forEach((o, i) => {
      o.mesh.scale.setScalar(i % 2 === 0 ? 1.1 : 0.75);
      root.add(o.mesh);
    });

    // Warm studio lights
    const orangeLight = new THREE.PointLight("#ff6a1a", 18, 16);
    orangeLight.position.set(3.2, 2.0, 3.2);
    scene.add(orangeLight);

    const champagneLight = new THREE.PointLight("#fff2e6", 14, 16);
    champagneLight.position.set(-3.0, 2.4, 3.0);
    scene.add(champagneLight);

    const pointer = { x: 0, y: 0 };
    let scrollProgress = 0;

    const onPointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      pointer.y = (((e.clientX - rect.left) / rect.width) * 2 - 1) * 0.36;
      pointer.x = (((e.clientY - rect.top) / rect.height) * 2 - 1) * 0.24;
    };
    const onPointerLeave = () => {
      pointer.x = 0;
      pointer.y = 0;
    };
    const onScroll = () => {
      scrollProgress = Math.min(Math.max(window.scrollY / 800, 0), 1);
    };

    container.addEventListener("pointermove", onPointerMove, { passive: true });
    container.addEventListener("pointerleave", onPointerLeave);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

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

      ribbon1.rotation.z = 0.18 + t * 0.22;
      ribbon2.rotation.z = -0.22 - t * 0.16;

      for (const o of orbs) {
        const a = t * o.speed + o.phase;
        o.mesh.position.set(
          Math.cos(a) * o.rx,
          Math.sin(a * 1.3) * o.ry,
          Math.sin(a) * o.rz
        );
      }

      const targetY = pointer.y + scrollProgress * 0.55;
      const targetX = pointer.x + scrollProgress * 0.18;
      root.rotation.y += (targetY - root.rotation.y) * 0.055;
      root.rotation.x += (targetX - root.rotation.x) * 0.055;
      root.position.y = Math.sin(t * 0.85) * 0.06 - scrollProgress * 0.25;

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      window.cancelAnimationFrame(rafId);
      io.disconnect();
      ro.disconnect();
      container.removeEventListener("pointermove", onPointerMove);
      container.removeEventListener("pointerleave", onPointerLeave);
      window.removeEventListener("scroll", onScroll);

      ribbon1Geo.dispose();
      ribbon1Mat.dispose();
      ribbon2Geo.dispose();
      ribbon2Mat.dispose();
      sphereGeo.dispose();
      chromeMat.dispose();
      amberGlassMat.dispose();
      envRT.dispose();
      renderer.dispose();

      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [onError]);

  return <div ref={containerRef} className={className} aria-hidden="true" />;
}
