"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

export default function HeroOrb() {
  const mountRef = useRef(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return undefined;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(50, mount.clientWidth / mount.clientHeight, 0.1, 100);
    camera.position.z = 5;

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "high-performance" });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(mount.clientWidth, mount.clientHeight);
    mount.appendChild(renderer.domElement);

    const geometry = new THREE.IcosahedronGeometry(1.45, 18);
    const material = new THREE.MeshBasicMaterial({
      color: 0xdcecff,
      wireframe: true,
      transparent: true,
      opacity: 0.24,
    });

    const orb = new THREE.Mesh(geometry, material);
    scene.add(orb);

    const pointsGeometry = new THREE.BufferGeometry();
    const count = 520;
    const positions = new Float32Array(count * 3);

    for (let i = 0; i < count * 3; i += 3) {
      positions[i] = (Math.random() - 0.5) * 8;
      positions[i + 1] = (Math.random() - 0.5) * 5.5;
      positions[i + 2] = (Math.random() - 0.5) * 5;
    }

    pointsGeometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    const pointsMaterial = new THREE.PointsMaterial({
      color: 0xffffff,
      size: 0.012,
      transparent: true,
      opacity: 0.44,
    });
    const points = new THREE.Points(pointsGeometry, pointsMaterial);
    scene.add(points);

    let mouseX = 0;
    let mouseY = 0;
    let frameId = 0;
    const clock = new THREE.Clock();

    const onMouseMove = (event) => {
      mouseX = (event.clientX / window.innerWidth - 0.5) * 0.55;
      mouseY = (event.clientY / window.innerHeight - 0.5) * 0.55;
    };

    const onResize = () => {
      camera.aspect = mount.clientWidth / mount.clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(mount.clientWidth, mount.clientHeight);
    };

    const animate = () => {
      const elapsed = clock.getElapsedTime();
      orb.rotation.x = elapsed * 0.12 + mouseY;
      orb.rotation.y = elapsed * 0.18 + mouseX;
      points.rotation.y = elapsed * 0.025;
      points.rotation.x = elapsed * 0.012;
      renderer.render(scene, camera);
      frameId = requestAnimationFrame(animate);
    };

    window.addEventListener("mousemove", onMouseMove);
    window.addEventListener("resize", onResize);
    animate();

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("resize", onResize);
      geometry.dispose();
      material.dispose();
      pointsGeometry.dispose();
      pointsMaterial.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === mount) {
        mount.removeChild(renderer.domElement);
      }
    };
  }, []);

  return <div ref={mountRef} className="pointer-events-none absolute inset-0 z-0 opacity-80" aria-hidden="true" />;
}
