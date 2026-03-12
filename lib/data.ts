export type Moto = {
  id: number;
  slug: string;
  name: string;
  brand: string;
  cat: string;
  tipo: string;
  cc: string;
  precio: number;
  precioF: string;
  old?: string;
  badge?: string;
  badgeType?: "discount" | "new" | "top";
  emoji: string;
  color: string;
  peso: string;
  carga?: string;
  garantia: string;
  desc: string;
  imgs: string[];
  tags: string[];
};

export const MOTOS: Moto[] = [
  {
    id: 1, slug: "xps-200-carguero",
    name: "XPS 200 Carguero", brand: "JIAPENG", cat: "Carguero", tipo: "Trabajo", cc: "200cc",
    precio: 4890, precioF: "S/ 4,890", old: "S/ 5,990", badge: "30% OFF", badgeType: "discount",
    emoji: "🛵", color: "Rojo / Negro", peso: "145 kg", carga: "500 kg", garantia: "12 meses",
    desc: "El rey de la carga en la selva peruana. Eje trasero reforzado con capacidad de hasta 500 kg. Motor 200cc de bajo consumo y alta durabilidad para trocha y carretera. Más de 50,000 unidades vendidas en toda la Amazonía.",
    imgs: ["🛵", "🔧", "📋"], tags: ["carguero", "trabajo"],
  },
  {
    id: 2, slug: "xpr-250-adventure",
    name: "XPR 250 Adventure", brand: "JIAPENG", cat: "Doble Propósito", tipo: "Aventura", cc: "250cc",
    precio: 7290, precioF: "S/ 7,290", old: "S/ 8,990", badge: "OFERTA", badgeType: "discount",
    emoji: "🏍️", color: "Verde / Negro", peso: "152 kg", garantia: "12 meses",
    desc: "Motor 250cc de alto rendimiento con suspensión de larga carrera. Diseñada para conquistar tanto pistas destapadas como carreteras asfaltadas con igual comodidad y potencia.",
    imgs: ["🏍️", "🔩", "📄"], tags: ["doble-proposito", "aventura"],
  },
  {
    id: 3, slug: "ev-urban-120",
    name: "EV Urban 120", brand: "JIAPENG", cat: "Eléctrica", tipo: "Urbana", cc: "Eléctrico",
    precio: 3490, precioF: "S/ 3,490", old: "S/ 4,290", badge: "NUEVO", badgeType: "new",
    emoji: "⚡", color: "Blanco / Azul", peso: "98 kg", garantia: "18 meses",
    desc: "Moto eléctrica silenciosa y económica. Sin emisiones, sin ruido. Perfecta para zonas urbanas con hasta 80 km de autonomía por carga. Cero mantenimiento de motor.",
    imgs: ["⚡", "🔌", "📱"], tags: ["electrica", "urbana"],
  },
  {
    id: 4, slug: "xps-150-classic",
    name: "XPS 150 Classic", brand: "JIAPENG", cat: "Carguero", tipo: "Trabajo", cc: "150cc",
    precio: 4290, precioF: "S/ 4,290", old: "S/ 5,590", badge: "23% OFF", badgeType: "discount",
    emoji: "🏍️", color: "Negro / Rojo", peso: "138 kg", carga: "350 kg", garantia: "12 meses",
    desc: "El clásico indestructible. Más de 50,000 unidades vendidas en todo el Perú. Confiabilidad probada en las condiciones más exigentes de la selva peruana.",
    imgs: ["🏍️", "🔧", "📋"], tags: ["carguero", "trabajo"],
  },
  {
    id: 5, slug: "demoledor-300",
    name: "Demoledor 300", brand: "JIAPENG", cat: "Carguero Premium", tipo: "Trabajo", cc: "300cc",
    precio: 8490, precioF: "S/ 8,490", badge: "TOP VENTAS", badgeType: "top",
    emoji: "🚛", color: "Negro / Dorado", peso: "178 kg", carga: "600 kg", garantia: "24 meses",
    desc: "El más potente de la línea JIAPENG. Transmisión automática, frenos de disco delantero y trasero, y capacidad de carga de hasta 600 kg. Para los trabajos más exigentes.",
    imgs: ["🚛", "⚙️", "🏆"], tags: ["carguero", "trabajo"],
  },
  {
    id: 6, slug: "xps-149-street",
    name: "XPS 149 Street", brand: "JIAPENG", cat: "Street", tipo: "Urbana", cc: "149cc",
    precio: 5590, precioF: "S/ 5,590",
    emoji: "🏍️", color: "Negro / Azul", peso: "134 kg", garantia: "12 meses",
    desc: "Diseño urbano agresivo con motor 149cc de bajo consumo. Ideal para el desplazamiento diario con estilo y economía. Bajo costo de mantenimiento.",
    imgs: ["🏍️", "💨", "🏙️"], tags: ["street", "urbana"],
  },
  {
    id: 7, slug: "traktor-250",
    name: "Traktor 250", brand: "JIAPENG", cat: "Carguero", tipo: "Trabajo", cc: "250cc",
    precio: 7190, precioF: "S/ 7,190", badge: "TOP VENTAS", badgeType: "top",
    emoji: "🛵", color: "Rojo / Negro", peso: "165 kg", carga: "550 kg", garantia: "12 meses",
    desc: "Potencia y resistencia para las rutas más exigentes. Motor 250cc con sistema de refrigeración por aire optimizado para clima tropical.",
    imgs: ["🛵", "⚙️", "🔧"], tags: ["carguero", "trabajo"],
  },
  {
    id: 8, slug: "ev-pro-160",
    name: "EV Pro 160", brand: "JIAPENG", cat: "Eléctrica", tipo: "Urbana", cc: "Eléctrico",
    precio: 5990, precioF: "S/ 5,990", badge: "NUEVO", badgeType: "new",
    emoji: "⚡", color: "Negro / Verde", peso: "112 kg", garantia: "24 meses",
    desc: "La eléctrica más potente de JIAPENG. Hasta 120 km de autonomía con carga rápida en solo 3 horas. Conectividad Bluetooth y app móvil para diagnóstico.",
    imgs: ["⚡", "📱", "🔋"], tags: ["electrica", "urbana"],
  },
  {
    id: 9, slug: "city-scooter-150",
    name: "City Scooter 150", brand: "JIAPENG", cat: "Scooter", tipo: "Urbana", cc: "150cc",
    precio: 4690, precioF: "S/ 4,690",
    emoji: "🛵", color: "Blanco / Gris", peso: "118 kg", garantia: "12 meses",
    desc: "Comodidad y practicidad para la ciudad. Amplio maletero bajo el asiento, arranque eléctrico y sistema de frenado combinado CBS.",
    imgs: ["🛵", "👜", "🌆"], tags: ["scooter", "urbana"],
  },
  {
    id: 10, slug: "naked-200-rx",
    name: "Naked 200 RX", brand: "JIAPENG", cat: "Street", tipo: "Deporte", cc: "200cc",
    precio: 6290, precioF: "S/ 6,290", badge: "NUEVO", badgeType: "new",
    emoji: "🏍️", color: "Negro Mate", peso: "148 kg", garantia: "12 meses",
    desc: "Estilo naked agresivo con motor 200cc. Chasis tubular de acero, horquilla invertida y sistema de escape deportivo de alto flujo para máximo rendimiento.",
    imgs: ["🏍️", "💪", "🎯"], tags: ["street", "deporte"],
  },
  {
    id: 11, slug: "carguero-110-eco",
    name: "Carguero 110 Eco", brand: "JIAPENG", cat: "Carguero", tipo: "Trabajo", cc: "110cc",
    precio: 3190, precioF: "S/ 3,190",
    emoji: "🛵", color: "Rojo / Blanco", peso: "128 kg", carga: "200 kg", garantia: "12 meses",
    desc: "La opción más accesible para iniciar tu negocio. Motor 110cc confiable y económico, perfecto para pequeñas rutas de distribución y uso diario.",
    imgs: ["🛵", "📦", "✅"], tags: ["carguero", "trabajo"],
  },
  {
    id: 12, slug: "xpr-150-trail",
    name: "XPR 150 Trail", brand: "JIAPENG", cat: "Doble Propósito", tipo: "Aventura", cc: "150cc",
    precio: 5490, precioF: "S/ 5,490",
    emoji: "🏕️", color: "Verde / Naranja", peso: "142 kg", garantia: "12 meses",
    desc: "Ligera y ágil en trocha. La compañera perfecta para explorar las rutas de la selva sin sacrificar comodidad en carretera.",
    imgs: ["🏕️", "🌿", "🛤️"], tags: ["doble-proposito", "aventura"],
  },
  {
    id: 13, slug: "maxcargo-300",
    name: "MaxCargo 300", brand: "JIAPENG", cat: "Carguero Premium", tipo: "Trabajo", cc: "300cc",
    precio: 9490, precioF: "S/ 9,490", badge: "PREMIUM", badgeType: "top",
    emoji: "🚛", color: "Azul / Negro", peso: "192 kg", carga: "700 kg", garantia: "24 meses",
    desc: "El tope de gama JIAPENG. Capacidad de 700 kg, transmisión automática CVT, display digital TFT y retrovisores eléctricos. El más avanzado del mercado.",
    imgs: ["🚛", "⚡", "💎"], tags: ["carguero", "trabajo"],
  },
  {
    id: 14, slug: "sport-200-r",
    name: "Sport 200 R", brand: "JIAPENG", cat: "Street", tipo: "Deporte", cc: "200cc",
    precio: 7890, precioF: "S/ 7,890",
    emoji: "🏎️", color: "Rojo / Blanco", peso: "156 kg", garantia: "12 meses",
    desc: "Deportiva 200cc con aerodinámica optimizada. Faros LED, frenos de disco doble y amortiguadores de gas de alta performance para máxima emoción.",
    imgs: ["🏎️", "🏁", "⚡"], tags: ["street", "deporte"],
  },
];

export type HeroSlide = {
  id: number;
  badge: string;
  title: string;
  accent: string;
  outline: string;
  sub: string;
  discount?: string;
  emoji: string;
};

export const HERO_SLIDES: HeroSlide[] = [
  { id: 1, badge: "🔥 LIQUIDACIÓN FIN DE TEMPORADA", title: "HASTA 30%", accent: "DE DESCUENTO", outline: "EN CARGUEROS", sub: "Stock limitado. Los modelos más potentes al precio más bajo del año.", discount: "-30%", emoji: "🛵" },
  { id: 2, badge: "⭐ MÁS VENDIDO 2025", title: "CARGUERO", accent: "XPS 200", outline: "EL REY DE LA TROCHA", sub: "500 kg de carga. 50,000 unidades vendidas en la Amazonía peruana.", emoji: "🏍️" },
  { id: 3, badge: "⚡ NUEVA LÍNEA ELÉCTRICA", title: "MOTOS", accent: "ELÉCTRICAS", outline: "DESDE S/ 3,490", sub: "Silenciosas, económicas, hasta 120 km de autonomía por carga.", emoji: "⚡" },
  { id: 4, badge: "💰 FINANCIAMIENTO DIRECTO", title: "TU MOTO", accent: "AL TOQUE", outline: "DESDE S/ 180/MES", sub: "Sin tanto trámite. Aprobación rápida. Llevate tu moto hoy mismo.", emoji: "💳" },
];

export const REGIONES = [
  "Lima", "Loreto - Iquitos", "Ucayali - Pucallpa", "San Martín - Tarapoto",
  "Loreto - Yurimaguas", "Amazonas", "Madre de Dios", "Huánuco",
  "Junín", "La Libertad - Trujillo", "Arequipa", "Cusco", "Otro",
];

export const TESTIMONIOS = [
  { text: "Llevo 3 años con mi carguero JIAPENG haciendo ruta Yurimaguas-Tarapoto. Nunca me ha fallado. La mejor inversión.", name: "Carlos Quispe", city: "Yurimaguas, Loreto", emoji: "👨‍🌾", stars: 5 },
  { text: "Me financiaron sin tanto trámite. En una semana ya tenía mi moto. El servicio técnico responde siempre rápido.", name: "María Flores", city: "Pucallpa, Ucayali", emoji: "👩", stars: 5 },
  { text: "Uso mi JIAPENG para delivery. Mucho más económica que otras marcas y los repuestos siempre los encuentro al toque.", name: "Joel Reátegui", city: "Iquitos, Loreto", emoji: "👨", stars: 5 },
  { text: "Compré el Demoledor 300 para mi negocio. Le meto carga pesada todos los días y ni una queja. Vale cada sol.", name: "Pedro Vásquez", city: "Tarapoto, San Martín", emoji: "👨‍💼", stars: 5 },
];

export const STATS = [
  { num: "50K+", label: "Cargueros vendidos" },
  { num: "100+", label: "Distribuidores" },
  { num: "15", label: "Años en el mercado" },
  { num: "2K+", label: "Ítems en repuestos" },
];
