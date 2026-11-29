import React, { useEffect, useRef } from "react";
import * as THREE from "three";
import { cursorState } from "../utils/cursor";

/**
 * Background 3D environment. The scene is created exactly once; the cursor is
 * read from a shared mutable object so mouse movement never rebuilds the
 * WebGL context (that would leak contexts and stutter the page).
 */
export const ShowroomCanvas: React.FC = () => {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: true,
        powerPreference: "high-performance",
      });
    } catch {
      return; // WebGL unavailable – the CSS backdrop keeps the site fully usable
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.2;
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x0a0b0e, 0.022);

    const camera = new THREE.PerspectiveCamera(
      60,
      window.innerWidth / window.innerHeight,
      0.1,
      100,
    );
    camera.position.set(0, 0, 18);

    // Grid floor
    const grid = new THREE.GridHelper(60, 40, 0x2be59a, 0x182024);
    grid.position.y = -6.5;
    const gridMat = grid.material as THREE.Material;
    gridMat.transparent = true;
    gridMat.opacity = 0.28;
    scene.add(grid);

    // Ambient particles (original palette only: mint primary, magenta accent)
    const count = 220;
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    const cPrimary = new THREE.Color(0x2be59a);
    const cAccent = new THREE.Color(0xf43f9e);
    const cMuted = new THREE.Color(0x203530);
    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 45;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 25;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 30 - 4;
      const r = Math.random();
      const c = r > 0.82 ? cAccent : r > 0.45 ? cPrimary : cMuted;
      colors[i * 3] = c.r;
      colors[i * 3 + 1] = c.g;
      colors[i * 3 + 2] = c.b;
    }
    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    particleGeo.setAttribute("color", new THREE.BufferAttribute(colors, 3));
    const particleMat = new THREE.PointsMaterial({
      size: 0.16,
      vertexColors: true,
      transparent: true,
      opacity: 0.65,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const particles = new THREE.Points(particleGeo, particleMat);
    scene.add(particles);

    // Wireframe resonance ring
    const ringGeo = new THREE.TorusGeometry(8, 0.04, 16, 100);
    const ringMat = new THREE.MeshBasicMaterial({
      color: 0x2be59a,
      transparent: true,
      opacity: 0.12,
      wireframe: true,
    });
    const ring = new THREE.Mesh(ringGeo, ringMat);
    ring.position.set(0, 0, -8);
    ring.rotation.x = Math.PI / 4;
    scene.add(ring);

    const keyLight = new THREE.PointLight(0x2be59a, 2.5, 30);
    keyLight.position.set(0, 2, 4);
    scene.add(keyLight);
    const accentLight = new THREE.PointLight(0xf43f9e, 1.2, 25);
    accentLight.position.set(-10, -4, 2);
    scene.add(accentLight);

    const camTarget = { x: 0, y: 0 };
    let previousTime = 0;
    let elapsedTime = 0;
    let raf = 0;
    let running = false;

    const frame = () => {
      raf = requestAnimationFrame(frame);
      const now = performance.now();
      elapsedTime += (now - previousTime) / 1000;
      previousTime = now;
      const t = elapsedTime;
      if (!reduceMotion) {
        particles.rotation.y = t * 0.025;
        particles.rotation.x = Math.sin(t * 0.015) * 0.05;
        ring.rotation.z = t * 0.04;
        ring.rotation.y = Math.cos(t * 0.03) * 0.2;

        camTarget.x = (cursorState.x - 0.5) * 1.8;
        camTarget.y = -(cursorState.y - 0.5) * 1.2;
        camera.position.x += (camTarget.x - camera.position.x) * 0.05;
        camera.position.y += (camTarget.y - camera.position.y) * 0.05;

        keyLight.position.x = (cursorState.x - 0.5) * 15;
        keyLight.position.y = -(cursorState.y - 0.5) * 8 + 2;
      }
      camera.lookAt(0, 0, 0);
      renderer.render(scene, camera);
    };

    const start = () => {
      if (running) return;
      running = true;
      previousTime = performance.now();
      raf = requestAnimationFrame(frame);
    };
    const stop = () => {
      running = false;
      cancelAnimationFrame(raf);
    };

    const onVisibility = () => (document.hidden ? stop() : start());
    const onResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };

    document.addEventListener("visibilitychange", onVisibility);
    window.addEventListener("resize", onResize);
    start();

    return () => {
      stop();
      document.removeEventListener("visibilitychange", onVisibility);
      window.removeEventListener("resize", onResize);
      scene.clear();
      grid.geometry.dispose();
      gridMat.dispose();
      particleGeo.dispose();
      particleMat.dispose();
      ringGeo.dispose();
      ringMat.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
      renderer.dispose();
      renderer.forceContextLoss();
    };
  }, []);

  return (
    <div
      ref={mountRef}
      className="fixed inset-0 pointer-events-none z-0 overflow-hidden"
      aria-hidden="true"
    />
  );
};
