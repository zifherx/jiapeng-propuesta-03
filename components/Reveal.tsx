"use client";
import { useRef, useEffect, useState } from "react";
import { motion } from "framer-motion";

export default function Reveal({ children, delay = 0, direction = "up", className = "" }: {
  children: React.ReactNode; delay?: number;
  direction?: "up" | "left" | "right" | "none"; className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    const obs = new IntersectionObserver(([entry]) => { if (entry.isIntersecting) { setVisible(true); obs.disconnect(); } }, { threshold: 0.1 });
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  const initial = { opacity: 0, y: direction === "up" ? 24 : 0, x: direction === "left" ? -24 : direction === "right" ? 24 : 0 };
  return (
    <div ref={ref} className={className}>
      <motion.div initial={initial} animate={visible ? { opacity: 1, y: 0, x: 0 } : initial} transition={{ duration: 0.55, delay, ease: "easeOut" }}>
        {children}
      </motion.div>
    </div>
  );
}
