"use client";
import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { ChevronLeft, ChevronRight, ArrowRight } from "lucide-react";
import { HERO_SLIDES, STATS } from "@/lib/data";

export default function HeroCarousel() {
  const [current, setCurrent] = useState(0);
  const [dir, setDir] = useState(1);
  const [paused, setPaused] = useState(false);

  const go = useCallback((i: number) => {
    setDir(i > current ? 1 : -1);
    setCurrent(i);
  }, [current]);

  const next = useCallback(() => go((current + 1) % HERO_SLIDES.length), [current, go]);
  const prev = useCallback(() => go((current - 1 + HERO_SLIDES.length) % HERO_SLIDES.length), [current, go]);

  useEffect(() => {
    if (paused) return;
    const t = setInterval(next, 6000);
    return () => clearInterval(t);
  }, [paused, next]);

  const slide = HERO_SLIDES[current];

  return (
    <section
      style={{ position: "relative", height: "560px", overflow: "hidden", background: "var(--blue-900)" }}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <AnimatePresence mode="popLayout" custom={dir}>
        <motion.div key={slide.id} custom={dir}
          initial={{ x: dir > 0 ? "100%" : "-100%", opacity: 0 }}
          animate={{ x: 0, opacity: 1, transition: { duration: 0.6, ease: [0.4, 0, 0.2, 1] } }}
          exit={{ x: dir > 0 ? "-40%" : "40%", opacity: 0, transition: { duration: 0.45 } }}
          style={{ position: "absolute", inset: 0, background: "linear-gradient(120deg, #071A47 0%, #0D2C6E 45%, #1B3F8B 100%)" }}>

          {/* Subtle grid pattern */}
          <div style={{ position: "absolute", inset: 0, backgroundImage: "linear-gradient(rgba(255,255,255,.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.03) 1px, transparent 1px)", backgroundSize: "60px 60px" }} />

          {/* Gold accent line */}
          <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: "3px", background: "linear-gradient(90deg, var(--gold-lt), var(--gold), transparent)" }} />

          {/* Big emoji decoration */}
          <motion.div
            initial={{ x: 120, opacity: 0 }} animate={{ x: 0, opacity: 0.15 }}
            transition={{ duration: 0.8 }}
            style={{ position: "absolute", right: "3%", top: "50%", transform: "translateY(-50%)", fontSize: "min(38vw, 400px)", lineHeight: 1, pointerEvents: "none", filter: "grayscale(20%)" }}>
            {slide.emoji}
          </motion.div>

          {/* Discount badge */}
          {slide.discount && (
            <motion.div
              initial={{ scale: 0, rotate: -15 }} animate={{ scale: 1, rotate: -8 }}
              transition={{ delay: 0.4, type: "spring", stiffness: 220 }}
              style={{ position: "absolute", top: "12%", right: "8%", width: "108px", height: "108px", background: "#DC2626", borderRadius: "50%", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", zIndex: 10, boxShadow: "0 4px 24px rgba(220,38,38,.4)" }}>
              <span style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "38px", lineHeight: 1, color: "#fff" }}>{slide.discount}</span>
              <span style={{ fontSize: "10px", fontWeight: 700, letterSpacing: "2px", color: "rgba(255,255,255,.85)" }}>DCTO</span>
            </motion.div>
          )}

          {/* Content */}
          <div className="container" style={{ height: "100%", display: "flex", alignItems: "center" }}>
            <div style={{ maxWidth: "580px", position: "relative", zIndex: 5 }}>
              <motion.div initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.1 }}>
                <div style={{ display: "inline-flex", alignItems: "center", gap: "6px", background: "rgba(245,197,24,.15)", border: "1px solid rgba(245,197,24,.4)", color: "var(--gold-lt)", fontSize: "11px", fontWeight: 700, textTransform: "uppercase", letterSpacing: "2px", padding: "5px 12px", borderRadius: "20px", marginBottom: "16px" }}>
                  {slide.badge}
                </div>
              </motion.div>

              <motion.div initial={{ y: 28, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.18 }}>
                <h1 style={{ fontSize: "clamp(40px, 6vw, 68px)", fontWeight: 800, lineHeight: 1.05, color: "#fff", letterSpacing: "-1px", marginBottom: "14px" }}>
                  {slide.title}{" "}
                  <span style={{ color: "var(--gold-lt)" }}>{slide.accent}</span>
                  <br />
                  <span style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "0.7em", letterSpacing: "2px", color: "rgba(255,255,255,.55)" }}>{slide.outline}</span>
                </h1>
              </motion.div>

              <motion.p initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.25 }}
                style={{ fontSize: "16px", color: "rgba(255,255,255,.7)", lineHeight: "1.7", marginBottom: "28px", maxWidth: "460px" }}>
                {slide.sub}
              </motion.p>

              <motion.div initial={{ y: 16, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.32 }}
                style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
                <Link href="/catalogo" style={{ textDecoration: "none" }}>
                  <button className="btn-gold" style={{ fontSize: "15px", padding: "12px 28px", display: "inline-flex", alignItems: "center", gap: "6px" }}>
                    Ver Catálogo <ArrowRight size={15} />
                  </button>
                </Link>
                <Link href="/contacto" style={{ textDecoration: "none" }}>
                  <button className="btn-outline-white" style={{ fontSize: "15px", padding: "11px 28px" }}>
                    Cotizar ahora
                  </button>
                </Link>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Controls */}
      <button onClick={prev} style={{ position: "absolute", left: "16px", top: "50%", transform: "translateY(-50%)", zIndex: 20, background: "rgba(255,255,255,.12)", border: "1px solid rgba(255,255,255,.2)", color: "#fff", width: "38px", height: "38px", borderRadius: "50%", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", transition: "background .2s" }}
        onMouseEnter={e => (e.currentTarget as HTMLElement).style.background = "rgba(255,255,255,.25)"}
        onMouseLeave={e => (e.currentTarget as HTMLElement).style.background = "rgba(255,255,255,.12)"}>
        <ChevronLeft size={18} />
      </button>
      <button onClick={next} style={{ position: "absolute", right: "16px", top: "50%", transform: "translateY(-50%)", zIndex: 20, background: "rgba(255,255,255,.12)", border: "1px solid rgba(255,255,255,.2)", color: "#fff", width: "38px", height: "38px", borderRadius: "50%", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", transition: "background .2s" }}
        onMouseEnter={e => (e.currentTarget as HTMLElement).style.background = "rgba(255,255,255,.25)"}
        onMouseLeave={e => (e.currentTarget as HTMLElement).style.background = "rgba(255,255,255,.12)"}>
        <ChevronRight size={18} />
      </button>

      {/* Dots */}
      <div style={{ position: "absolute", bottom: "20px", left: "50%", transform: "translateX(-50%)", zIndex: 20, display: "flex", gap: "8px" }}>
        {HERO_SLIDES.map((_, i) => (
          <button key={i} onClick={() => go(i)}
            style={{ width: i === current ? "28px" : "8px", height: "8px", background: i === current ? "var(--gold-lt)" : "rgba(255,255,255,.35)", border: "none", cursor: "pointer", borderRadius: "4px", transition: "all .3s" }} />
        ))}
      </div>

      {/* Progress */}
      <motion.div key={current} initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: 6, ease: "linear" }}
        style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: "3px", background: "var(--gold-lt)", transformOrigin: "left", zIndex: 20, opacity: 0.7 }} />

      {/* Stats bottom bar */}
      <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, zIndex: 15, background: "rgba(7,26,71,.85)", backdropFilter: "blur(8px)", borderTop: "1px solid rgba(245,197,24,.2)" }}>
        <div className="container">
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "0" }}>
            {STATS.map((s, i) => (
              <div key={i} style={{ padding: "12px 0", textAlign: "center", borderRight: i < 3 ? "1px solid rgba(255,255,255,.1)" : "none" }}>
                <div style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "26px", color: "var(--gold-lt)", lineHeight: 1 }}>{s.num}</div>
                <div style={{ fontSize: "10px", color: "rgba(255,255,255,.55)", textTransform: "uppercase", letterSpacing: "1px", marginTop: "1px" }}>{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
