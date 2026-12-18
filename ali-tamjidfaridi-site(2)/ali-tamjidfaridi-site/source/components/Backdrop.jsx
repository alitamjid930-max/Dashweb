"use client";

import { useEffect } from "react";
import {
  motion,
  useMotionValue,
  useSpring,
  useReducedMotion,
} from "framer-motion";

export default function Backdrop() {
  const reduce = useReducedMotion();
  const mx = useMotionValue(-400);
  const my = useMotionValue(-400);
  const gx = useSpring(mx, { stiffness: 55, damping: 16, mass: 0.8 });
  const gy = useSpring(my, { stiffness: 55, damping: 16, mass: 0.8 });

  useEffect(() => {
    if (reduce) return;
    const move = (e) => {
      mx.set(e.clientX);
      my.set(e.clientY);
    };
    window.addEventListener("pointermove", move);
    return () => window.removeEventListener("pointermove", move);
  }, [mx, my, reduce]);

  return (
    <div className="backdrop" aria-hidden="true">
      <motion.div
        className="blob blob-a"
        animate={reduce ? {} : { x: [0, 60, -40, 0], y: [0, -50, 30, 0] }}
        transition={{ duration: 26, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="blob blob-b"
        animate={reduce ? {} : { x: [0, -70, 50, 0], y: [0, 40, -60, 0] }}
        transition={{ duration: 32, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="blob blob-c"
        animate={reduce ? {} : { x: [0, 45, -55, 0], y: [0, -35, 25, 0] }}
        transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
      />
      {!reduce && (
        <motion.div className="glow" style={{ x: gx, y: gy }} />
      )}
      <div className="noise" />
    </div>
  );
}
