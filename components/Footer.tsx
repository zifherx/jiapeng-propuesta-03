"use client";
import Link from "next/link";
import Image from "next/image";
import { MapPin, Phone, Mail, Clock } from "lucide-react";

export default function Footer() {
  return (
    <footer style={{ background: "var(--blue-900)", color: "#fff" }}>
      {/* Gold top line */}
      <div style={{ height: "3px", background: "linear-gradient(90deg, var(--gold-lt), var(--gold), transparent)" }} />

      <div className="container" style={{ padding: "56px 40px 40px" }}>
        <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr 1fr", gap: "48px", marginBottom: "40px" }} className="footer-grid">
          {/* Brand */}
          <div>
            <div style={{ marginBottom: "16px" }}>
              <Image src="/logo.png" alt="JIAPENG" width={110} height={46} style={{ objectFit: "contain", filter: "brightness(0) invert(1)", display: "block" }} />
            </div>
            <p style={{ fontSize: "13px", color: "rgba(255,255,255,.55)", lineHeight: "1.7", maxWidth: "240px", marginBottom: "20px" }}>
              Distribuidores oficiales de motos y cargueros en la Amazonía peruana desde 2008.
            </p>
            <div style={{ display: "flex", flexDirection: "column", gap: "9px" }}>
              {[
                [<MapPin size={13} />, "Jr. Comercio 340, Yurimaguas, Loreto"],
                [<Phone size={13} />, "+51 944 123 456"],
                [<Mail size={13} />, "ventas@jiapeng.com.pe"],
                [<Clock size={13} />, "Lun – Sáb: 8:00 AM – 7:00 PM"],
              ].map(([icon, text], i) => (
                <div key={i} style={{ display: "flex", alignItems: "flex-start", gap: "8px" }}>
                  <span style={{ color: "var(--gold-lt)", flexShrink: 0, marginTop: "1px" }}>{icon as React.ReactNode}</span>
                  <span style={{ fontSize: "12px", color: "rgba(255,255,255,.55)", lineHeight: "1.5" }}>{text as string}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Links */}
          {[
            ["Productos", [["Cargueros", "/catalogo"], ["Street / Naked", "/catalogo"], ["Doble Propósito", "/catalogo"], ["Eléctricas", "/catalogo"], ["Scooters", "/catalogo"]]],
            ["Empresa", [["Nosotros", "/nosotros"], ["Distribuidores", "/contacto"], ["Talleres Autorizados", "/contacto"], ["Financiamiento", "/contacto"], ["Blog", "/"]]],
            ["Soporte", [["Contacto", "/contacto"], ["Cotizar", "/catalogo"], ["Servicio Técnico", "/contacto"], ["Garantía", "/nosotros"], ["Reclamaciones", "/contacto"]]],
          ].map(([h, ls]) => (
            <div key={String(h)}>
              <h4 style={{ fontSize: "12px", fontWeight: 700, textTransform: "uppercase", letterSpacing: "2px", color: "var(--gold-lt)", marginBottom: "16px" }}>{String(h)}</h4>
              <ul style={{ listStyle: "none" }}>
                {(ls as [string, string][]).map(([label, href]) => (
                  <li key={label} style={{ marginBottom: "9px" }}>
                    <Link href={href} style={{ color: "rgba(255,255,255,.5)", textDecoration: "none", fontSize: "13px", transition: "color .15s" }}
                      onMouseEnter={e => e.currentTarget.style.color = "#fff"}
                      onMouseLeave={e => e.currentTarget.style.color = "rgba(255,255,255,.5)"}>
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div style={{ borderTop: "1px solid rgba(255,255,255,.08)", paddingTop: "24px", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "12px" }}>
          <p style={{ fontSize: "12px", color: "rgba(255,255,255,.35)" }}>© 2025 JIAPENG Motos & Cargueros. Todos los derechos reservados.</p>
          <div style={{ display: "flex", gap: "16px" }}>
            {["Política de Privacidad", "Términos y Condiciones"].map(t => (
              <Link key={t} href="#" style={{ fontSize: "11px", color: "rgba(255,255,255,.35)", textDecoration: "none" }}>{t}</Link>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        @media(max-width:960px){ .footer-grid{ grid-template-columns:1fr 1fr !important; row-gap:32px; } }
        @media(max-width:560px){ .footer-grid{ grid-template-columns:1fr !important; } }
      `}</style>
    </footer>
  );
}
