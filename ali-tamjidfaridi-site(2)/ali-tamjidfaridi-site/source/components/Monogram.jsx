"use client";

import { motion, useReducedMotion } from "framer-motion";

export default function Monogram({ name, initials }) {
  const reduce = useReducedMotion();

  return (
    <motion.div
      className="monogram-wrap"
      role="img"
      aria-label={`${name} monogram`}
      initial={{ scale: 0.4, opacity: 0, rotate: -12 }}
      animate={{ scale: 1, opacity: 1, rotate: 0 }}
      transition={{ type: "spring", stiffness: 210, damping: 14 }}
      whileHover={{ scale: 1.06 }}
      whileTap={{ scale: 0.9, rotate: 4 }}
    >
      <motion.div
        className="ring"
        animate={reduce ? {} : { rotate: 360 }}
        transition={{ duration: 9, repeat: Infinity, ease: "linear" }}
      />
      <div className="monogram">{initials}</div>
      <motion.span
        className="status-dot"
        animate={reduce ? {} : { scale: [1, 1.28, 1] }}
        transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
      />
    </motion.div>
  );
}
