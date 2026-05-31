"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

export default function WireSphere() {
  const mountRef = useRef(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(50, mount.clientWidth / mount.clientHeight, 0.1, 100);
    camera.position.z = 5;

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "high-performance" });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(mount.clientWidth, mount.clientHeight);
    mount.appendChild(renderer.domElement);

    const material = new THREE.MeshBasicMaterial({
      color: 0xdcecff,
      wireframe: true,
      transparent: true,
      opacity: 0.27,
    });
    const orb = new THREE.Mesh(new THREE.IcosahedronGeometry(1.55, 22), material);
    scene.add(orb);

    const ringMaterial = new THREE.MeshBasicMaterial({ color: 0x7dafff, wireframe: true, transparent: true, opacity: 0.12 });
    const ring = new THREE.Mesh(new THREE.TorusGeometry(2.05, 0.008, 12, 160), ringMaterial);
    ring.rotation.x = Math.PI / 2.1;
    scene.add(ring);

    const pointsGeometry = new THREE.BufferGeometry();
    const count = 560;
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count * 3; i += 3) {
      positions[i] = (Math.random() - 0.5) * 8;
      positions[i + 1] = (Math.random() - 0.5) * 5.8;
      positions[i + 2] = (Math.random() - 0.5) * 5;
    }
    pointsGeometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    const points = new THREE.Points(
      pointsGeometry,
      new THREE.PointsMaterial({ color: 0xffffff, size: 0.013, transparent: true, opacity: 0.42 })
    );
    scene.add(points);

    let mouseX = 0;
    let mouseY = 0;

    const onMouseMove = (event) => {
      mouseX = (event.clientX / window.innerWidth - 0.5) * 0.55;
      mouseY = (event.clientY / window.innerHeight - 0.5) * 0.55;
    };

    const onResize = () => {
      if (!mount) return;
      camera.aspect = mount.clientWidth / mount.clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(mount.clientWidth, mount.clientHeight);
    };

    window.addEventListener("mousemove", onMouseMove);
    window.addEventListener("resize", onResize);

    let frameId;
    const clock = new THREE.Clock();
    const animate = () => {
      const elapsed = clock.getElapsedTime();
      orb.rotation.x = elapsed * 0.13 + mouseY;
      orb.rotation.y = elapsed * 0.18 + mouseX;
      ring.rotation.z = elapsed * 0.2;
      points.rotation.y = elapsed * 0.026;
      points.rotation.x = elapsed * 0.012;
      renderer.render(scene, camera);
      frameId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("resize", onResize);
      scene.traverse((object) => {
        if (object.geometry) object.geometry.dispose();
        if (object.material) object.material.dispose();
      });
      renderer.dispose();
      if (renderer.domElement.parentNode === mount) mount.removeChild(renderer.domElement);
    };
  }, []);

  return <div ref={mountRef} className="pointer-events-none absolute inset-0 z-0 opacity-85" aria-hidden="true" />;
}
