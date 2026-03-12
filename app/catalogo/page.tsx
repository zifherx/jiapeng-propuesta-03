"use client";
import { useState, useMemo, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Filter, SlidersHorizontal, ChevronDown, Search, X, ChevronRight } from "lucide-react";
import Link from "next/link";
import MotoCard from "@/components/MotoCard";
import { MOTOS } from "@/lib/data";

const CATS_LIST   = [...new Set(MOTOS.map(m => m.cat))];
const TIPOS_LIST  = [...new Set(MOTOS.map(m => m.tipo))];
const CCS_LIST    = [...new Set(MOTOS.map(m => m.cc))];
const GAR_LIST    = [...new Set(MOTOS.map(m => m.garantia))];

function FilterSection({ title, open, onToggle, count, children }: {
  title: string; open: boolean; onToggle: () => void; count?: number; children: React.ReactNode;
}) {
  return (
    <div style={{ borderBottom: "1px solid var(--border)", paddingBottom: "0" }}>
      <button onClick={onToggle} style={{ width: "100%", background: "none", border: "none", display: "flex", alignItems: "center", justifyContent: "space-between", padding: "13px 0", cursor: "pointer" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
          <span style={{ fontSize: "13px", fontWeight: 600, color: "var(--text)" }}>{title}</span>
          {count ? <span style={{ background: "var(--blue-700)", color: "#fff", fontSize: "10px", fontWeight: 700, width: "18px", height: "18px", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center" }}>{count}</span> : null}
        </div>
        <ChevronDown size={14} color="var(--gray-500)" style={{ transform: open ? "rotate(180deg)" : "none", transition: "transform .2s" }} />
      </button>
      <AnimatePresence>
        {open && (
          <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} style={{ overflow: "hidden" }}>
            <div style={{ paddingBottom: "12px" }}>{children}</div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function CatalogoContent() {
  const searchParams = useSearchParams();
  const initCat = searchParams.get("cat") || "";

  const [filters, setFilters] = useState({
    cats: initCat ? [initCat] : [] as string[],
    tipos: [] as string[],
    ccs: [] as string[],
    garantia: [] as string[],
    precioMin: 0,
    precioMax: 12000,
  });
  const [sort, setSort] = useState("relevancia");
  const [search, setSearch] = useState("");
  const [visible, setVisible] = useState(12);
  const [openSec, setOpenSec] = useState(["Categoría", "Cilindrada", "Precio"]);

  const toggleSec = (s: string) => setOpenSec(o => o.includes(s) ? o.filter(x => x !== s) : [...o, s]);
  const toggleCheck = (field: keyof typeof filters, val: string) => {
    setFilters(f => {
      const arr = f[field] as string[];
      return { ...f, [field]: arr.includes(val) ? arr.filter(x => x !== val) : [...arr, val] };
    });
    setVisible(12);
  };
  const clearAll = () => { setFilters({ cats: [], tipos: [], ccs: [], garantia: [], precioMin: 0, precioMax: 12000 }); setSearch(""); setVisible(12); };

  const filtered = useMemo(() => {
    let res = [...MOTOS];
    if (filters.cats.length) res = res.filter(m => filters.cats.includes(m.cat));
    if (filters.tipos.length) res = res.filter(m => filters.tipos.includes(m.tipo));
    if (filters.ccs.length) res = res.filter(m => filters.ccs.includes(m.cc));
    if (filters.garantia.length) res = res.filter(m => filters.garantia.includes(m.garantia));
    res = res.filter(m => m.precio >= filters.precioMin && m.precio <= filters.precioMax);
    if (search) res = res.filter(m => m.name.toLowerCase().includes(search.toLowerCase()) || m.cat.toLowerCase().includes(search.toLowerCase()));
    if (sort === "precio-asc") res.sort((a, b) => a.precio - b.precio);
    if (sort === "precio-desc") res.sort((a, b) => b.precio - a.precio);
    if (sort === "az") res.sort((a, b) => a.name.localeCompare(b.name));
    if (sort === "za") res.sort((a, b) => b.name.localeCompare(a.name));
    return res;
  }, [filters, search, sort]);

  const shown = filtered.slice(0, visible);
  const hasMore = filtered.length > visible;
  const activeCount = filters.cats.length + filters.tipos.length + filters.ccs.length + filters.garantia.length + (filters.precioMax < 12000 ? 1 : 0);

  return (
    <>
      {/* Header */}
      <div style={{ background: "var(--blue-900)", padding: "48px 0 40px", borderBottom: "3px solid var(--gold)" }}>
        <div className="container">
          <div style={{ display: "flex", alignItems: "center", gap: "8px", fontSize: "13px", color: "rgba(255,255,255,.5)", marginBottom: "10px" }}>
            <Link href="/" style={{ color: "rgba(255,255,255,.5)", textDecoration: "none" }}>Inicio</Link>
            <ChevronRight size={12} />
            <span style={{ color: "#fff" }}>Catálogo</span>
          </div>
          <h1 style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "clamp(36px, 5vw, 56px)", letterSpacing: "2px", color: "#fff", lineHeight: 1, marginBottom: "8px" }}>
            Catálogo Completo
          </h1>
          <p style={{ fontSize: "14px", color: "rgba(255,255,255,.6)" }}>
            {MOTOS.length} modelos disponibles — Cargueros, street, doble propósito, eléctricas y scooters
          </p>
        </div>
      </div>

      <div className="container">
        <div style={{ display: "grid", gridTemplateColumns: "256px 1fr", gap: "32px", padding: "32px 40px" }} className="catalog-layout">

          {/* ── SIDEBAR ── */}
          <aside style={{ alignSelf: "start", position: "sticky", top: "130px" }}>
            <div style={{ background: "var(--white)", border: "1px solid var(--border)", borderRadius: "8px", padding: "16px 20px" }}>
              {/* Header */}
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "12px" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                  <Filter size={14} color="var(--blue-700)" />
                  <span style={{ fontSize: "14px", fontWeight: 700, color: "var(--text)" }}>Filtros</span>
                </div>
                {activeCount > 0 && (
                  <button onClick={clearAll} style={{ background: "none", border: "none", color: "var(--blue-700)", fontSize: "12px", fontWeight: 600, cursor: "pointer", textDecoration: "underline" }}>
                    Limpiar todo ({activeCount})
                  </button>
                )}
              </div>

              {/* Search */}
              <div style={{ position: "relative", marginBottom: "8px" }}>
                <Search size={13} style={{ position: "absolute", left: "10px", top: "50%", transform: "translateY(-50%)", color: "var(--gray-400)" }} />
                <input className="form-input" type="text" placeholder="Buscar modelo..." value={search} onChange={e => setSearch(e.target.value)} style={{ paddingLeft: "32px", fontSize: "13px" }} />
              </div>

              <FilterSection title="Categoría" open={openSec.includes("Categoría")} onToggle={() => toggleSec("Categoría")} count={filters.cats.length || undefined}>
                {CATS_LIST.map(c => (
                  <label key={c} className="filter-check">
                    <input type="checkbox" checked={filters.cats.includes(c)} onChange={() => toggleCheck("cats", c)} />
                    <span style={{ flex: 1 }}>{c}</span>
                    <span style={{ fontSize: "11px", color: "var(--gray-400)" }}>({MOTOS.filter(m => m.cat === c).length})</span>
                  </label>
                ))}
              </FilterSection>

              <FilterSection title="Tipo de uso" open={openSec.includes("Tipo")} onToggle={() => toggleSec("Tipo")} count={filters.tipos.length || undefined}>
                {TIPOS_LIST.map(t => (
                  <label key={t} className="filter-check">
                    <input type="checkbox" checked={filters.tipos.includes(t)} onChange={() => toggleCheck("tipos", t)} />
                    <span>{t}</span>
                  </label>
                ))}
              </FilterSection>

              <FilterSection title="Cilindrada" open={openSec.includes("Cilindrada")} onToggle={() => toggleSec("Cilindrada")} count={filters.ccs.length || undefined}>
                {CCS_LIST.map(c => (
                  <label key={c} className="filter-check">
                    <input type="checkbox" checked={filters.ccs.includes(c)} onChange={() => toggleCheck("ccs", c)} />
                    <span>{c}</span>
                  </label>
                ))}
              </FilterSection>

              <FilterSection title="Precio" open={openSec.includes("Precio")} onToggle={() => toggleSec("Precio")}>
                <div style={{ padding: "4px 0" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", fontSize: "12px", color: "var(--gray-600)", marginBottom: "8px", fontWeight: 600 }}>
                    <span>S/ {filters.precioMin.toLocaleString()}</span>
                    <span>S/ {filters.precioMax.toLocaleString()}</span>
                  </div>
                  <input type="range" min={0} max={12000} step={500} value={filters.precioMax} onChange={e => { setFilters(f => ({ ...f, precioMax: Number(e.target.value) })); setVisible(12); }} style={{ width: "100%", marginBottom: "6px" }} />
                  <input type="range" min={0} max={12000} step={500} value={filters.precioMin} onChange={e => { setFilters(f => ({ ...f, precioMin: Number(e.target.value) })); setVisible(12); }} style={{ width: "100%" }} />
                </div>
              </FilterSection>

              <FilterSection title="Garantía" open={openSec.includes("Garantía")} onToggle={() => toggleSec("Garantía")} count={filters.garantia.length || undefined}>
                {GAR_LIST.map(g => (
                  <label key={g} className="filter-check">
                    <input type="checkbox" checked={filters.garantia.includes(g)} onChange={() => toggleCheck("garantia", g)} />
                    <span style={{ fontSize: "13px" }}>{g}</span>
                  </label>
                ))}
              </FilterSection>

              <FilterSection title="Marca" open={openSec.includes("Marca")} onToggle={() => toggleSec("Marca")}>
                <label className="filter-check">
                  <input type="checkbox" defaultChecked />
                  <span>JIAPENG</span>
                  <span style={{ fontSize: "11px", color: "var(--gray-400)", marginLeft: "auto" }}>({MOTOS.length})</span>
                </label>
              </FilterSection>
            </div>
          </aside>

          {/* ── PRODUCT GRID ── */}
          <div>
            {/* Toolbar */}
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "20px", flexWrap: "wrap", gap: "12px" }}>
              {/* Active pills */}
              <div style={{ display: "flex", gap: "6px", flexWrap: "wrap", flex: 1 }}>
                <span style={{ fontSize: "13px", color: "var(--gray-600)" }}>
                  <strong style={{ color: "var(--text)" }}>{filtered.length}</strong> modelos
                </span>
                {filters.cats.map(c => (
                  <span key={c} style={{ display: "inline-flex", alignItems: "center", gap: "4px", background: "var(--blue-50)", border: "1px solid var(--blue-100)", color: "var(--blue-700)", padding: "3px 10px", fontSize: "12px", fontWeight: 600, borderRadius: "20px" }}>
                    {c} <button onClick={() => toggleCheck("cats", c)} style={{ background: "none", border: "none", color: "var(--blue-600)", cursor: "pointer", padding: 0, lineHeight: 1, fontSize: "14px" }}>×</button>
                  </span>
                ))}
              </div>
              {/* Sort */}
              <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                <SlidersHorizontal size={13} color="var(--gray-500)" />
                <select value={sort} onChange={e => setSort(e.target.value)} className="form-input" style={{ width: "auto", padding: "7px 12px", fontSize: "13px", cursor: "pointer" }}>
                  <option value="relevancia">Relevancia</option>
                  <option value="az">A → Z</option>
                  <option value="za">Z → A</option>
                  <option value="precio-asc">Precio: menor a mayor</option>
                  <option value="precio-desc">Precio: mayor a menor</option>
                </select>
              </div>
            </div>

            {/* Grid */}
            {filtered.length > 0 ? (
              <>
                <AnimatePresence mode="wait">
                  <motion.div key={sort + search + JSON.stringify(filters)} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.2 }}
                    style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: "20px" }} className="product-grid">
                    {shown.map((m, i) => (
                      <motion.div key={m.id} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.04 }}>
                        <MotoCard m={m} showOld={!!m.old} />
                      </motion.div>
                    ))}
                  </motion.div>
                </AnimatePresence>

                {hasMore && (
                  <div style={{ textAlign: "center", marginTop: "36px" }}>
                    <button className="btn-outline-blue" style={{ padding: "12px 32px", fontSize: "14px" }} onClick={() => setVisible(v => v + 12)}>
                      Ver más modelos ({filtered.length - visible} restantes)
                    </button>
                  </div>
                )}
              </>
            ) : (
              <div style={{ textAlign: "center", padding: "80px 20px", background: "var(--gray-50)", borderRadius: "8px", border: "1px solid var(--border)" }}>
                <div style={{ fontSize: "40px", marginBottom: "12px" }}>🔍</div>
                <h3 style={{ fontSize: "18px", fontWeight: 700, marginBottom: "8px", color: "var(--text)" }}>Sin resultados</h3>
                <p style={{ color: "var(--gray-500)", fontSize: "14px", marginBottom: "20px" }}>Prueba con otros filtros o limpia la búsqueda.</p>
                <button className="btn-primary" onClick={clearAll}>Limpiar filtros</button>
              </div>
            )}
          </div>
        </div>
      </div>

      <style>{`
        @media(max-width:900px){ .catalog-layout{ grid-template-columns:1fr !important; } }
        @media(max-width:680px){ .product-grid{ grid-template-columns:1fr 1fr !important; } }
        @media(max-width:480px){ .product-grid{ grid-template-columns:1fr !important; } }
      `}</style>
    </>
  );
}

export default function CatalogoPage() {
  return (
    <Suspense fallback={<div style={{ padding: "120px 40px", textAlign: "center", color: "var(--gray-500)" }}>Cargando catálogo...</div>}>
      <CatalogoContent />
    </Suspense>
  );
}
