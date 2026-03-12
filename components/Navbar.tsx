"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";

const LINKS = [
  { href: "/", label: "Inicio" },
  { href: "/catalogo", label: "Catálogo" },
  { href: "/nosotros", label: "Nosotros" },
  { href: "/contacto", label: "Contacto" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const path = usePathname();

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);

  return (
    <>
      {/* Promo bar */}
      <div className="promo-bar">
        🔥 Liquidación — Hasta <strong>30% OFF</strong> en cargueros &nbsp;·&nbsp;
        <strong>Financiamiento desde S/ 180/mes</strong> &nbsp;·&nbsp;
        <a href="tel:+51944123456" style={{ color: "var(--gold-lt)", textDecoration: "none", fontWeight: 600 }}>📞 +51 944 123 456</a>
      </div>

      <nav style={{
        position: "sticky", top: 0, left: 0, right: 0, zIndex: 500,
        background: "rgba(255,255,255,0.98)", backdropFilter: "blur(12px)",
        borderBottom: "1px solid var(--border)",
        boxShadow: scrolled ? "0 2px 12px rgba(7,26,71,.07)" : "none",
        transition: "box-shadow 0.3s",
      }}>
        <div className="container" style={{ display: "flex", alignItems: "center", height: "68px", gap: "32px" }}>
          <Link href="/" style={{ textDecoration: "none", flexShrink: 0 }}>
            <Image src="/logo.png" alt="JIAPENG Motos y Cargueros" width={118} height={50} style={{ objectFit: "contain", display: "block" }} priority />
          </Link>

          <ul style={{ display: "flex", gap: "2px", listStyle: "none", alignItems: "center", flex: 1 }} className="hide-mobile">
            {LINKS.map(l => (
              <li key={l.href}>
                <Link href={l.href} style={{
                  color: path === l.href ? "var(--blue-800)" : "var(--gray-700)",
                  textDecoration: "none", fontSize: "14px", fontWeight: 500,
                  padding: "6px 14px", borderRadius: "4px", display: "block",
                  background: path === l.href ? "var(--blue-50)" : "transparent",
                  transition: "all .15s",
                }}>
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>

          <div style={{ display: "flex", gap: "10px", alignItems: "center", flexShrink: 0 }} className="hide-mobile">
            <a href="https://wa.me/51944123456" target="_blank" rel="noopener noreferrer" style={{ textDecoration: "none" }}>
              <button className="btn-wa" style={{ padding: "9px 16px", fontSize: "13px" }}>💬 WhatsApp</button>
            </a>
            <Link href="/catalogo" style={{ textDecoration: "none" }}>
              <button className="btn-primary" style={{ padding: "9px 18px", fontSize: "13px" }}>Ver Catálogo</button>
            </Link>
          </div>

          <button onClick={() => setMobileOpen(!mobileOpen)} className="show-mobile"
            style={{ background: "none", border: "1px solid var(--border)", color: "var(--text)", cursor: "pointer", padding: "7px", borderRadius: "4px", marginLeft: "auto" }}>
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>

      {/* Mobile overlay */}
      <div style={{ position: "fixed", inset: 0, zIndex: 490, background: "rgba(0,0,0,.45)", opacity: mobileOpen ? 1 : 0, pointerEvents: mobileOpen ? "all" : "none", transition: "opacity .25s" }} onClick={() => setMobileOpen(false)} />
      {/* Mobile drawer */}
      <div style={{ position: "fixed", top: 0, right: 0, bottom: 0, zIndex: 495, width: "280px", background: "#fff", boxShadow: "-4px 0 24px rgba(0,0,0,.12)", transform: mobileOpen ? "translateX(0)" : "translateX(100%)", transition: "transform .3s", padding: "20px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "24px" }}>
          <Image src="/logo.png" alt="JIAPENG" width={100} height={42} style={{ objectFit: "contain" }} />
          <button onClick={() => setMobileOpen(false)} style={{ background: "none", border: "none", cursor: "pointer", color: "var(--gray-500)" }}><X size={20} /></button>
        </div>
        {LINKS.map(l => (
          <Link key={l.href} href={l.href} onClick={() => setMobileOpen(false)} style={{ display: "block", color: path === l.href ? "var(--blue-800)" : "var(--gray-800)", textDecoration: "none", fontSize: "15px", fontWeight: 600, padding: "13px 0", borderBottom: "1px solid var(--border)" }}>
            {l.label}
          </Link>
        ))}
        <div style={{ marginTop: "20px", display: "flex", flexDirection: "column", gap: "10px" }}>
          <Link href="/catalogo" onClick={() => setMobileOpen(false)} style={{ textDecoration: "none" }}><button className="btn-primary" style={{ width: "100%", padding: "12px" }}>Ver Catálogo</button></Link>
          <a href="https://wa.me/51944123456" target="_blank" rel="noopener noreferrer" style={{ textDecoration: "none" }}><button className="btn-wa" style={{ width: "100%", padding: "12px", justifyContent: "center" }}>💬 WhatsApp</button></a>
        </div>
      </div>

      <style>{`
        @media(max-width:900px){ .hide-mobile{display:none!important} }
        @media(min-width:901px){ .show-mobile{display:none!important} }
      `}</style>
    </>
  );
}
