"use client";
import Link from "next/link";
import { motion } from "framer-motion";
import { ChevronRight } from "lucide-react";
import Reveal from "@/components/Reveal";

const TIMELINE = [
  { year: "2008", title: "Fundación en Yurimaguas", desc: "Primera tienda con 3 modelos de cargueros en el corazón de Loreto. El inicio de una historia de servicio al poblador amazónico." },
  { year: "2012", title: "Expansión a Pucallpa", desc: "Segunda tienda en Ucayali. Más de 500 clientes activos y primer taller de servicio técnico propio." },
  { year: "2016", title: "Red de distribuidores", desc: "Cobertura en toda la Amazonía y primeras ciudades andinas. La marca JIAPENG ya era sinónimo de carguero en el norte del Perú." },
  { year: "2020", title: "Línea eléctrica JIAPENG", desc: "Lanzamiento de la primera línea de motos eléctricas adaptadas al clima tropical y las necesidades del usuario amazónico." },
  { year: "2023", title: "+50,000 cargueros vendidos", desc: "Hito histórico: el mayor volumen de cargueros vendidos en la región amazónica peruana en un solo año fiscal." },
  { year: "2025", title: "Transformación digital", desc: "Relanzamiento web con e-commerce, cotizador formal con analytics y gestión digital de toda la red de distribución." },
];

export default function NosotrosPage() {
  return (
    <div style={{ background: "var(--white)" }}>
      {/* Header */}
      <div style={{ background: "var(--blue-900)", padding: "56px 0 48px", borderBottom: "3px solid var(--gold)" }}>
        <div className="container">
          <div style={{ display: "flex", alignItems: "center", gap: "8px", fontSize: "13px", color: "rgba(255,255,255,.5)", marginBottom: "10px" }}>
            <Link href="/" style={{ color: "rgba(255,255,255,.5)", textDecoration: "none" }}>Inicio</Link>
            <ChevronRight size={12} />
            <span style={{ color: "#fff" }}>Nosotros</span>
          </div>
          <h1 style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "clamp(36px, 5vw, 56px)", letterSpacing: "2px", color: "#fff", lineHeight: 1, marginBottom: "10px" }}>
            Quiénes Somos
          </h1>
          <p style={{ fontSize: "15px", color: "rgba(255,255,255,.65)", maxWidth: "560px", lineHeight: "1.7" }}>
            JIAPENG nació en la selva peruana para resolver el transporte del poblador amazónico. Más de 15 años liderando el mercado de cargueros.
          </p>
        </div>
      </div>

      {/* Stats */}
      <div style={{ background: "var(--white)", borderBottom: "1px solid var(--border)" }}>
        <div className="container">
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: "0" }} className="stats-grid">
            {[["50K+","Cargueros vendidos"],["100+","Distribuidores"],["15","Años en el mercado"],["2K+","Ítems en repuestos"]].map(([n,l],i) => (
              <div key={i} style={{ padding: "28px 20px", textAlign: "center", borderRight: i<3 ? "1px solid var(--border)" : "none" }}>
                <div style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "42px", color: "var(--blue-800)", lineHeight: 1, marginBottom: "4px" }}>{n}</div>
                <div style={{ fontSize: "12px", color: "var(--gray-500)", textTransform: "uppercase", letterSpacing: "1px", fontWeight: 600 }}>{l}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Misión / Visión */}
      <section style={{ padding: "72px 0", background: "var(--gray-50)", borderBottom: "1px solid var(--border)" }}>
        <div className="container">
          <Reveal>
            <div style={{ textAlign: "center", marginBottom: "40px" }}>
              <span className="sec-tag">Lo que nos mueve</span>
              <h2 className="sec-title">Misión y <span className="acc">Visión</span></h2>
            </div>
          </Reveal>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "24px" }} className="two-col-grid">
            {[
              { ic: "🎯", title: "Misión", text: "Proveer a los pobladores amazónicos de motos de alta calidad con soporte real en toda la región. Una herramienta que mejora la calidad de vida de miles de familias peruanas.", accent: "var(--blue-800)" },
              { ic: "🔭", title: "Visión", text: "Ser la marca líder en motos de la Amazonía peruana para 2030, liderando la transición hacia la movilidad eléctrica y sostenible en zonas rurales y urbanas.", accent: "var(--gold)" },
            ].map(v => (
              <Reveal key={v.title}>
                <div style={{ padding: "32px", background: "var(--white)", border: "1px solid var(--border)", borderRadius: "10px", borderTop: `3px solid ${v.accent}`, boxShadow: "var(--shadow)" }}>
                  <div style={{ fontSize: "28px", marginBottom: "12px" }}>{v.ic}</div>
                  <h3 style={{ fontSize: "22px", fontWeight: 800, color: "var(--text)", marginBottom: "10px" }}>{v.title}</h3>
                  <p style={{ fontSize: "14px", color: "var(--gray-600)", lineHeight: "1.8" }}>{v.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section style={{ padding: "72px 0", background: "var(--white)" }}>
        <div className="container">
          <Reveal>
            <div style={{ textAlign: "center", marginBottom: "48px" }}>
              <span className="sec-tag">Nuestra historia</span>
              <h2 className="sec-title">15 años de <span className="acc">trayectoria</span></h2>
            </div>
          </Reveal>
          <div style={{ maxWidth: "800px", margin: "0 auto", position: "relative" }}>
            <div style={{ position: "absolute", left: "50%", top: 0, bottom: 0, width: "2px", background: "linear-gradient(180deg, var(--blue-700), var(--blue-100))", transform: "translateX(-50%)" }} />
            {TIMELINE.map((item, i) => (
              <Reveal key={i} delay={i * 0.07} direction={i % 2 === 0 ? "left" : "right"}>
                <div style={{ display: "flex", justifyContent: i % 2 === 0 ? "flex-start" : "flex-end", marginBottom: "28px", position: "relative" }}>
                  <div style={{ width: "46%", padding: "20px 24px", background: "var(--white)", border: "1px solid var(--border)", borderRadius: "8px", boxShadow: "var(--shadow)" }}>
                    <div style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "30px", color: "var(--blue-800)", lineHeight: 1, marginBottom: "6px" }}>{item.year}</div>
                    <h4 style={{ fontWeight: 700, fontSize: "15px", color: "var(--text)", marginBottom: "6px" }}>{item.title}</h4>
                    <p style={{ fontSize: "13px", color: "var(--gray-600)", lineHeight: "1.65" }}>{item.desc}</p>
                  </div>
                  <div style={{ position: "absolute", left: "50%", top: "20px", transform: "translateX(-50%)", width: "12px", height: "12px", background: "var(--blue-700)", borderRadius: "50%", border: "3px solid var(--white)", boxShadow: "0 0 0 2px var(--blue-700)", zIndex: 2 }} />
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Valores */}
      <section style={{ padding: "72px 0", background: "var(--gray-50)", borderTop: "1px solid var(--border)" }}>
        <div className="container">
          <Reveal>
            <div style={{ textAlign: "center", marginBottom: "40px" }}>
              <span className="sec-tag">Lo que nos define</span>
              <h2 className="sec-title">Nuestros <span className="acc">Valores</span></h2>
            </div>
          </Reveal>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(220px,1fr))", gap: "20px", marginBottom: "48px" }}>
            {[
              { ic: "🤝", t: "Compromiso", d: "Con el cliente, con la región y con la calidad de cada moto que sale de nuestros distribuidores." },
              { ic: "💪", t: "Resistencia", d: "Igual que nuestras motos, somos duros. Construidos para aguantar las condiciones más exigentes." },
              { ic: "🌿", t: "Sostenibilidad", d: "Apuntamos a la movilidad limpia. Nuestra línea eléctrica es el futuro de la Amazonía." },
              { ic: "📍", t: "Localidad", d: "Somos de la selva, para la selva. Conocemos las rutas, el clima y las necesidades reales." },
            ].map((v, i) => (
              <Reveal key={i} delay={i * 0.07}>
                <div style={{ padding: "24px 20px", background: "var(--white)", border: "1px solid var(--border)", borderRadius: "8px", boxShadow: "var(--shadow)", transition: "all .25s" }}
                  onMouseEnter={e => { const el = e.currentTarget as HTMLElement; el.style.transform = "translateY(-4px)"; el.style.boxShadow = "var(--shadow-md)"; el.style.borderColor = "var(--blue-300)"; }}
                  onMouseLeave={e => { const el = e.currentTarget as HTMLElement; el.style.transform = "translateY(0)"; el.style.boxShadow = "var(--shadow)"; el.style.borderColor = "var(--border)"; }}>
                  <div style={{ fontSize: "26px", marginBottom: "10px" }}>{v.ic}</div>
                  <h4 style={{ fontWeight: 700, fontSize: "15px", color: "var(--text)", marginBottom: "6px" }}>{v.t}</h4>
                  <p style={{ fontSize: "13px", color: "var(--gray-600)", lineHeight: "1.65" }}>{v.d}</p>
                </div>
              </Reveal>
            ))}
          </div>

          {/* CTA distribuidores */}
          <Reveal>
            <div style={{ padding: "36px 40px", background: "var(--blue-50)", border: "1px solid var(--blue-100)", borderRadius: "10px", display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: "20px" }}>
              <div>
                <h3 style={{ fontWeight: 800, fontSize: "20px", color: "var(--text)", marginBottom: "6px" }}>¿Quieres ser distribuidor JIAPENG?</h3>
                <p style={{ fontSize: "13px", color: "var(--gray-600)", maxWidth: "480px", lineHeight: "1.7" }}>
                  Únete a nuestra red de más de 100 distribuidores. Te damos soporte, stock inicial y capacitación técnica.
                </p>
              </div>
              <Link href="/contacto" style={{ textDecoration: "none" }}>
                <button className="btn-primary">Contactar para ser distribuidor</button>
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      <style>{`
        @media(max-width:768px){ .stats-grid{grid-template-columns:1fr 1fr !important;} .two-col-grid{grid-template-columns:1fr !important;} }
      `}</style>
    </div>
  );
}
