"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

export default function CursorHalo() {
  const haloRef = useRef(null);

  useEffect(() => {
    const halo = haloRef.current;
    if (!halo) return;

    const quickX = gsap.quickTo(halo, "x", { duration: 0.75, ease: "power3" });
    const quickY = gsap.quickTo(halo, "y", { duration: 0.75, ease: "power3" });

    const onMove = (event) => {
      quickX(event.clientX);
      quickY(event.clientY);
    };

    window.addEventListener("pointermove", onMove);
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  return <div ref={haloRef} className="cursor-halo hidden lg:block" aria-hidden="true" />;
}
