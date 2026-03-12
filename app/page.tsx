"use client";
import Link from "next/link";
import { ArrowRight, CheckCircle, Star } from "lucide-react";
import HeroCarousel from "@/components/HeroCarousel";
import Reveal from "@/components/Reveal";
import MotoCard from "@/components/MotoCard";
import { MOTOS, TESTIMONIOS } from "@/lib/data";

const LIQ = MOTOS.filter(m => m.badgeType === "discount").slice(0, 4);
const TOP = MOTOS.filter(m => m.badgeType === "top" || m.badgeType === "discount").slice(0, 3);
const NEW = MOTOS.filter(m => m.badgeType === "new").slice(0, 3);

const CATS = [
  { name: "Cargueros", sub: "5 modelos", emoji: "🚛", tag: "Carguero", hot: true },
  { name: "Street / Naked", sub: "3 modelos", emoji: "🏍️", tag: "Street" },
  { name: "Doble Propósito", sub: "2 modelos", emoji: "🏕️", tag: "Doble Propósito" },
  { name: "Eléctricas", sub: "2 modelos", emoji: "⚡", tag: "Eléctrica" },
  { name: "Scooters", sub: "1 modelo", emoji: "🛵", tag: "Scooter" },
  { name: "Repuestos", sub: "+2000 ítems", emoji: "🔧", tag: "" },
];

export default function HomePage() {
  return (
    <>
      <HeroCarousel />

      {/* ── BENEFITS STRIP ── */}
      <div style={{ background: "var(--white)", borderBottom: "1px solid var(--border)" }}>
        <div className="container">
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: "0" }} className="benefits-grid">
            {[
              ["🚚", "Entrega a todo el Perú", "Coordinamos envío a tu ciudad"],
              ["🛡️", "Garantía oficial", "Hasta 24 meses en todos los modelos"],
              ["💳", "Financiamiento rápido", "Desde S/ 180/mes sin tanto trámite"],
              ["🔧", "Repuestos 24/7", "Más de 2,000 ítems en stock"],
            ].map(([ic, t, s], i) => (
              <div key={i} style={{ padding: "16px 20px", display: "flex", gap: "12px", alignItems: "flex-start", borderRight: i < 3 ? "1px solid var(--border)" : "none" }}>
                <span style={{ fontSize: "20px", flexShrink: 0, marginTop: "1px" }}>{ic}</span>
                <div>
                  <div style={{ fontSize: "13px", fontWeight: 700, color: "var(--text)", marginBottom: "2px" }}>{t}</div>
                  <div style={{ fontSize: "12px", color: "var(--gray-500)", lineHeight: "1.4" }}>{s}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── LIQUIDACIÓN ── */}
      <section style={{ padding: "64px 0 72px", background: "var(--gray-50)" }}>
        <div className="container">
          <Reveal>
            <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", marginBottom: "32px", flexWrap: "wrap", gap: "12px" }}>
              <div>
                <span className="sec-tag">🔥 Oferta especial</span>
                <h2 className="sec-title">Unidades en <span className="acc">Liquidación</span></h2>
                <p style={{ fontSize: "14px", color: "var(--gray-600)", marginTop: "6px" }}>Solo por tiempo limitado. Stock hasta agotar.</p>
              </div>
              <Link href="/catalogo" style={{ textDecoration: "none" }}>
                <button className="btn-outline-blue" style={{ display: "inline-flex", alignItems: "center", gap: "6px" }}>
                  Ver todas las ofertas <ArrowRight size={14} />
                </button>
              </Link>
            </div>
          </Reveal>
          <Reveal delay={0.08}>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(260px,1fr))", gap: "20px" }}>
              {LIQ.map(m => <MotoCard key={m.id} m={m} showOld />)}
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── CATEGORÍAS ── */}
      <section style={{ padding: "72px 0", background: "var(--white)" }}>
        <div className="container">
          <Reveal>
            <div style={{ textAlign: "center", marginBottom: "36px" }}>
              <span className="sec-tag">Nuestro catálogo</span>
              <h2 className="sec-title">Elige tu <span className="acc">tipo de moto</span></h2>
            </div>
          </Reveal>
          <Reveal delay={0.08}>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: "16px" }} className="cats-grid">
              {CATS.map((c, i) => (
                <Link key={i} href={`/catalogo?cat=${encodeURIComponent(c.tag)}`} style={{ textDecoration: "none" }}>
                  <div style={{ position: "relative", padding: "24px 20px", background: "var(--white)", border: "1.5px solid var(--border)", borderRadius: "8px", cursor: "pointer", transition: "all .2s", display: "flex", alignItems: "center", gap: "16px" }}
                    onMouseEnter={e => { const el = e.currentTarget as HTMLElement; el.style.borderColor = "var(--blue-600)"; el.style.background = "var(--blue-50)"; el.style.transform = "translateY(-2px)"; el.style.boxShadow = "var(--shadow)"; }}
                    onMouseLeave={e => { const el = e.currentTarget as HTMLElement; el.style.borderColor = "var(--border)"; el.style.background = "var(--white)"; el.style.transform = "translateY(0)"; el.style.boxShadow = "none"; }}>
                    {c.hot && <div style={{ position: "absolute", top: "-8px", right: "12px", background: "#DC2626", color: "#fff", fontSize: "9px", fontWeight: 700, textTransform: "uppercase", letterSpacing: "1px", padding: "2px 8px", borderRadius: "20px" }}>Popular</div>}
                    <div style={{ width: "52px", height: "52px", background: "var(--blue-50)", borderRadius: "8px", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "24px", flexShrink: 0 }}>{c.emoji}</div>
                    <div>
                      <div style={{ fontWeight: 700, fontSize: "15px", color: "var(--text)", marginBottom: "3px" }}>{c.name}</div>
                      <div style={{ fontSize: "12px", color: "var(--gray-500)" }}>{c.sub}</div>
                    </div>
                    <ArrowRight size={16} color="var(--blue-600)" style={{ marginLeft: "auto", flexShrink: 0 }} />
                  </div>
                </Link>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── TOP + NUEVOS ── */}
      <section style={{ padding: "72px 0", background: "var(--gray-50)", borderTop: "1px solid var(--border)" }}>
        <div className="container">
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "56px" }} className="two-col-grid">
            <Reveal direction="left">
              <div>
                <span className="sec-tag">⭐ Más vendidos</span>
                <h2 className="sec-title" style={{ marginBottom: "24px" }}>Top <span className="acc">Ventas</span></h2>
                <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
                  {TOP.map((m, i) => (
                    <Link key={m.id} href={`/catalogo/${m.slug}`} style={{ textDecoration: "none" }}>
                      <div style={{ display: "flex", gap: "14px", padding: "14px 16px", background: "var(--white)", border: "1px solid var(--border)", borderRadius: "8px", cursor: "pointer", transition: "all .2s", alignItems: "center" }}
                        onMouseEnter={e => { const el = e.currentTarget as HTMLElement; el.style.borderColor = "var(--blue-500)"; el.style.boxShadow = "var(--shadow)"; }}
                        onMouseLeave={e => { const el = e.currentTarget as HTMLElement; el.style.borderColor = "var(--border)"; el.style.boxShadow = "none"; }}>
                        <div style={{ width: "44px", height: "44px", background: "var(--blue-50)", borderRadius: "6px", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "22px", flexShrink: 0 }}>{m.emoji}</div>
                        <div style={{ flex: 1 }}>
                          <div style={{ fontWeight: 700, fontSize: "14px", color: "var(--text)", marginBottom: "2px" }}>{m.name}</div>
                          <div style={{ fontSize: "12px", color: "var(--gray-500)" }}>{m.cat} · {m.cc}</div>
                        </div>
                        <div style={{ fontSize: "16px", fontWeight: 800, color: "var(--blue-900)", flexShrink: 0 }}>{m.precioF}</div>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            </Reveal>

            <Reveal direction="right" delay={0.08}>
              <div>
                <span className="sec-tag">⚡ Nuevos modelos</span>
                <h2 className="sec-title" style={{ marginBottom: "24px" }}>Recién <span className="acc">Llegados</span></h2>
                <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
                  {NEW.map(m => (
                    <Link key={m.id} href={`/catalogo/${m.slug}`} style={{ textDecoration: "none" }}>
                      <div style={{ display: "flex", gap: "14px", padding: "14px 16px", background: "var(--white)", border: "1px solid var(--border)", borderRadius: "8px", cursor: "pointer", transition: "all .2s", alignItems: "center" }}
                        onMouseEnter={e => { const el = e.currentTarget as HTMLElement; el.style.borderColor = "#059669"; el.style.boxShadow = "var(--shadow)"; }}
                        onMouseLeave={e => { const el = e.currentTarget as HTMLElement; el.style.borderColor = "var(--border)"; el.style.boxShadow = "none"; }}>
                        <div style={{ width: "44px", height: "44px", background: "#f0fdf4", borderRadius: "6px", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "22px", flexShrink: 0 }}>{m.emoji}</div>
                        <div style={{ flex: 1 }}>
                          <div style={{ fontWeight: 700, fontSize: "14px", color: "var(--text)", marginBottom: "2px" }}>{m.name}</div>
                          <div style={{ fontSize: "12px", color: "var(--gray-500)" }}>{m.cat} · {m.cc}</div>
                        </div>
                        <div style={{ fontSize: "11px", fontWeight: 700, color: "#059669", background: "#f0fdf4", padding: "3px 8px", borderRadius: "20px", flexShrink: 0 }}>NUEVO</div>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ── POR QUÉ ── */}
      <section style={{ padding: "72px 0", background: "var(--white)" }}>
        <div className="container">
          <Reveal>
            <div style={{ textAlign: "center", marginBottom: "40px" }}>
              <span className="sec-tag">¿Por qué elegirnos?</span>
              <h2 className="sec-title">Ventajas <span className="acc">JIAPENG</span></h2>
            </div>
          </Reveal>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(200px,1fr))", gap: "20px" }}>
            {[
              ["🔧", "Repuestos 24/7", "Más de 2,000 ítems en stock permanente."],
              ["🛡️", "Garantía extendida", "Hasta 24 meses en línea Premium."],
              ["🏪", "+100 Distribuidores", "Red nacional de servicio y venta."],
              ["✅", "Talleres Autorizados", "20+ mecánicos certificados JIAPENG."],
              ["⚡", "Financiamiento rápido", "Desde S/ 180/mes sin tanto trámite."],
              ["📦", "Entrega a regiones", "Coordinamos envío a toda la Amazonía."],
            ].map(([ic, tt, dd], i) => (
              <Reveal key={i} delay={i * 0.06}>
                <div style={{ padding: "24px 20px", background: "var(--white)", border: "1.5px solid var(--border)", borderRadius: "8px", borderTop: "3px solid var(--gold)", transition: "all .25s" }}
                  onMouseEnter={e => { const el = e.currentTarget as HTMLElement; el.style.transform = "translateY(-4px)"; el.style.boxShadow = "var(--shadow-md)"; el.style.borderColor = "var(--gold)"; }}
                  onMouseLeave={e => { const el = e.currentTarget as HTMLElement; el.style.transform = "translateY(0)"; el.style.boxShadow = "none"; el.style.borderColor = "var(--border)"; el.style.borderTopColor = "var(--gold)"; }}>
                  <div style={{ fontSize: "26px", marginBottom: "10px" }}>{ic}</div>
                  <h4 style={{ fontWeight: 700, fontSize: "14px", color: "var(--text)", marginBottom: "5px" }}>{tt}</h4>
                  <p style={{ fontSize: "12px", color: "var(--gray-600)", lineHeight: "1.6" }}>{dd}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── TESTIMONIOS ── */}
      <section style={{ padding: "72px 0", background: "var(--blue-900)" }}>
        <div className="container">
          <Reveal>
            <div style={{ textAlign: "center", marginBottom: "40px" }}>
              <span className="sec-tag" style={{ color: "var(--gold-lt)" }}>Opiniones reales</span>
              <h2 className="sec-title" style={{ color: "#fff" }}>Lo que dicen <span style={{ color: "var(--gold-lt)" }}>nuestros clientes</span></h2>
            </div>
          </Reveal>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(260px,1fr))", gap: "20px" }}>
            {TESTIMONIOS.map((t, i) => (
              <Reveal key={i} delay={i * 0.08}>
                <div style={{ background: "rgba(255,255,255,.06)", border: "1px solid rgba(255,255,255,.12)", borderRadius: "8px", padding: "24px", transition: "background .2s" }}
                  onMouseEnter={e => (e.currentTarget as HTMLElement).style.background = "rgba(255,255,255,.1)"}
                  onMouseLeave={e => (e.currentTarget as HTMLElement).style.background = "rgba(255,255,255,.06)"}>
                  <div style={{ display: "flex", gap: "2px", marginBottom: "12px" }}>
                    {[...Array(t.stars)].map((_, j) => <Star key={j} size={13} fill="var(--gold-lt)" color="var(--gold-lt)" />)}
                  </div>
                  <p style={{ fontSize: "13px", color: "rgba(255,255,255,.8)", lineHeight: "1.75", fontStyle: "italic", marginBottom: "16px" }}>"{t.text}"</p>
                  <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                    <div style={{ width: "36px", height: "36px", borderRadius: "50%", background: "var(--blue-700)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "16px", flexShrink: 0 }}>{t.emoji}</div>
                    <div>
                      <div style={{ fontWeight: 600, fontSize: "13px", color: "#fff" }}>{t.name}</div>
                      <div style={{ fontSize: "11px", color: "var(--gold-lt)" }}>{t.city}</div>
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section style={{ padding: "72px 0", background: "var(--white)", borderTop: "1px solid var(--border)" }}>
        <div className="container">
          <Reveal>
            <div style={{ textAlign: "center", padding: "56px 40px", background: "var(--blue-50)", border: "1px solid var(--blue-100)", borderRadius: "12px" }}>
              <span className="sec-tag">¿Listo para tu moto?</span>
              <h2 className="sec-title" style={{ marginBottom: "12px" }}>
                Llévate tu <span className="acc">JIAPENG</span> hoy
              </h2>
              <p style={{ color: "var(--gray-600)", fontSize: "15px", maxWidth: "460px", margin: "0 auto 28px", lineHeight: "1.7" }}>
                Financiamiento desde S/ 180/mes. Atención personalizada en toda la Amazonía peruana.
              </p>
              <div style={{ display: "flex", gap: "12px", justifyContent: "center", flexWrap: "wrap" }}>
                <Link href="/catalogo" style={{ textDecoration: "none" }}><button className="btn-primary" style={{ fontSize: "15px", padding: "12px 28px" }}>Ver Catálogo</button></Link>
                <Link href="/contacto" style={{ textDecoration: "none" }}><button className="btn-outline-blue" style={{ fontSize: "15px", padding: "11px 28px" }}>Contactar asesor</button></Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <style>{`
        @media(max-width:768px){
          .benefits-grid{ grid-template-columns:1fr 1fr !important; }
          .cats-grid{ grid-template-columns:1fr !important; }
          .two-col-grid{ grid-template-columns:1fr !important; }
        }
        @media(max-width:480px){ .benefits-grid{ grid-template-columns:1fr !important; } }
      `}</style>
    </>
  );
}
