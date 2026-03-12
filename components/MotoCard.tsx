"use client";
import Link from "next/link";
import { Shield, Zap, Package, ChevronRight } from "lucide-react";
import type { Moto } from "@/lib/data";

export default function MotoCard({ m, showOld = false }: { m: Moto; showOld?: boolean }) {
  const badgeCls = m.badgeType === "new" ? "new" : m.badgeType === "top" ? "top" : "discount";

  return (
    <div className="moto-card">
      {m.badge && <div className={`c-badge ${badgeCls}`}>{m.badge}</div>}

      {/* Image area */}
      <Link href={`/catalogo/${m.slug}`} style={{ textDecoration: "none", display: "block" }}>
        <div style={{
          height: "200px", background: "linear-gradient(135deg, var(--blue-50) 0%, #dce8f8 100%)",
          display: "flex", alignItems: "center", justifyContent: "center",
          fontSize: "96px", overflow: "hidden", position: "relative", cursor: "pointer",
          borderBottom: "1px solid var(--border)",
        }}>
          <span style={{ filter: "drop-shadow(0 4px 12px rgba(13,44,110,.15))", transition: "transform .3s" }}
            className="card-emoji">{m.emoji}</span>
          <style>{`.moto-card:hover .card-emoji{ transform: scale(1.05); }`}</style>
        </div>
      </Link>

      <div style={{ padding: "16px" }}>
        {/* Category + tags */}
        <div style={{ display: "flex", alignItems: "center", gap: "6px", marginBottom: "6px" }}>
          <span className="tag-pill">{m.cat}</span>
          {m.carga && <span className="tag-pill" style={{ background: "var(--gold-bg)", color: "var(--gold)", borderColor: "#f0d88a" }}>Carga {m.carga}</span>}
        </div>

        {/* Name */}
        <Link href={`/catalogo/${m.slug}`} style={{ textDecoration: "none" }}>
          <h3 style={{ fontSize: "16px", fontWeight: 700, color: "var(--text)", marginBottom: "4px", lineHeight: "1.3", transition: "color .15s" }}
            onMouseEnter={e => (e.currentTarget as HTMLElement).style.color = "var(--blue-800)"}
            onMouseLeave={e => (e.currentTarget as HTMLElement).style.color = "var(--text)"}>
            {m.name}
          </h3>
        </Link>

        {/* Specs */}
        <div style={{ display: "flex", gap: "12px", marginBottom: "12px" }}>
          <span style={{ display: "flex", alignItems: "center", gap: "4px", fontSize: "12px", color: "var(--gray-600)" }}>
            <Zap size={11} color="var(--blue-600)" /> {m.cc}
          </span>
          <span style={{ display: "flex", alignItems: "center", gap: "4px", fontSize: "12px", color: "var(--gray-600)" }}>
            <Shield size={11} color="var(--blue-600)" /> {m.garantia}
          </span>
        </div>

        {/* Price */}
        <div style={{ display: "flex", alignItems: "baseline", gap: "8px", marginBottom: "14px" }}>
          <span style={{ fontSize: "22px", fontWeight: 800, color: "var(--blue-900)", fontFamily: "'Inter', sans-serif" }}>{m.precioF}</span>
          {showOld && m.old && (
            <span style={{ fontSize: "13px", color: "var(--gray-500)", textDecoration: "line-through" }}>{m.old}</span>
          )}
        </div>

        {/* Actions */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "8px" }}>
          <Link href={`/catalogo/${m.slug}`} style={{ textDecoration: "none" }}>
            <button className="btn-outline-blue" style={{ width: "100%", padding: "9px 10px", fontSize: "13px" }}>
              Ver detalle
            </button>
          </Link>
          <Link href={`/cotizar/${m.slug}`} style={{ textDecoration: "none" }}>
            <button className="btn-primary" style={{ width: "100%", padding: "9px 10px", fontSize: "13px" }}>
              Cotizar
            </button>
          </Link>
        </div>
      </div>
    </div>
  );
}
