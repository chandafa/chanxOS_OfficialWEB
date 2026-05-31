"use client";

import { motion } from "motion/react";

export default function SplitText({ children, className = "", delay = 0 }) {
  return (
    <span className={`inline-flex overflow-hidden ${className}`}>
      <motion.span
        initial={{ y: "110%" }}
        animate={{ y: 0 }}
        transition={{ duration: 0.86, delay, ease: [0.16, 1, 0.3, 1] }}
        className="inline-block"
      >
        {children}
      </motion.span>
    </span>
  );
}
