"use client";
import { useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowLeft, ChevronLeft, ChevronRight, ChevronRight as CR, Shield, Zap, Package, Send, Star, Heart, Share2, Check } from "lucide-react";
import { MOTOS } from "@/lib/data";
import MotoCard from "@/components/MotoCard";

export default function ProductoPage() {
  const { slug } = useParams<{ slug: string }>();
  const moto = MOTOS.find(m => m.slug === slug);
  const [imgIdx, setImgIdx] = useState(0);
  const [saved, setSaved] = useState(false);

  if (!moto) return (
    <div style={{ padding: "140px 40px", textAlign: "center" }}>
      <h1 style={{ fontSize: "28px", fontWeight: 800, marginBottom: "12px" }}>Modelo no encontrado</h1>
      <Link href="/catalogo"><button className="btn-primary">Volver al catálogo</button></Link>
    </div>
  );

  const similar = MOTOS.filter(m => m.cat === moto.cat && m.id !== moto.id).slice(0, 3);
  const savings = moto.old ? parseInt(moto.old.replace(/\D/g, "")) - moto.precio : 0;

  const specs = [
    { icon: <Zap size={13} />, label: "Motor / Tipo", val: moto.cc },
    { icon: "🎨", label: "Color", val: moto.color },
    { icon: "⚖️", label: "Peso", val: moto.peso },
    ...(moto.carga ? [{ icon: <Package size={13} />, label: "Cap. de carga", val: moto.carga }] : []),
    { icon: <Shield size={13} />, label: "Garantía", val: moto.garantia },
    { icon: "🏭", label: "Marca", val: moto.brand },
    { icon: "🏷️", label: "Categoría", val: moto.cat },
    { icon: "🏃", label: "Uso recomendado", val: moto.tipo },
  ];

  return (
    <div style={{ background: "var(--gray-50)", minHeight: "100vh" }}>
      {/* Breadcrumb */}
      <div style={{ background: "var(--white)", borderBottom: "1px solid var(--border)", padding: "12px 0" }}>
        <div className="container">
          <div style={{ display: "flex", alignItems: "center", gap: "6px", fontSize: "13px", color: "var(--gray-500)" }}>
            <Link href="/" style={{ color: "var(--gray-500)", textDecoration: "none" }}>Inicio</Link>
            <CR size={12} />
            <Link href="/catalogo" style={{ color: "var(--gray-500)", textDecoration: "none" }}>Catálogo</Link>
            <CR size={12} />
            <span style={{ color: "var(--text)", fontWeight: 500 }}>{moto.name}</span>
          </div>
        </div>
      </div>

      <div className="container" style={{ padding: "32px 40px" }}>
        {/* ── MAIN GRID ── */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "48px", alignItems: "start", marginBottom: "56px", background: "var(--white)", borderRadius: "12px", border: "1px solid var(--border)", padding: "40px", boxShadow: "var(--shadow)" }} className="detail-grid">

          {/* Gallery */}
          <div>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} style={{ position: "relative", height: "380px", background: "linear-gradient(135deg, var(--blue-50), #dce8f8)", borderRadius: "8px", display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden", border: "1px solid var(--border)", marginBottom: "12px" }}>
              <motion.div key={imgIdx} initial={{ scale: 0.85, opacity: 0 }} animate={{ scale: 1, opacity: 0.9 }} transition={{ duration: 0.3 }} style={{ fontSize: "160px", filter: "drop-shadow(0 8px 24px rgba(13,44,110,.2))" }}>
                {moto.imgs[imgIdx]}
              </motion.div>

              {moto.badge && (
                <div style={{ position: "absolute", top: "12px", left: "12px" }}>
                  <span className={`c-badge ${moto.badgeType === "new" ? "new" : moto.badgeType === "top" ? "top" : "discount"}`}>{moto.badge}</span>
                </div>
              )}

              {moto.imgs.length > 1 && (
                <>
                  <button onClick={() => setImgIdx(i => (i - 1 + moto.imgs.length) % moto.imgs.length)} style={{ position: "absolute", left: "10px", top: "50%", transform: "translateY(-50%)", background: "rgba(255,255,255,.9)", border: "1px solid var(--border)", color: "var(--text)", width: "32px", height: "32px", borderRadius: "50%", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "var(--shadow)" }}>
                    <ChevronLeft size={14} />
                  </button>
                  <button onClick={() => setImgIdx(i => (i + 1) % moto.imgs.length)} style={{ position: "absolute", right: "10px", top: "50%", transform: "translateY(-50%)", background: "rgba(255,255,255,.9)", border: "1px solid var(--border)", color: "var(--text)", width: "32px", height: "32px", borderRadius: "50%", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "var(--shadow)" }}>
                    <ChevronRight size={14} />
                  </button>
                </>
              )}
            </motion.div>

            <div style={{ display: "flex", gap: "8px", marginBottom: "16px" }}>
              {moto.imgs.map((img, i) => (
                <div key={i} className={`img-thumb ${imgIdx === i ? "active" : ""}`} onClick={() => setImgIdx(i)}>{img}</div>
              ))}
            </div>

            <div style={{ display: "flex", gap: "8px" }}>
              <button onClick={() => setSaved(s => !s)} style={{ display: "flex", alignItems: "center", gap: "6px", background: saved ? "var(--blue-50)" : "var(--white)", border: `1px solid ${saved ? "var(--blue-500)" : "var(--border)"}`, color: saved ? "var(--blue-700)" : "var(--gray-600)", padding: "7px 14px", borderRadius: "4px", cursor: "pointer", fontSize: "13px", fontWeight: 500, transition: "all .15s" }}>
                <Heart size={13} fill={saved ? "var(--blue-700)" : "none"} /> {saved ? "Guardado" : "Guardar"}
              </button>
              <button style={{ display: "flex", alignItems: "center", gap: "6px", background: "var(--white)", border: "1px solid var(--border)", color: "var(--gray-600)", padding: "7px 14px", borderRadius: "4px", cursor: "pointer", fontSize: "13px", fontWeight: 500, transition: "all .15s" }}
                onMouseEnter={e => { const el = e.currentTarget as HTMLElement; el.style.borderColor = "var(--blue-500)"; el.style.color = "var(--blue-700)"; }}
                onMouseLeave={e => { const el = e.currentTarget as HTMLElement; el.style.borderColor = "var(--border)"; el.style.color = "var(--gray-600)"; }}>
                <Share2 size={13} /> Compartir
              </button>
            </div>
          </div>

          {/* Info */}
          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.1 }}>
            <div style={{ marginBottom: "4px" }}>
              <span className="tag-pill">{moto.cat}</span>
            </div>
            <h1 style={{ fontSize: "clamp(26px, 3.5vw, 38px)", fontWeight: 800, color: "var(--text)", lineHeight: 1.1, marginBottom: "8px", letterSpacing: "-.5px" }}>
              {moto.name}
            </h1>

            <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "16px" }}>
              <div style={{ display: "flex", gap: "2px" }}>
                {[...Array(5)].map((_, i) => <Star key={i} size={13} fill="var(--gold)" color="var(--gold)" />)}
              </div>
              <span style={{ fontSize: "13px", color: "var(--gray-500)" }}>4.9 (127 reseñas)</span>
            </div>

            {/* Price */}
            <div style={{ padding: "16px", background: "var(--blue-50)", border: "1px solid var(--blue-100)", borderRadius: "8px", marginBottom: "20px" }}>
              <div style={{ display: "flex", alignItems: "baseline", gap: "10px", marginBottom: "6px" }}>
                <span style={{ fontSize: "38px", fontWeight: 900, color: "var(--blue-900)", letterSpacing: "-1px" }}>{moto.precioF}</span>
                {moto.old && <span style={{ fontSize: "16px", color: "var(--gray-400)", textDecoration: "line-through" }}>{moto.old}</span>}
              </div>
              {savings > 0 && (
                <div style={{ display: "flex", alignItems: "center", gap: "4px", fontSize: "13px", color: "#059669", fontWeight: 600, marginBottom: "6px" }}>
                  <Check size={13} /> Ahorras S/ {savings.toLocaleString()} en esta oferta
                </div>
              )}
              <div style={{ fontSize: "13px", color: "var(--gray-600)" }}>
                💳 Financiamiento desde <strong style={{ color: "var(--blue-800)" }}>S/ {Math.round(moto.precio / 36)}/mes</strong> a 36 cuotas
              </div>
            </div>

            <p style={{ fontSize: "14px", color: "var(--gray-700)", lineHeight: "1.8", marginBottom: "20px" }}>{moto.desc}</p>

            {/* Specs */}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "8px", marginBottom: "24px" }}>
              {specs.map((s, i) => (
                <div key={i} style={{ display: "flex", alignItems: "center", gap: "8px", padding: "9px 12px", background: "var(--gray-50)", border: "1px solid var(--border)", borderRadius: "6px" }}>
                  <span style={{ color: "var(--blue-600)", flexShrink: 0 }}>{s.icon}</span>
                  <div>
                    <div style={{ fontSize: "10px", color: "var(--gray-500)", textTransform: "uppercase", letterSpacing: ".5px", fontWeight: 600 }}>{s.label}</div>
                    <div style={{ fontSize: "13px", color: "var(--text)", fontWeight: 600 }}>{s.val}</div>
                  </div>
                </div>
              ))}
            </div>

            {/* CTAs */}
            <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
              <a href="https://wa.me/51944123456" target="_blank" rel="noopener noreferrer" style={{ textDecoration: "none" }}>
                <button className="btn-wa" style={{ width: "100%", justifyContent: "center", fontSize: "15px", padding: "13px" }}>
                  💬 Consultar por WhatsApp
                </button>
              </a>
              <Link href={`/cotizar/${moto.slug}`} style={{ textDecoration: "none" }}>
                <button className="btn-primary" style={{ width: "100%", fontSize: "15px", padding: "13px", display: "flex", alignItems: "center", justifyContent: "center", gap: "8px" }}>
                  <Send size={14} /> Cotización formal
                </button>
              </Link>
            </div>

            <div style={{ display: "flex", gap: "16px", marginTop: "16px", flexWrap: "wrap" }}>
              {[["🛡️", "Garantía oficial"], ["🔧", "Repuestos disponibles"], ["💰", "Financiamiento"], ["📦", "Entrega a regiones"]].map(([ic, lb]) => (
                <div key={lb as string} style={{ display: "flex", alignItems: "center", gap: "4px", fontSize: "12px", color: "var(--gray-500)" }}>
                  {ic} {lb}
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Similar */}
        {similar.length > 0 && (
          <div style={{ marginBottom: "48px" }}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "24px" }}>
              <h2 style={{ fontSize: "22px", fontWeight: 800, color: "var(--text)" }}>Modelos similares</h2>
              <Link href="/catalogo" style={{ textDecoration: "none", fontSize: "14px", color: "var(--blue-700)", fontWeight: 600, display: "flex", alignItems: "center", gap: "4px" }}>
                Ver todos <CR size={14} />
              </Link>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(240px,1fr))", gap: "20px", marginBottom: "32px" }}>
              {similar.map(m => <MotoCard key={m.id} m={m} showOld={!!m.old} />)}
            </div>
          </div>
        )}

        {/* CTA */}
        <div style={{ padding: "32px 40px", background: "var(--blue-50)", border: "1px solid var(--blue-100)", borderRadius: "10px", display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: "16px" }}>
          <div>
            <h3 style={{ fontWeight: 700, fontSize: "18px", color: "var(--text)", marginBottom: "4px" }}>¿No encuentras lo que buscas?</h3>
            <p style={{ fontSize: "13px", color: "var(--gray-600)" }}>Un asesor te ayuda a elegir la moto perfecta para tu necesidad.</p>
          </div>
          <Link href="/contacto" style={{ textDecoration: "none" }}>
            <button className="btn-primary">Contactar asesor →</button>
          </Link>
        </div>
      </div>

      <style>{`@media(max-width:900px){ .detail-grid{ grid-template-columns:1fr !important; gap:28px !important; } }`}</style>
    </div>
  );
}
