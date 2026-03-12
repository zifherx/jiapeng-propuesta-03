"use client";
import { useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { motion } from "framer-motion";
import { ChevronRight, Send, CheckCircle, Shield, Clock, Phone, Zap, Package } from "lucide-react";
import { MOTOS, REGIONES } from "@/lib/data";

export default function CotizarPage() {
  const { slug } = useParams<{ slug: string }>();
  const moto = MOTOS.find(m => m.slug === slug);

  const [form, setForm] = useState({
    nombre: "", celular: "", email: "",
    region: "", tipo_uso: "", financiamiento: "no",
    plazo: "24", mensaje: "",
  });
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const set = (k: string, v: string) => {
    setForm(f => ({ ...f, [k]: v }));
    if (errors[k]) setErrors(e => { const n = { ...e }; delete n[k]; return n; });
  };

  const validate = () => {
    const e: Record<string, string> = {};
    if (!form.nombre.trim()) e.nombre = "El nombre es requerido";
    if (!form.celular.trim()) e.celular = "El celular es requerido";
    if (!form.region) e.region = "Selecciona tu región";
    return e;
  };

  const submit = async (ev: React.FormEvent) => {
    ev.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setLoading(true);
    // --- Aquí integrar con Formspree, EmailJS, o tu backend ---
    // fetch('/api/cotizar', { method: 'POST', body: JSON.stringify({ moto: moto?.slug, ...form }) })
    await new Promise(r => setTimeout(r, 1600));
    setLoading(false);
    setSent(true);
    // --- Aquí disparar evento de analytics ---
    // window.gtag('event', 'cotizacion_enviada', { moto: moto?.slug, region: form.region });
  };

  if (!moto) return (
    <div style={{ padding: "140px 40px", textAlign: "center" }}>
      <h1 style={{ fontSize: "24px", fontWeight: 800, marginBottom: "12px" }}>Modelo no encontrado</h1>
      <Link href="/catalogo"><button className="btn-primary">Ver catálogo</button></Link>
    </div>
  );

  const cuota36 = Math.round(moto.precio / 36);
  const cuota24 = Math.round(moto.precio / 24);

  return (
    <div style={{ background: "var(--gray-50)", minHeight: "100vh" }}>
      {/* Breadcrumb */}
      <div style={{ background: "var(--white)", borderBottom: "1px solid var(--border)", padding: "12px 0" }}>
        <div className="container">
          <div style={{ display: "flex", alignItems: "center", gap: "6px", fontSize: "13px", color: "var(--gray-500)" }}>
            <Link href="/" style={{ color: "var(--gray-500)", textDecoration: "none" }}>Inicio</Link>
            <ChevronRight size={12} />
            <Link href="/catalogo" style={{ color: "var(--gray-500)", textDecoration: "none" }}>Catálogo</Link>
            <ChevronRight size={12} />
            <Link href={`/catalogo/${moto.slug}`} style={{ color: "var(--gray-500)", textDecoration: "none" }}>{moto.name}</Link>
            <ChevronRight size={12} />
            <span style={{ color: "var(--text)", fontWeight: 500 }}>Cotizar</span>
          </div>
        </div>
      </div>

      {/* Header */}
      <div style={{ background: "var(--blue-900)", padding: "32px 0", borderBottom: "3px solid var(--gold)" }}>
        <div className="container">
          <h1 style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "36px", letterSpacing: "2px", color: "#fff", marginBottom: "4px" }}>
            Cotización Formal
          </h1>
          <p style={{ fontSize: "14px", color: "rgba(255,255,255,.6)" }}>
            Completa el formulario y un asesor JIAPENG te contactará en menos de 2 horas.
          </p>
        </div>
      </div>

      <div className="container" style={{ padding: "36px 40px" }}>
        {sent ? (
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }}
            style={{ maxWidth: "560px", margin: "0 auto", background: "var(--white)", border: "1px solid var(--border)", borderRadius: "12px", padding: "56px 40px", textAlign: "center", boxShadow: "var(--shadow-md)" }}>
            <div style={{ width: "72px", height: "72px", background: "#f0fdf4", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 20px" }}>
              <CheckCircle size={36} color="#059669" />
            </div>
            <h2 style={{ fontSize: "26px", fontWeight: 800, marginBottom: "10px", color: "var(--text)" }}>¡Cotización enviada!</h2>
            <p style={{ fontSize: "14px", color: "var(--gray-600)", lineHeight: "1.7", marginBottom: "8px" }}>
              Gracias, <strong>{form.nombre}</strong>. Un asesor JIAPENG de tu zona (<strong style={{ color: "var(--blue-700)" }}>{form.region}</strong>) te contactará pronto.
            </p>
            <p style={{ fontSize: "13px", color: "var(--gray-500)", marginBottom: "28px" }}>Número de referencia: <strong>JPC-{Date.now().toString().slice(-6)}</strong></p>
            <div style={{ display: "flex", gap: "10px", justifyContent: "center", flexWrap: "wrap" }}>
              <Link href="/catalogo" style={{ textDecoration: "none" }}><button className="btn-outline-blue">Ver más modelos</button></Link>
              <a href="https://wa.me/51944123456" target="_blank" rel="noopener noreferrer" style={{ textDecoration: "none" }}><button className="btn-wa">💬 Hablar ahora</button></a>
            </div>
          </motion.div>
        ) : (
          <div style={{ display: "grid", gridTemplateColumns: "380px 1fr", gap: "32px", alignItems: "start" }} className="cotizar-layout">

            {/* LEFT — Product summary */}
            <div>
              {/* Product card */}
              <div style={{ background: "var(--white)", border: "1px solid var(--border)", borderRadius: "10px", padding: "24px", marginBottom: "20px", boxShadow: "var(--shadow)" }}>
                <div style={{ display: "flex", gap: "16px", alignItems: "flex-start", marginBottom: "16px" }}>
                  <div style={{ width: "80px", height: "80px", background: "var(--blue-50)", borderRadius: "8px", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "40px", flexShrink: 0 }}>
                    {moto.emoji}
                  </div>
                  <div>
                    <span className="tag-pill" style={{ marginBottom: "6px", display: "inline-block" }}>{moto.cat}</span>
                    <h3 style={{ fontSize: "18px", fontWeight: 800, color: "var(--text)", lineHeight: 1.2, marginBottom: "6px" }}>{moto.name}</h3>
                    <div style={{ fontSize: "24px", fontWeight: 900, color: "var(--blue-900)" }}>{moto.precioF}</div>
                    {moto.old && <div style={{ fontSize: "13px", color: "var(--gray-400)", textDecoration: "line-through" }}>{moto.old}</div>}
                  </div>
                </div>

                <div style={{ height: "1px", background: "var(--border)", marginBottom: "14px" }} />

                <div style={{ display: "flex", flexDirection: "column", gap: "8px", marginBottom: "16px" }}>
                  {[
                    [<Zap size={12} />, moto.cc],
                    [<Shield size={12} />, `Garantía ${moto.garantia}`],
                    ...(moto.carga ? [[<Package size={12} />, `Carga ${moto.carga}`]] as any : []),
                    ["🏭", moto.brand],
                  ].map(([ic, val], i) => (
                    <div key={i} style={{ display: "flex", alignItems: "center", gap: "8px", fontSize: "13px", color: "var(--gray-600)" }}>
                      <span style={{ color: "var(--blue-600)" }}>{ic as React.ReactNode}</span>
                      {String(val)}
                    </div>
                  ))}
                </div>

                <Link href={`/catalogo/${moto.slug}`} style={{ textDecoration: "none", fontSize: "13px", color: "var(--blue-700)", fontWeight: 600, display: "flex", alignItems: "center", gap: "4px" }}>
                  Ver ficha técnica completa <ChevronRight size={13} />
                </Link>
              </div>

              {/* Financing preview */}
              <div style={{ background: "var(--white)", border: "1px solid var(--border)", borderRadius: "10px", padding: "20px", marginBottom: "20px" }}>
                <div style={{ fontSize: "12px", fontWeight: 700, textTransform: "uppercase", letterSpacing: "1px", color: "var(--blue-700)", marginBottom: "12px" }}>💳 Opciones de pago estimadas</div>
                {[["Contado", moto.precioF, "Precio especial al contado"],
                  ["24 cuotas", `S/ ${cuota24}/mes`, "Financiamiento 24 meses"],
                  ["36 cuotas", `S/ ${cuota36}/mes`, "Financiamiento 36 meses"]].map(([label, price, note]) => (
                  <div key={label as string} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "8px 0", borderBottom: "1px solid var(--border)" }}>
                    <div>
                      <div style={{ fontSize: "13px", fontWeight: 600, color: "var(--text)" }}>{String(label)}</div>
                      <div style={{ fontSize: "11px", color: "var(--gray-500)" }}>{String(note)}</div>
                    </div>
                    <div style={{ fontSize: "15px", fontWeight: 800, color: "var(--blue-900)" }}>{String(price)}</div>
                  </div>
                ))}
                <p style={{ fontSize: "11px", color: "var(--gray-400)", marginTop: "8px" }}>* Estimado. El asesor confirmará condiciones exactas.</p>
              </div>

              {/* Trust */}
              <div style={{ background: "var(--blue-50)", border: "1px solid var(--blue-100)", borderRadius: "8px", padding: "16px" }}>
                {[
                  [<Clock size={13} />, "Respuesta en menos de 2 horas"],
                  [<Shield size={13} />, "Tus datos son confidenciales"],
                  [<Phone size={13} />, "Asesor asignado a tu región"],
                ].map(([ic, text], i) => (
                  <div key={i} style={{ display: "flex", alignItems: "center", gap: "8px", fontSize: "13px", color: "var(--blue-800)", marginBottom: i < 2 ? "8px" : 0 }}>
                    <span style={{ color: "var(--blue-600)" }}>{ic as React.ReactNode}</span>
                    {String(text)}
                  </div>
                ))}
              </div>
            </div>

            {/* RIGHT — Form */}
            <div style={{ background: "var(--white)", border: "1px solid var(--border)", borderRadius: "10px", padding: "32px", boxShadow: "var(--shadow)" }}>
              <div style={{ height: "4px", background: "linear-gradient(90deg, var(--blue-800), var(--blue-500))", borderRadius: "4px 4px 0 0", margin: "-32px -32px 28px" }} />
              <h2 style={{ fontSize: "22px", fontWeight: 800, color: "var(--text)", marginBottom: "6px" }}>Datos de contacto</h2>
              <p style={{ fontSize: "13px", color: "var(--gray-500)", marginBottom: "24px" }}>Los campos con * son obligatorios.</p>

              <form onSubmit={submit}>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px", marginBottom: "16px" }}>
                  <div>
                    <label className="form-label">Nombre completo *</label>
                    <input className="form-input" type="text" placeholder="Tu nombre" value={form.nombre} onChange={e => set("nombre", e.target.value)} style={{ borderColor: errors.nombre ? "#DC2626" : undefined }} />
                    {errors.nombre && <p style={{ color: "#DC2626", fontSize: "12px", marginTop: "4px" }}>{errors.nombre}</p>}
                  </div>
                  <div>
                    <label className="form-label">Celular *</label>
                    <input className="form-input" type="tel" placeholder="+51 9XX XXX XXX" value={form.celular} onChange={e => set("celular", e.target.value)} style={{ borderColor: errors.celular ? "#DC2626" : undefined }} />
                    {errors.celular && <p style={{ color: "#DC2626", fontSize: "12px", marginTop: "4px" }}>{errors.celular}</p>}
                  </div>
                </div>

                <div style={{ marginBottom: "16px" }}>
                  <label className="form-label">Correo electrónico</label>
                  <input className="form-input" type="email" placeholder="tu@correo.com" value={form.email} onChange={e => set("email", e.target.value)} />
                </div>

                <div style={{ marginBottom: "16px" }}>
                  <label className="form-label">Región / Ciudad *</label>
                  <select className="form-input" value={form.region} onChange={e => set("region", e.target.value)} style={{ cursor: "pointer", borderColor: errors.region ? "#DC2626" : undefined }}>
                    <option value="">Selecciona tu región</option>
                    {REGIONES.map(r => <option key={r} value={r}>{r}</option>)}
                  </select>
                  {errors.region && <p style={{ color: "#DC2626", fontSize: "12px", marginTop: "4px" }}>{errors.region}</p>}
                </div>

                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px", marginBottom: "16px" }}>
                  <div>
                    <label className="form-label">Uso principal</label>
                    <select className="form-input" value={form.tipo_uso} onChange={e => set("tipo_uso", e.target.value)} style={{ cursor: "pointer" }}>
                      <option value="">Seleccionar</option>
                      {["Carga / Trabajo", "Transporte personal", "Delivery", "Aventura / Turismo", "Uso mixto"].map(u => <option key={u} value={u}>{u}</option>)}
                    </select>
                  </div>
                  <div>
                    <label className="form-label">¿Requiere financiamiento?</label>
                    <select className="form-input" value={form.financiamiento} onChange={e => set("financiamiento", e.target.value)} style={{ cursor: "pointer" }}>
                      <option value="no">Pago al contado</option>
                      <option value="si">Sí, quiero financiarme</option>
                      <option value="consulta">Quiero saber las opciones</option>
                    </select>
                  </div>
                </div>

                {form.financiamiento === "si" && (
                  <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} style={{ marginBottom: "16px" }}>
                    <label className="form-label">Plazo preferido</label>
                    <select className="form-input" value={form.plazo} onChange={e => set("plazo", e.target.value)} style={{ cursor: "pointer" }}>
                      <option value="12">12 cuotas (~S/ {Math.round(moto.precio/12)}/mes)</option>
                      <option value="24">24 cuotas (~S/ {cuota24}/mes)</option>
                      <option value="36">36 cuotas (~S/ {cuota36}/mes)</option>
                    </select>
                  </motion.div>
                )}

                <div style={{ marginBottom: "24px" }}>
                  <label className="form-label">Mensaje adicional</label>
                  <textarea className="form-input" placeholder="¿Alguna pregunta o requerimiento especial?" value={form.mensaje} onChange={e => set("mensaje", e.target.value)}
                    style={{ height: "96px", resize: "vertical" }} />
                </div>

                <button type="submit" className="btn-primary" disabled={loading}
                  style={{ width: "100%", fontSize: "15px", padding: "14px", display: "flex", alignItems: "center", justifyContent: "center", gap: "8px", opacity: loading ? 0.75 : 1, transition: "opacity .2s" }}>
                  <Send size={15} /> {loading ? "Enviando cotización..." : "Enviar Cotización Formal"}
                </button>

                <p style={{ fontSize: "12px", color: "var(--gray-400)", textAlign: "center", marginTop: "12px" }}>
                  🔒 Tus datos son confidenciales. Solo se usarán para responder tu cotización.
                </p>
              </form>
            </div>
          </div>
        )}
      </div>

      <style>{`@media(max-width:900px){ .cotizar-layout{ grid-template-columns:1fr !important; } }`}</style>
    </div>
  );
}
