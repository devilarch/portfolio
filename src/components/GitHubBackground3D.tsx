"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

/**
 * Full-viewport OLED-black 3D background featuring an extruded wireframe + edge-lit
 * GitHub Octocat emblem that reacts smoothly to page scroll and pointer movement.
 */
export function GitHubBackground3D() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let renderer: THREE.WebGLRenderer | null = null;
    try {
      renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: true,
        powerPreference: "high-performance",
      });
    } catch {
      return;
    }

    const width = window.innerWidth;
    const height = window.innerHeight;

    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
    camera.position.set(0, 0, 6.8);

    const rootGroup = new THREE.Group();
    scene.add(rootGroup);

    // Build a clean 2D GitHub Octocat head + ears + body silhouette as a THREE.Shape
    // Coordinates centered around (0, 0), roughly [-1.5, 1.5]
    const shape = new THREE.Shape();
    // Start at bottom-left of torso/neck
    shape.moveTo(-0.55, -1.25);
    shape.lineTo(-0.55, -0.78);
    // Left tentacle-like tail curve
    shape.bezierCurveTo(-0.98, -0.88, -1.08, -0.56, -1.22, -0.48);
    shape.bezierCurveTo(-1.3, -0.43, -1.18, -0.35, -1.04, -0.42);
    shape.bezierCurveTo(-0.88, -0.5, -0.82, -0.68, -0.55, -0.64);
    // Left cheek up to left ear
    shape.bezierCurveTo(-1.12, -0.46, -1.32, 0.08, -1.16, 0.56);
    shape.bezierCurveTo(-1.24, 0.84, -1.18, 1.12, -1.08, 1.24);
    shape.bezierCurveTo(-0.88, 1.24, -0.66, 1.1, -0.54, 0.98);
    // Top of head across to right ear
    shape.bezierCurveTo(-0.2, 1.08, 0.2, 1.08, 0.54, 0.98);
    shape.bezierCurveTo(0.66, 1.1, 0.88, 1.24, 1.08, 1.24);
    shape.bezierCurveTo(1.18, 1.12, 1.24, 0.84, 1.16, 0.56);
    // Right cheek down to torso
    shape.bezierCurveTo(1.32, 0.08, 1.12, -0.46, 0.55, -0.64);
    shape.lineTo(0.55, -1.25);
    // Bottom edge
    shape.bezierCurveTo(0.2, -1.32, -0.2, -1.32, -0.55, -1.25);

    const extrudeGeo = new THREE.ExtrudeGeometry(shape, {
      depth: 0.36,
      bevelEnabled: true,
      bevelThickness: 0.08,
      bevelSize: 0.06,
      bevelSegments: 3,
      curveSegments: 24,
    });
    extrudeGeo.center();

    // Subtle dark OLED solid core so edges pop cleanly
    const solidMat = new THREE.MeshBasicMaterial({
      color: 0x050709,
      transparent: true,
      opacity: 0.85,
    });
    const solidMesh = new THREE.Mesh(extrudeGeo, solidMat);
    rootGroup.add(solidMesh);

    // Crisp emerald wireframe overlay
    const wireGeo = new THREE.WireframeGeometry(extrudeGeo);
    const wireMat = new THREE.LineBasicMaterial({
      color: 0x00ff88,
      transparent: true,
      opacity: 0.22,
    });
    const wireMesh = new THREE.LineSegments(wireGeo, wireMat);
    rootGroup.add(wireMesh);

    // Outer crimson edge highlight
    const edgesGeo = new THREE.EdgesGeometry(extrudeGeo, 18);
    const edgesMat = new THREE.LineBasicMaterial({
      color: 0xff2e4c,
      transparent: true,
      opacity: 0.35,
    });
    const edgesMesh = new THREE.LineSegments(edgesGeo, edgesMat);
    edgesMesh.scale.setScalar(1.012);
    rootGroup.add(edgesMesh);

    // Subtle orbital halo ring behind the emblem
    const ringGeo = new THREE.TorusGeometry(2.35, 0.008, 8, 96);
    const ringMat = new THREE.MeshBasicMaterial({
      color: 0x00ff88,
      transparent: true,
      opacity: 0.16,
    });
    const ringMesh = new THREE.Mesh(ringGeo, ringMat);
    ringMesh.rotation.x = Math.PI * 0.42;
    rootGroup.add(ringMesh);

    // Ambient cyber dust particles
    const particleCount = 90;
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);
    const green = new THREE.Color(0x00ff88);
    const red = new THREE.Color(0xff2e4c);

    for (let i = 0; i < particleCount; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 14;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 10;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 5 - 1;
      const c = i % 4 === 0 ? red : green;
      colors[i * 3] = c.r;
      colors[i * 3 + 1] = c.g;
      colors[i * 3 + 2] = c.b;
    }

    const particlesGeo = new THREE.BufferGeometry();
    particlesGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    particlesGeo.setAttribute("color", new THREE.BufferAttribute(colors, 3));
    const particlesMat = new THREE.PointsMaterial({
      size: 0.03,
      vertexColors: true,
      transparent: true,
      opacity: 0.45,
    });
    const particles = new THREE.Points(particlesGeo, particlesMat);
    scene.add(particles);

    // Scroll & pointer state
    let scrollProgress = 0;
    let smoothScroll = 0;
    let pointerX = 0;
    let pointerY = 0;
    let smoothPointerX = 0;
    let smoothPointerY = 0;

    const updateScroll = () => {
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      scrollProgress = Math.min(1, Math.max(0, window.scrollY / maxScroll));
    };
    updateScroll();

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      pointerX = (e.clientX / window.innerWidth) * 2 - 1;
      pointerY = (e.clientY / window.innerHeight) * 2 - 1;
    };

    const onResize = () => {
      if (!renderer) return;
      const w = window.innerWidth;
      const h = window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    window.addEventListener("scroll", updateScroll, { passive: true });
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("resize", onResize);

    let rafId = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      if (!renderer) return;
      const t = clock.getElapsedTime();

      if (!prefersReducedMotion) {
        smoothScroll += (scrollProgress - smoothScroll) * 0.08;
        smoothPointerX += (pointerX - smoothPointerX) * 0.05;
        smoothPointerY += (pointerY - smoothPointerY) * 0.05;

        // Scroll drives sweeping 3D rotation, lateral drift, and scale breathing
        rootGroup.rotation.y = smoothScroll * Math.PI * 1.8 + Math.sin(t * 0.35) * 0.16 + smoothPointerX * 0.25;
        rootGroup.rotation.x = Math.sin(smoothScroll * Math.PI) * 0.35 + smoothPointerY * 0.18;
        rootGroup.rotation.z = smoothScroll * 0.22;

        const isMobile = window.innerWidth < 768;
        // Shift position gently from right-center in hero toward center-left as user scrolls (centered on mobile)
        rootGroup.position.x = isMobile ? 0 : 1.6 - smoothScroll * 3.0;
        rootGroup.position.y = Math.sin(t * 0.5) * 0.12 - (smoothScroll - 0.5) * 0.4;
        const baseScale = isMobile ? 0.76 : 1.05;
        const scale = baseScale - Math.sin(smoothScroll * Math.PI) * 0.16;
        rootGroup.scale.setScalar(scale);

        // Shift accent dominance between emerald green and crimson red as user scrolls
        wireMat.opacity = 0.16 + (1 - smoothScroll) * 0.14;
        edgesMat.opacity = 0.22 + smoothScroll * 0.28;
        ringMesh.rotation.z = t * 0.12 + smoothScroll * 2.0;

        particles.rotation.y = t * 0.025 + smoothScroll * 0.4;
      } else {
        rootGroup.position.set(1.5, 0, 0);
        rootGroup.rotation.set(0.1, -0.35, 0);
      }

      renderer.render(scene, camera);
      if (!prefersReducedMotion) {
        rafId = requestAnimationFrame(animate);
      }
    };

    animate();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", updateScroll);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("resize", onResize);
      extrudeGeo.dispose();
      solidMat.dispose();
      wireGeo.dispose();
      wireMat.dispose();
      edgesGeo.dispose();
      edgesMat.dispose();
      ringGeo.dispose();
      ringMat.dispose();
      particlesGeo.dispose();
      particlesMat.dispose();
      if (renderer) {
        renderer.dispose();
        renderer.domElement.remove();
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 opacity-75"
    />
  );
}
