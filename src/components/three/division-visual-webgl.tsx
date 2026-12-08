"use client";

import * as React from "react";
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import type { DivisionVisualVariant } from "@/lib/services-catalog";

interface DivisionVisualWebGLProps {
  variant: DivisionVisualVariant;
  className?: string;
  onError?: () => void;
}

export default function DivisionVisualWebGL({
  variant,
  className,
  onError,
}: DivisionVisualWebGLProps) {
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

    const width = container.clientWidth || 320;
    const height = container.clientHeight || 280;

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
    renderer.setSize(width, height);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();

    const pmrem = new THREE.PMREMGenerator(renderer);
    const env = new RoomEnvironment();
    const envRT = pmrem.fromScene(env, 0.04);
    scene.environment = envRT.texture;
    env.dispose();
    pmrem.dispose();

    const camera = new THREE.PerspectiveCamera(38, width / height, 0.1, 40);
    camera.position.set(0, 0.2, 5.4);

    const root = new THREE.Group();
    scene.add(root);

    // Track disposable resources
    const geometries: THREE.BufferGeometry[] = [];
    const materials: THREE.Material[] = [];

    const trackGeo = <T extends THREE.BufferGeometry>(g: T): T => {
      geometries.push(g);
      return g;
    };
    const trackMat = <T extends THREE.Material>(m: T): T => {
      materials.push(m);
      return m;
    };

    const glassMat = trackMat(
      new THREE.MeshPhysicalMaterial({
        color: new THREE.Color("#fff7ed"),
        transmission: 0.9,
        transparent: true,
        opacity: 1,
        roughness: 0.08,
        metalness: 0.05,
        ior: 1.46,
        thickness: 1.3,
        clearcoat: 1,
        iridescence: 0.35,
        attenuationColor: new THREE.Color("#ff6a1a"),
        attenuationDistance: 2.2,
      })
    );

    const metalMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: new THREE.Color("#e7ddd2"),
        metalness: 0.92,
        roughness: 0.16,
      })
    );

    const blueGlowMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: new THREE.Color("#ff8a3d"),
        emissive: new THREE.Color("#ff5500"),
        emissiveIntensity: 1.05,
        metalness: 0.55,
        roughness: 0.16,
      })
    );

    const violetGlowMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: new THREE.Color("#f5d4b8"),
        emissive: new THREE.Color("#ea580c"),
        emissiveIntensity: 0.72,
        metalness: 0.7,
        roughness: 0.18,
      })
    );

    // Per-division animated references
    let updateScene: (t: number) => void = () => {};

    if (variant === "ai") {
      // Division 01: Neural Glass Core + Synaptic Nodes + Orbiting Ring
      const core = new THREE.Mesh(trackGeo(new THREE.SphereGeometry(0.95, 32, 32)), glassMat);
      const inner = new THREE.Mesh(trackGeo(new THREE.OctahedronGeometry(0.45, 0)), blueGlowMat);
      const ring = new THREE.Mesh(trackGeo(new THREE.TorusGeometry(1.55, 0.025, 14, 72)), metalMat);
      ring.rotation.set(Math.PI * 0.35, 0.25, 0);

      const nodeGeo = trackGeo(new THREE.SphereGeometry(0.08, 12, 12));
      const nodes: THREE.Mesh[] = [];
      const lineVerts: number[] = [];
      for (let i = 0; i < 10; i++) {
        const angle = (i / 10) * Math.PI * 2;
        const y = Math.sin(angle * 2) * 0.72;
        const r = 1.48;
        const n = new THREE.Mesh(nodeGeo, i % 2 === 0 ? blueGlowMat : violetGlowMat);
        n.position.set(Math.cos(angle) * r, y, Math.sin(angle) * r);
        nodes.push(n);
        root.add(n);
        lineVerts.push(0, 0, 0, n.position.x, n.position.y, n.position.z);
      }
      const linesGeo = trackGeo(new THREE.BufferGeometry());
      linesGeo.setAttribute("position", new THREE.Float32BufferAttribute(lineVerts, 3));
      const linesMat = trackMat(
        new THREE.LineBasicMaterial({ color: "#ff8a3d", transparent: true, opacity: 0.4 })
      );
      root.add(new THREE.LineSegments(linesGeo, linesMat), core, inner, ring);

      updateScene = (t) => {
        inner.rotation.y = t * 0.8;
        inner.rotation.x = t * 0.4;
        ring.rotation.z = t * 0.25;
        root.rotation.y = t * 0.22;
      };
    } else if (variant === "web") {
      // Division 02: Layered Translucent Spatial UI Planes + Metallic Frame
      const planeGeo = trackGeo(new THREE.BoxGeometry(1.9, 1.2, 0.06));
      const p1 = new THREE.Mesh(planeGeo, glassMat);
      p1.position.set(-0.22, 0.14, -0.45);
      const p2 = new THREE.Mesh(planeGeo, glassMat);
      p2.position.set(0, 0, 0);
      const p3 = new THREE.Mesh(planeGeo, glassMat);
      p3.position.set(0.24, -0.14, 0.45);

      const frame = new THREE.Mesh(trackGeo(new THREE.TorusGeometry(1.62, 0.024, 14, 72)), metalMat);
      frame.rotation.set(0.35, -0.4, 0.2);

      const accentBar = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.95, 0.08, 0.08)), violetGlowMat);
      accentBar.position.set(0.08, 0.16, 0.56);

      const accentDot = new THREE.Mesh(trackGeo(new THREE.OctahedronGeometry(0.14, 0)), blueGlowMat);
      accentDot.position.set(-0.95, 0.65, 0.4);

      root.add(p1, p2, p3, frame, accentBar, accentDot);

      updateScene = (t) => {
        p1.position.y = 0.14 + Math.sin(t * 1.1) * 0.08;
        p3.position.y = -0.14 + Math.cos(t * 1.1) * 0.08;
        accentDot.rotation.y = t * 0.9;
        frame.rotation.z = t * 0.18;
        root.rotation.y = Math.sin(t * 0.35) * 0.45 - 0.2;
      };
    } else if (variant === "ml") {
      // Division 03: 3D Predictive Data Lattice Bars + Luminous Trend Nodes
      const barGeo = trackGeo(new THREE.BoxGeometry(0.26, 1, 0.26));
      const bars: { mesh: THREE.Mesh; baseH: number; phase: number }[] = [];
      for (let gx = -1; gx <= 1; gx++) {
        for (let gz = -1; gz <= 1; gz++) {
          const idx = (gx + 1) * 3 + (gz + 1);
          const baseH = 0.55 + ((gx + 2) * 0.32 + (gz + 1) * 0.18);
          const mat = idx % 2 === 0 ? glassMat : idx % 3 === 0 ? violetGlowMat : blueGlowMat;
          const mesh = new THREE.Mesh(barGeo, mat);
          mesh.position.set(gx * 0.62, -0.65 + baseH * 0.5, gz * 0.62);
          mesh.scale.y = baseH;
          bars.push({ mesh, baseH, phase: idx * 0.6 });
          root.add(mesh);
        }
      }
      const orbit = new THREE.Mesh(trackGeo(new THREE.TorusGeometry(1.65, 0.02, 12, 72)), metalMat);
      orbit.rotation.x = Math.PI * 0.46;
      orbit.position.y = -0.65;
      root.add(orbit);

      updateScene = (t) => {
        for (const b of bars) {
          const h = b.baseH + Math.sin(t * 1.4 + b.phase) * 0.22;
          b.mesh.scale.y = Math.max(0.25, h);
          b.mesh.position.y = -0.65 + b.mesh.scale.y * 0.5;
        }
        root.rotation.y = t * 0.28;
        root.rotation.x = 0.24;
      };
    } else if (variant === "finance") {
      // Division 04: Interlocking Metallic Ledger Rings + Precision Glass Diamond
      const diamond = new THREE.Mesh(trackGeo(new THREE.OctahedronGeometry(1.02, 0)), glassMat);
      const innerCore = new THREE.Mesh(trackGeo(new THREE.OctahedronGeometry(0.46, 0)), violetGlowMat);
      const ringA = new THREE.Mesh(trackGeo(new THREE.TorusGeometry(1.52, 0.032, 16, 72)), metalMat);
      const ringB = new THREE.Mesh(trackGeo(new THREE.TorusGeometry(1.82, 0.018, 12, 72)), blueGlowMat);
      ringA.rotation.set(Math.PI * 0.34, Math.PI * 0.2, 0);
      ringB.rotation.set(-Math.PI * 0.34, -Math.PI * 0.18, 0);

      root.add(diamond, innerCore, ringA, ringB);

      updateScene = (t) => {
        diamond.rotation.y = t * 0.32;
        innerCore.rotation.y = -t * 0.65;
        ringA.rotation.z = t * 0.24;
        ringB.rotation.z = -t * 0.2;
        root.position.y = Math.sin(t * 1.1) * 0.08;
      };
    } else {
      // Division 05: Modular Interconnected Operations Hub (Clinic & Business Cubes)
      const hub = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.92, 0.92, 0.92)), glassMat);
      const hubCore = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.42, 0.42, 0.42)), blueGlowMat);
      const satGeo = trackGeo(new THREE.BoxGeometry(0.32, 0.32, 0.32));
      const sats: { mesh: THREE.Mesh; angle: number; yOff: number }[] = [];
      for (let i = 0; i < 6; i++) {
        const angle = (i / 6) * Math.PI * 2;
        const yOff = i % 2 === 0 ? 0.36 : -0.36;
        const m = new THREE.Mesh(satGeo, i % 2 === 0 ? metalMat : violetGlowMat);
        sats.push({ mesh: m, angle, yOff });
        root.add(m);
      }
      const halo = new THREE.Mesh(trackGeo(new THREE.TorusGeometry(1.55, 0.02, 12, 72)), metalMat);
      halo.rotation.x = Math.PI * 0.5;
      root.add(hub, hubCore, halo);

      updateScene = (t) => {
        hub.rotation.y = t * 0.28;
        hub.rotation.x = Math.sin(t * 0.4) * 0.2;
        hubCore.rotation.y = -t * 0.5;
        for (const s of sats) {
          const a = s.angle + t * 0.35;
          s.mesh.position.set(Math.cos(a) * 1.48, s.yOff + Math.sin(t + s.angle) * 0.14, Math.sin(a) * 1.48);
          s.mesh.rotation.y = t * 0.7;
          s.mesh.rotation.x = t * 0.5;
        }
        root.rotation.x = 0.22;
      };
    }

    // Studio lighting
    const keyLight = new THREE.PointLight("#ff6a1a", 18, 16);
    keyLight.position.set(3, 2.5, 3.2);
    scene.add(keyLight);

    const rimLight = new THREE.PointLight("#ffb380", 15, 16);
    rimLight.position.set(-3, -2, 2.5);
    scene.add(rimLight);

    const topLight = new THREE.DirectionalLight("#f8fafc", 1.5);
    topLight.position.set(0, 4, 3);
    scene.add(topLight);

    const pointer = { x: 0, y: 0 };
    const onPointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      pointer.y = (((e.clientX - rect.left) / rect.width) * 2 - 1) * 0.35;
      pointer.x = (((e.clientY - rect.top) / rect.height) * 2 - 1) * 0.24;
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
      updateScene(t);
      camera.position.x += (pointer.y * 1.4 - camera.position.x) * 0.05;
      camera.position.y += (0.2 - pointer.x * 1.0 - camera.position.y) * 0.05;
      camera.lookAt(0, 0, 0);
      renderer.render(scene, camera);
    };
    animate();

    return () => {
      window.cancelAnimationFrame(rafId);
      io.disconnect();
      ro.disconnect();
      container.removeEventListener("pointermove", onPointerMove);
      container.removeEventListener("pointerleave", onPointerLeave);
      geometries.forEach((g) => g.dispose());
      materials.forEach((m) => m.dispose());
      envRT.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [variant, onError]);

  return <div ref={containerRef} className={className} />;
}
