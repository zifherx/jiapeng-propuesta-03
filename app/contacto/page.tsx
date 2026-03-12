"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MapPin, Phone, Mail, Clock, Send, CheckCircle, ChevronDown, ChevronRight } from "lucide-react";
import Link from "next/link";
import Reveal from "@/components/Reveal";
import { REGIONES } from "@/lib/data";

const FAQS = [
  { q: "¿Cuánto tiempo demora la entrega?", a: "Entrega inmediata en tiendas de Yurimaguas, Pucallpa e Iquitos. Para otras ciudades, coordinamos con distribuidores en 3-7 días hábiles." },
  { q: "¿Ofrecen financiamiento sin mucho trámite?", a: "Sí. Financiamiento directo JIAPENG y convenios bancarios. Solo DNI y boletas de trabajo. Aprobación en 24 horas." },
  { q: "¿Tienen repuestos disponibles?", a: "Más de 2,000 ítems en stock en Yurimaguas. Cualquier pieza específica la conseguimos en máximo 7 días hábiles." },
  { q: "¿Cuál es la garantía?", a: "Mínimo 12 meses en todos los modelos, hasta 24 meses en línea Premium. También ofrecemos garantía extendida adicional." },
  { q: "¿Puedo hacer una prueba de manejo?", a: "Sí, en nuestras tiendas de Yurimaguas y Pucallpa. Coordina con nosotros por WhatsApp o completa el formulario." },
];

export default function ContactoPage() {
  const [form, setForm] = useState({ nombre: "", celular: "", email: "", region: "", asunto: "", mensaje: "" });
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const set = (k: string, v: string) => setForm(f => ({ ...f, [k]: v }));

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    await new Promise(r => setTimeout(r, 1500));
    setLoading(false);
    setSent(true);
  };

  return (
    <div style={{ background: "var(--white)" }}>
      {/* Header */}
      <div style={{ background: "var(--blue-900)", padding: "56px 0 48px", borderBottom: "3px solid var(--gold)" }}>
        <div className="container">
          <div style={{ display: "flex", alignItems: "center", gap: "8px", fontSize: "13px", color: "rgba(255,255,255,.5)", marginBottom: "10px" }}>
            <Link href="/" style={{ color: "rgba(255,255,255,.5)", textDecoration: "none" }}>Inicio</Link>
            <ChevronRight size={12} />
            <span style={{ color: "#fff" }}>Contacto</span>
          </div>
          <h1 style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "clamp(36px,5vw,56px)", letterSpacing: "2px", color: "#fff", lineHeight: 1, marginBottom: "10px" }}>
            Hablemos
          </h1>
          <p style={{ fontSize: "15px", color: "rgba(255,255,255,.65)", maxWidth: "480px", lineHeight: "1.7" }}>
            ¿Dudas sobre modelos, repuestos o financiamiento? Te respondemos al toque.
          </p>
        </div>
      </div>

      {/* Contact info strip */}
      <div style={{ background: "var(--white)", borderBottom: "1px solid var(--border)" }}>
        <div className="container">
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: "0" }} className="contact-strip">
            {[
              [<MapPin size={16} />, "Dirección", "Jr. Comercio 340, Yurimaguas, Loreto"],
              [<Phone size={16} />, "Teléfono", "+51 944 123 456"],
              [<Mail size={16} />, "Correo", "ventas@jiapeng.com.pe"],
              [<Clock size={16} />, "Horario", "Lun – Sáb: 8AM – 7PM"],
            ].map(([ic, lb, vl], i) => (
              <div key={i} style={{ padding: "22px 20px", display: "flex", gap: "14px", alignItems: "flex-start", borderRight: i < 3 ? "1px solid var(--border)" : "none" }}>
                <div style={{ width: "40px", height: "40px", background: "var(--blue-50)", border: "1px solid var(--blue-100)", borderRadius: "8px", display: "flex", alignItems: "center", justifyContent: "center", color: "var(--blue-700)", flexShrink: 0 }}>
                  {ic as React.ReactNode}
                </div>
                <div>
                  <div style={{ fontSize: "11px", fontWeight: 700, color: "var(--gray-500)", textTransform: "uppercase", letterSpacing: "1px", marginBottom: "3px" }}>{String(lb)}</div>
                  <div style={{ fontSize: "13px", fontWeight: 600, color: "var(--text)" }}>{String(vl)}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Main content */}
      <section style={{ padding: "64px 0", background: "var(--gray-50)" }}>
        <div className="container">
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1.4fr", gap: "40px", alignItems: "start" }} className="contact-grid">

            {/* LEFT */}
            <Reveal direction="left">
              <div>
                {/* WhatsApp CTA */}
                <a href="https://wa.me/51944123456" target="_blank" rel="noopener noreferrer" style={{ textDecoration: "none" }}>
                  <div style={{ padding: "20px", background: "#f0fdf4", border: "1.5px solid #bbf7d0", borderRadius: "10px", display: "flex", alignItems: "center", gap: "16px", marginBottom: "24px", cursor: "pointer", transition: "all .2s" }}
                    onMouseEnter={e => (e.currentTarget as HTMLElement).style.background = "#dcfce7"}
                    onMouseLeave={e => (e.currentTarget as HTMLElement).style.background = "#f0fdf4"}>
                    <div style={{ width: "48px", height: "48px", background: "#25D366", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "22px", flexShrink: 0 }}>💬</div>
                    <div>
                      <div style={{ fontWeight: 700, fontSize: "15px", color: "#166534", marginBottom: "2px" }}>WhatsApp directo</div>
                      <div style={{ fontSize: "12px", color: "#4d7c0f" }}>Respuesta inmediata · +51 944 123 456</div>
                    </div>
                    <ChevronRight size={16} color="#16a34a" style={{ marginLeft: "auto" }} />
                  </div>
                </a>

                {/* Branches */}
                <div style={{ background: "var(--white)", border: "1px solid var(--border)", borderRadius: "10px", padding: "20px", marginBottom: "24px" }}>
                  <h4 style={{ fontWeight: 700, fontSize: "14px", color: "var(--text)", marginBottom: "14px" }}>Nuestras tiendas</h4>
                  {[
                    { city: "Yurimaguas, Loreto", addr: "Jr. Comercio 340", phone: "+51 944 123 456", status: "Abierto" },
                    { city: "Pucallpa, Ucayali", addr: "Av. Centenario 1250", phone: "+51 961 234 567", status: "Abierto" },
                    { city: "Iquitos, Loreto", addr: "Av. La Marina 890", phone: "+51 972 345 678", status: "Abierto" },
                  ].map((b, i) => (
                    <div key={i} style={{ paddingBottom: "12px", marginBottom: "12px", borderBottom: i < 2 ? "1px solid var(--border)" : "none" }}>
                      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "3px" }}>
                        <span style={{ fontWeight: 600, fontSize: "13px", color: "var(--text)" }}>{b.city}</span>
                        <span style={{ fontSize: "10px", background: "#f0fdf4", color: "#059669", fontWeight: 700, padding: "2px 7px", borderRadius: "20px" }}>{b.status}</span>
                      </div>
                      <div style={{ fontSize: "12px", color: "var(--gray-500)" }}>{b.addr} · {b.phone}</div>
                    </div>
                  ))}
                </div>

                {/* FAQ */}
                <div style={{ background: "var(--white)", border: "1px solid var(--border)", borderRadius: "10px", padding: "20px" }}>
                  <h4 style={{ fontWeight: 700, fontSize: "14px", color: "var(--text)", marginBottom: "4px" }}>Preguntas frecuentes</h4>
                  {FAQS.map((faq, i) => (
                    <div key={i} style={{ borderTop: "1px solid var(--border)" }}>
                      <button onClick={() => setOpenFaq(openFaq === i ? null : i)}
                        style={{ width: "100%", background: "none", border: "none", padding: "12px 0", display: "flex", alignItems: "center", justifyContent: "space-between", cursor: "pointer", textAlign: "left", gap: "8px" }}>
                        <span style={{ fontWeight: 600, fontSize: "13px", color: openFaq === i ? "var(--blue-800)" : "var(--text)" }}>{faq.q}</span>
                        <ChevronDown size={13} color="var(--gray-500)" style={{ transform: openFaq === i ? "rotate(180deg)" : "none", transition: "transform .2s", flexShrink: 0 }} />
                      </button>
                      <AnimatePresence>
                        {openFaq === i && (
                          <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} style={{ overflow: "hidden" }}>
                            <div style={{ paddingBottom: "12px", fontSize: "13px", color: "var(--gray-600)", lineHeight: "1.7" }}>{faq.a}</div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>

            {/* RIGHT — Form */}
            <Reveal direction="right" delay={0.08}>
              <div style={{ background: "var(--white)", border: "1px solid var(--border)", borderRadius: "10px", overflow: "hidden", boxShadow: "var(--shadow-md)" }}>
                <div style={{ height: "4px", background: "linear-gradient(90deg, var(--blue-800), var(--blue-500))" }} />
                <div style={{ padding: "32px" }}>
                  {sent ? (
                    <div style={{ textAlign: "center", padding: "32px 0" }}>
                      <div style={{ width: "64px", height: "64px", background: "#f0fdf4", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 16px" }}>
                        <CheckCircle size={32} color="#059669" />
                      </div>
                      <h3 style={{ fontSize: "22px", fontWeight: 800, marginBottom: "8px" }}>¡Mensaje enviado!</h3>
                      <p style={{ color: "var(--gray-500)", fontSize: "13px", lineHeight: "1.7", marginBottom: "20px" }}>
                        Te contactaremos en menos de 2 horas hábiles.
                      </p>
                      <button className="btn-outline-blue" onClick={() => { setSent(false); setForm({ nombre:"",celular:"",email:"",region:"",asunto:"",mensaje:"" }); }}>
                        Nueva consulta
                      </button>
                    </div>
                  ) : (
                    <form onSubmit={submit}>
                      <h2 style={{ fontSize: "20px", fontWeight: 800, color: "var(--text)", marginBottom: "4px" }}>Envíanos tu consulta</h2>
                      <p style={{ fontSize: "13px", color: "var(--gray-500)", marginBottom: "24px" }}>Te responderemos lo antes posible.</p>

                      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "14px", marginBottom: "14px" }}>
                        <div>
                          <label className="form-label">Nombre *</label>
                          <input className="form-input" type="text" placeholder="Tu nombre completo" required value={form.nombre} onChange={e => set("nombre", e.target.value)} />
                        </div>
                        <div>
                          <label className="form-label">Celular *</label>
                          <input className="form-input" type="tel" placeholder="+51 9XX XXX XXX" required value={form.celular} onChange={e => set("celular", e.target.value)} />
                        </div>
                      </div>

                      <div style={{ marginBottom: "14px" }}>
                        <label className="form-label">Correo electrónico</label>
                        <input className="form-input" type="email" placeholder="tu@correo.com" value={form.email} onChange={e => set("email", e.target.value)} />
                      </div>

                      <div style={{ marginBottom: "14px" }}>
                        <label className="form-label">Región / Ciudad *</label>
                        <select className="form-input" required value={form.region} onChange={e => set("region", e.target.value)} style={{ cursor: "pointer" }}>
                          <option value="">Selecciona tu región</option>
                          {REGIONES.map(r => <option key={r} value={r}>{r}</option>)}
                        </select>
                      </div>

                      <div style={{ marginBottom: "14px" }}>
                        <label className="form-label">Asunto</label>
                        <select className="form-input" value={form.asunto} onChange={e => set("asunto", e.target.value)} style={{ cursor: "pointer" }}>
                          <option value="">Seleccionar motivo</option>
                          {["Comprar una moto","Consulta de repuestos","Financiamiento","Servicio técnico","Ser distribuidor JIAPENG","Otro"].map(o => <option key={o} value={o}>{o}</option>)}
                        </select>
                      </div>

                      <div style={{ marginBottom: "20px" }}>
                        <label className="form-label">Mensaje *</label>
                        <textarea className="form-input" placeholder="¿En qué podemos ayudarte?" required value={form.mensaje} onChange={e => set("mensaje", e.target.value)} style={{ height: "110px", resize: "vertical" }} />
                      </div>

                      <button type="submit" className="btn-primary" disabled={loading}
                        style={{ width: "100%", fontSize: "15px", padding: "13px", display: "flex", alignItems: "center", justifyContent: "center", gap: "8px", opacity: loading ? 0.75 : 1 }}>
                        <Send size={14} /> {loading ? "Enviando..." : "Enviar consulta"}
                      </button>
                      <p style={{ fontSize: "11px", color: "var(--gray-400)", textAlign: "center", marginTop: "10px" }}>
                        🔒 Tus datos son confidenciales.
                      </p>
                    </form>
                  )}
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <style>{`
        @media(max-width:960px){ .contact-grid{grid-template-columns:1fr !important;} }
        @media(max-width:640px){ .contact-strip{grid-template-columns:1fr 1fr !important;} }
      `}</style>
    </div>
  );
}
