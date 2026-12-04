// ==========================================================================
// PrintLab 3D - Lógica Completa con Persistencia en Supabase + Respaldo Local
// ==========================================================================

const WHATSAPP_NUMBER = "593960582877"; // WhatsApp oficial: 0960582877 (Ecuador)

// Productos por defecto (Semilla inicial / Respaldo local)
const DEFAULT_PRODUCTS = [
  {
    id: "maceta-auto",
    name: "Maceta Geométrica Minimalista",
    category: "hogar",
    badge: "Hogar & Deco",
    badgeColor: "#10b981",
    weight: 45,
    time: "1h 45m",
    priceBase: 3.50,
    desc: "Maceta moderna de líneas poligonales para cactus, suculentas o plantas pequeñas de interior. Disponible en variedad de colores.",
    iconColor: "#10b981",
    shape: "pot",
    dimensions: "9 x 9 x 8.5 cm",
    specs: "Diseño estético con paredes reforzadas y orificio de drenaje opcional."
  },
  {
    id: "soporte-ergonomico",
    name: "Soporte Plegable para Móvil y Tablet",
    category: "gadgets",
    badge: "Accesorios",
    badgeColor: "#3b82f6",
    weight: 28,
    time: "1h 10m",
    priceBase: 2.50,
    desc: "Soporte portátil de ángulo ajustable. Ideal para videollamadas, ver contenido en streaming o sostener tu celular en el escritorio.",
    iconColor: "#3b82f6",
    shape: "stand",
    dimensions: "12 x 7 x 1.5 cm",
    specs: "Estructura liviana y compacta, fácil de guardar en cualquier bolsillo o mochila."
  },
  {
    id: "kit-llaveros",
    name: "Llaveros Personalizados con Nombre",
    category: "gadgets",
    badge: "Personalizable",
    badgeColor: "#8b5cf6",
    weight: 14,
    time: "30m",
    priceBase: 1.50,
    desc: "Llaveros con nombres, logotipos, formas temáticas o personajes sencillos. Perfectos para regalos, eventos o identificación de llaves.",
    iconColor: "#8b5cf6",
    shape: "token",
    dimensions: "5 x 3 x 0.4 cm",
    specs: "Texto en relieve con excelente definición y argolla metálica compatible."
  },
  {
    id: "organizador-cables",
    name: "Clips Organizadores de Cables",
    category: "oficina",
    badge: "Organización",
    badgeColor: "#f59e0b",
    weight: 12,
    time: "25m",
    priceBase: 1.00,
    desc: "Pack de clips modulares para fijar en el borde de tu mesa o pared. Mantienen tus cables de carga ordenados y sin enredos.",
    iconColor: "#f59e0b",
    shape: "clip",
    dimensions: "3.5 x 2 x 1.8 cm",
    specs: "Diseño con ranura flexible a presión para cables USB, Lightning y Tipo-C."
  },
  {
    id: "soporte-auriculares",
    name: "Gancho de Mesa para Auriculares",
    category: "oficina",
    badge: "Escritorio",
    badgeColor: "#06b6d4",
    weight: 32,
    time: "1h 15m",
    priceBase: 2.80,
    desc: "Soporte resistente para colgar tus auriculares bajo el escritorio o en estanterías, liberando espacio útil en tu mesa de trabajo.",
    iconColor: "#06b6d4",
    shape: "assist",
    dimensions: "7.5 x 4 x 5 cm",
    specs: "Superficie de apoyo curvada para evitar marcas en la diadema de los audífonos."
  },
  {
    id: "repuesto-bisagra",
    name: "Repuestos y Bisagras a Medida",
    category: "repuestos",
    badge: "Utilidad",
    badgeColor: "#ea580c",
    weight: 35,
    time: "1h 20m",
    priceBase: 3.00,
    desc: "Piezas prácticas de reemplazo como manijas, tapas, perillas o bisagras mecánicas para reparar objetos y muebles cotidianos.",
    iconColor: "#ea580c",
    shape: "hinge",
    dimensions: "7 x 4 x 2 cm",
    specs: "Impresión en filamento de alta resistencia con 4 perímetros para máxima solidez."
  }
];

// Impresoras por defecto (Semilla inicial / Respaldo local)
const DEFAULT_PRINTERS = [
  {
    id: "printer-a1mini",
    name: "Bambu Lab A1 Mini",
    tagline: "La más rápida y compacta para piezas medianas",
    volume: "180 × 180 × 180 mm",
    features: [
      "Velocidad de hasta 500 mm/s con aceleración de 10,000 mm/s²",
      "Nivelación de cama 100% automática sin calibración manual",
      "Control activo de vibraciones para bordes perfectos"
    ],
    usage: "Ideal para: Soportes, llaveros, clips y accesorios móviles."
  },
  {
    id: "printer-a1",
    name: "Bambu Lab A1",
    tagline: "Mayor tamaño de impresión para proyectos grandes",
    volume: "256 × 256 × 256 mm",
    features: [
      "Sensor inteligente de filamento y reanudación por corte",
      "Boquillas intercambiables de 0.2 mm a 0.8 mm",
      "Excelente rendimiento con PLA, PETG y TPU"
    ],
    usage: "Ideal para: Macetas, ganchos de carga pesada y organizadores."
  },
  {
    id: "printer-ams",
    name: "Sistema Multicolor AMS",
    tagline: "Impresión en múltiples colores simultáneos",
    volume: "Integración modular con A1 / A1 Mini",
    features: [
      "Hasta 4 colores o materiales en la misma pieza",
      "Cambio automático de bobina sin intervención humana",
      "Textos, logotipos y patrones integrados en la pieza"
    ],
    usage: "Ideal para: Llaveros con nombres destacados y logos de empresas."
  }
];

const DEMO_ORDERS = [
  {
    id: "PL-1001",
    date: new Date().toLocaleDateString("es-ES") + " " + new Date().toLocaleTimeString("es-ES", {hour: '2-digit', minute:'2-digit'}),
    customerName: "Carlos Méndez",
    customerPhone: "+593 99 123 4567",
    customerEmail: "carlos.mendez@example.com",
    customerNotes: "Por favor en color negro mate con nombre 'CARLOS' grabado.",
    productName: "Soporte Plegable para Móvil y Tablet",
    material: "PETG Resistente",
    color: "Negro Mate",
    qty: 2,
    totalPrice: "$5.75 USD",
    status: "Pendiente"
  }
];

// ==========================================================================
// Estado en Memoria y Cliente de Supabase
// ==========================================================================
let supabaseClient = null;
let isSupabaseConnected = false;
let realtimeChannel = null;

let state = {
  products: [],
  printers: [],
  orders: [],
  adminPassword: "admin123",
  currentFilter: "todos"
};

function escapeHtml(value) {
  if (value === null || value === undefined) return "";
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

// Obtener configuración activa (archivo supabase-config.js o respaldo local en navegador)
function getActiveSupabaseConfig() {
  const overrideUrl = localStorage.getItem("printlab_sb_url");
  const overrideKey = localStorage.getItem("printlab_sb_key");

  if (overrideUrl && overrideKey) {
    return { url: overrideUrl.trim(), anonKey: overrideKey.trim(), source: "panel" };
  }

  const fileCfg = window.SUPABASE_CONFIG || {};
  const url = (fileCfg.url || "").trim();
  const anonKey = (fileCfg.anonKey || "").trim();

  const isValid =
    url.startsWith("https://") &&
    !url.includes("PEGA_AQUI") &&
    anonKey.length > 20 &&
    !anonKey.includes("PEGA_AQUI");

  return isValid ? { url, anonKey, source: "archivo" } : null;
}

function initSupabaseClient() {
  const cfg = getActiveSupabaseConfig();
  if (cfg && window.supabase && typeof window.supabase.createClient === "function") {
    try {
      supabaseClient = window.supabase.createClient(cfg.url, cfg.anonKey);
      return cfg;
    } catch (e) {
      console.error("Error inicializando Supabase:", e);
      supabaseClient = null;
    }
  } else {
    supabaseClient = null;
  }
  return null;
}

function updateDbStatusUI(connected, details = "") {
  isSupabaseConnected = connected;
  const badge = document.getElementById("db-connection-badge");
  const statusText = document.getElementById("supabase-status-text");

  if (badge) {
    if (connected) {
      badge.className = "db-status-badge db-status-online";
      badge.textContent = "🟢 Supabase Conectado";
    } else {
      badge.className = "db-status-badge db-status-local";
      badge.textContent = "🟡 Modo Local";
    }
  }

  if (statusText) {
    if (connected) {
      statusText.innerHTML = `✅ <strong>Conectado a Supabase PostgreSQL.</strong> Todos los cambios en productos, impresoras, pedidos y clave admin se guardan en tu base de datos en la nube. ${details}`;
      statusText.style.color = "#15803d";
    } else {
      statusText.innerHTML = `⚠️ <strong>Modo Local activo (sin conexión a la nube).</strong> Ejecuta <code>supabase_schema.sql</code> en Supabase y pega tu URL y Anon Key aquí o en <code>supabase-config.js</code>.`;
      statusText.style.color = "#92400e";
    }
  }
}

// ==========================================================================
// Mapeo de Datos JS <-> Supabase
// ==========================================================================
function mapProductFromDb(row) {
  return {
    id: row.id,
    name: row.name,
    category: row.category,
    badge: row.badge || row.category.toUpperCase(),
    badgeColor: row.badge_color || "#00ae42",
    weight: Number(row.weight) || 30,
    time: row.time || "1h 00m",
    priceBase: Number(row.price_base) || 2.50,
    desc: row.description || "",
    iconColor: row.icon_color || "#00ae42",
    shape: row.shape || "default",
    dimensions: row.dimensions || "A convenir",
    specs: row.specs || ""
  };
}

function mapProductToDb(p) {
  return {
    id: p.id,
    name: p.name,
    category: p.category,
    badge: p.badge,
    badge_color: p.badgeColor,
    weight: p.weight,
    time: p.time,
    price_base: p.priceBase,
    description: p.desc,
    icon_color: p.iconColor,
    shape: p.shape,
    dimensions: p.dimensions,
    specs: p.specs
  };
}

function mapPrinterFromDb(row) {
  let features = [];
  if (Array.isArray(row.features)) {
    features = row.features;
  } else if (typeof row.features === "string") {
    try { features = JSON.parse(row.features); } catch { features = [row.features]; }
  }
  return {
    id: row.id,
    name: row.name,
    tagline: row.tagline || "",
    volume: row.volume || "",
    features,
    usage: row.usage || ""
  };
}

function mapOrderFromDb(row) {
  return {
    id: row.id,
    date: row.date,
    customerName: row.customer_name,
    customerPhone: row.customer_phone,
    customerEmail: row.customer_email || "No especificado",
    customerNotes: row.customer_notes || "Sin notas adicionales",
    productName: row.product_name,
    material: row.material,
    color: row.color,
    qty: Number(row.qty) || 1,
    totalPrice: row.total_price,
    status: row.status || "Pendiente"
  };
}

function mapOrderToDb(o) {
  return {
    id: o.id,
    date: o.date,
    customer_name: o.customerName,
    customer_phone: o.customerPhone,
    customer_email: o.customerEmail,
    customer_notes: o.customerNotes,
    product_name: o.productName,
    material: o.material,
    color: o.color,
    qty: Number(o.qty) || 1,
    total_price: o.totalPrice,
    status: o.status
  };
}

// ==========================================================================
// Capa de Persistencia Unificada (DataStore: Supabase + LocalStorage Fallback)
// ==========================================================================
const LocalStore = {
  getProducts() {
    const data = localStorage.getItem("printlab_products");
    if (!data) {
      localStorage.setItem("printlab_products", JSON.stringify(DEFAULT_PRODUCTS));
      return [...DEFAULT_PRODUCTS];
    }
    try { return JSON.parse(data); } catch { return [...DEFAULT_PRODUCTS]; }
  },
  saveProducts(products) {
    localStorage.setItem("printlab_products", JSON.stringify(products));
  },
  getPrinters() {
    const data = localStorage.getItem("printlab_printers");
    if (!data) {
      localStorage.setItem("printlab_printers", JSON.stringify(DEFAULT_PRINTERS));
      return [...DEFAULT_PRINTERS];
    }
    try { return JSON.parse(data); } catch { return [...DEFAULT_PRINTERS]; }
  },
  savePrinters(printers) {
    localStorage.setItem("printlab_printers", JSON.stringify(printers));
  },
  getOrders() {
    const data = localStorage.getItem("printlab_orders");
    if (!data) {
      localStorage.setItem("printlab_orders", JSON.stringify(DEMO_ORDERS));
      return [...DEMO_ORDERS];
    }
    try { return JSON.parse(data); } catch { return []; }
  },
  saveOrders(orders) {
    localStorage.setItem("printlab_orders", JSON.stringify(orders));
  },
  getAdminPassword() {
    return localStorage.getItem("printlab_admin_pass") || "admin123";
  },
  setAdminPassword(pass) {
    localStorage.setItem("printlab_admin_pass", pass);
  }
};

const DataStore = {
  async loadAll() {
    const cfg = initSupabaseClient();
    if (!supabaseClient) {
      state.products = LocalStore.getProducts();
      state.printers = LocalStore.getPrinters();
      state.orders = LocalStore.getOrders();
      state.adminPassword = LocalStore.getAdminPassword();
      updateDbStatusUI(false);
      return;
    }

    try {
      const [prodRes, printRes, orderRes, cfgRes] = await Promise.all([
        supabaseClient.from("productos").select("*").order("created_at", { ascending: true }),
        supabaseClient.from("impresoras").select("*").order("created_at", { ascending: true }),
        supabaseClient.from("solicitudes").select("*").order("created_at", { ascending: false }),
        supabaseClient.from("configuracion").select("*").eq("key", "admin_password").maybeSingle()
      ]);

      if (prodRes.error) throw prodRes.error;
      if (printRes.error) throw printRes.error;
      if (orderRes.error) throw orderRes.error;

      state.products = (prodRes.data || []).map(mapProductFromDb);
      state.printers = (printRes.data || []).map(mapPrinterFromDb);
      state.orders = (orderRes.data || []).map(mapOrderFromDb);
      state.adminPassword = (cfgRes.data && cfgRes.data.value) ? cfgRes.data.value : LocalStore.getAdminPassword();

      updateDbStatusUI(true, cfg && cfg.source === "archivo" ? "(vía supabase-config.js)" : "(vía configuración local)");
      subscribeToRealtime();
    } catch (err) {
      console.error("Error conectando con Supabase, usando respaldo local:", err);
      state.products = LocalStore.getProducts();
      state.printers = LocalStore.getPrinters();
      state.orders = LocalStore.getOrders();
      state.adminPassword = LocalStore.getAdminPassword();
      updateDbStatusUI(false);
      showToast("⚠️ No se pudo conectar a Supabase (revisa tus tablas/claves). Usando modo local.");
    }
  },

  async createProduct(product) {
    if (isSupabaseConnected && supabaseClient) {
      const { error } = await supabaseClient.from("productos").insert([mapProductToDb(product)]);
      if (error) throw error;
    }
    state.products.push(product);
    LocalStore.saveProducts(state.products);
  },

  async deleteProduct(productId) {
    if (isSupabaseConnected && supabaseClient) {
      const { error } = await supabaseClient.from("productos").delete().eq("id", productId);
      if (error) throw error;
    }
    state.products = state.products.filter(p => p.id !== productId);
    LocalStore.saveProducts(state.products);
  },

  async createPrinter(printer) {
    if (isSupabaseConnected && supabaseClient) {
      const { error } = await supabaseClient.from("impresoras").insert([{
        id: printer.id,
        name: printer.name,
        tagline: printer.tagline,
        volume: printer.volume,
        features: printer.features,
        usage: printer.usage
      }]);
      if (error) throw error;
    }
    state.printers.push(printer);
    LocalStore.savePrinters(state.printers);
  },

  async deletePrinter(printerId) {
    if (isSupabaseConnected && supabaseClient) {
      const { error } = await supabaseClient.from("impresoras").delete().eq("id", printerId);
      if (error) throw error;
    }
    state.printers = state.printers.filter(p => p.id !== printerId);
    LocalStore.savePrinters(state.printers);
  },

  async createOrder(order) {
    if (isSupabaseConnected && supabaseClient) {
      const { error } = await supabaseClient.from("solicitudes").insert([mapOrderToDb(order)]);
      if (error) throw error;
    }
    state.orders.unshift(order);
    LocalStore.saveOrders(state.orders);
    updateAdminBadge();
  },

  async updateOrderStatus(orderId, newStatus) {
    if (isSupabaseConnected && supabaseClient) {
      const { error } = await supabaseClient
        .from("solicitudes")
        .update({ status: newStatus })
        .eq("id", orderId);
      if (error) throw error;
    }
    const order = state.orders.find(o => o.id === orderId);
    if (order) order.status = newStatus;
    LocalStore.saveOrders(state.orders);
    updateAdminBadge();
  },

  async deleteOrder(orderId) {
    if (isSupabaseConnected && supabaseClient) {
      const { error } = await supabaseClient.from("solicitudes").delete().eq("id", orderId);
      if (error) throw error;
    }
    state.orders = state.orders.filter(o => o.id !== orderId);
    LocalStore.saveOrders(state.orders);
    updateAdminBadge();
  },

  async updateAdminPassword(newPass) {
    if (isSupabaseConnected && supabaseClient) {
      const { error } = await supabaseClient
        .from("configuracion")
        .upsert([{ key: "admin_password", value: newPass, updated_at: new Date().toISOString() }]);
      if (error) throw error;
    }
    state.adminPassword = newPass;
    LocalStore.setAdminPassword(newPass);
  },

  async resetCatalogAndPrinters() {
    if (isSupabaseConnected && supabaseClient) {
      // Borrar productos e impresoras actuales e insertar los de fábrica
      const { error: delProdErr } = await supabaseClient.from("productos").delete().neq("id", "__none__");
      if (delProdErr) throw delProdErr;
      const { error: delPrintErr } = await supabaseClient.from("impresoras").delete().neq("id", "__none__");
      if (delPrintErr) throw delPrintErr;

      const { error: insProdErr } = await supabaseClient.from("productos").insert(DEFAULT_PRODUCTS.map(mapProductToDb));
      if (insProdErr) throw insProdErr;
      const { error: insPrintErr } = await supabaseClient.from("impresoras").insert(DEFAULT_PRINTERS);
      if (insPrintErr) throw insPrintErr;
    }
    state.products = [...DEFAULT_PRODUCTS];
    state.printers = [...DEFAULT_PRINTERS];
    LocalStore.saveProducts(state.products);
    LocalStore.savePrinters(state.printers);
  }
};

// Suscripción en tiempo real para mantener sincronizados varios dispositivos
function subscribeToRealtime() {
  if (!supabaseClient || realtimeChannel) return;

  try {
    realtimeChannel = supabaseClient
      .channel("printlab-realtime")
      .on("postgres_changes", { event: "*", schema: "public", table: "productos" }, async () => {
        const { data } = await supabaseClient.from("productos").select("*").order("created_at", { ascending: true });
        if (data) {
          state.products = data.map(mapProductFromDb);
          renderProducts(state.currentFilter);
          populateCalculatorProducts();
          renderAdminProducts();
        }
      })
      .on("postgres_changes", { event: "*", schema: "public", table: "impresoras" }, async () => {
        const { data } = await supabaseClient.from("impresoras").select("*").order("created_at", { ascending: true });
        if (data) {
          state.printers = data.map(mapPrinterFromDb);
          renderPrinters();
          renderAdminPrinters();
        }
      })
      .on("postgres_changes", { event: "*", schema: "public", table: "solicitudes" }, async () => {
        const { data } = await supabaseClient.from("solicitudes").select("*").order("created_at", { ascending: false });
        if (data) {
          state.orders = data.map(mapOrderFromDb);
          updateAdminBadge();
          renderAdminOrders();
        }
      })
      .subscribe();
  } catch (e) {
    console.warn("Realtime no disponible:", e);
  }
}

// Generador de SVGs para renderizar gráficos de productos
function getProductSvg(shape, color) {
  const safeColor = escapeHtml(color || "#00ae42");
  switch (shape) {
    case "pot":
      return `
        <svg viewBox="0 0 100 100" class="product-img-svg">
          <defs>
            <linearGradient id="grad-pot-${safeColor.replace('#','')}" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stop-color="${safeColor}" stop-opacity="0.9"/>
              <stop offset="100%" stop-color="#0284c7"/>
            </linearGradient>
          </defs>
          <polygon points="25,35 75,35 68,85 32,85" fill="url(#grad-pot-${safeColor.replace('#','')})"/>
          <ellipse cx="50" cy="35" rx="25" ry="7" fill="#0f172a" opacity="0.3"/>
          <ellipse cx="50" cy="34" rx="23" ry="5" fill="#334155"/>
          <path d="M 50 34 Q 50 15 62 18 Q 54 28 50 34" fill="#38bdf8"/>
          <path d="M 50 34 Q 48 18 38 22 Q 44 30 50 34" fill="#0ea5e9"/>
        </svg>
      `;
    case "stand":
      return `
        <svg viewBox="0 0 100 100" class="product-img-svg">
          <polygon points="20,80 80,80 75,70 25,70" fill="#334155"/>
          <path d="M 30 70 L 65 25 L 72 28 L 38 72 Z" fill="${safeColor}"/>
          <path d="M 30 70 L 38 70 L 38 60 L 32 60 Z" fill="#64748b"/>
          <rect x="42" y="28" width="30" height="48" rx="4" transform="rotate(-30 42 28)" fill="#0f172a" stroke="#94a3b8" stroke-width="2"/>
        </svg>
      `;
    case "token":
      return `
        <svg viewBox="0 0 100 100" class="product-img-svg">
          <rect x="18" y="32" width="64" height="36" rx="8" fill="${safeColor}" filter="drop-shadow(0 4px 6px rgba(0,0,0,0.15))"/>
          <circle cx="28" cy="50" r="5" fill="#ffffff"/>
          <text x="56" y="56" fill="#ffffff" font-size="14" font-weight="800" font-family="sans-serif" text-anchor="middle">NAME</text>
        </svg>
      `;
    case "clip":
      return `
        <svg viewBox="0 0 100 100" class="product-img-svg">
          <rect x="25" y="40" width="50" height="24" rx="8" fill="#334155"/>
          <circle cx="40" cy="52" r="7" fill="#0f172a"/>
          <circle cx="60" cy="52" r="7" fill="#0f172a"/>
          <path d="M 40 45 L 40 38" stroke="${safeColor}" stroke-width="3" stroke-linecap="round"/>
          <path d="M 60 45 L 60 38" stroke="${safeColor}" stroke-width="3" stroke-linecap="round"/>
          <circle cx="40" cy="52" r="4" fill="#38bdf8"/>
          <circle cx="60" cy="52" r="4" fill="#f59e0b"/>
        </svg>
      `;
    case "assist":
      return `
        <svg viewBox="0 0 100 100" class="product-img-svg">
          <path d="M 25 25 L 75 25 L 75 35 L 35 35 L 35 70 L 65 70 L 65 60 L 75 60 L 75 80 L 25 80 Z" fill="${safeColor}"/>
          <circle cx="50" cy="20" r="5" fill="#64748b"/>
        </svg>
      `;
    default:
      return `
        <svg viewBox="0 0 100 100" class="product-img-svg">
          <rect x="25" y="25" width="50" height="50" rx="8" fill="${safeColor}"/>
          <circle cx="38" cy="50" r="5" fill="#ffffff"/>
          <circle cx="62" cy="50" r="5" fill="#ffffff"/>
          <line x1="50" y1="25" x2="50" y2="75" stroke="#ffffff" stroke-width="2"/>
        </svg>
      `;
  }
}

// ==========================================================================
// Renderizado del Catálogo de Productos Público
// ==========================================================================
function renderProducts(filter = state.currentFilter || "todos") {
  state.currentFilter = filter;
  const container = document.getElementById("products-container");
  if (!container) return;

  const products = state.products;
  const filtered = filter === "todos"
    ? products
    : products.filter(p => p.category === filter);

  if (filtered.length === 0) {
    container.innerHTML = `
      <div style="grid-column: 1/-1; text-align: center; padding: 3rem 1rem; color: #64748b;">
        <p style="font-size: 1.1rem; margin-bottom: 0.5rem;">No hay objetos registrados en esta categoría.</p>
        <p style="font-size: 0.85rem;">Puedes agregar nuevos objetos desde el <strong>Modo Admin</strong> en el menú superior.</p>
      </div>
    `;
    return;
  }

  container.innerHTML = filtered.map(prod => `
    <div class="product-card" data-category="${escapeHtml(prod.category)}">
      <div class="product-img-wrapper">
        <span class="custom-badge" style="background-color: ${escapeHtml(prod.badgeColor || '#00ae42')};">${escapeHtml(prod.badge || prod.category.toUpperCase())}</span>
        ${getProductSvg(prod.shape || 'default', prod.iconColor || '#00ae42')}
      </div>
      <div class="product-info">
        <div class="product-category">${escapeHtml(prod.category.toUpperCase())}</div>
        <h3 class="product-name">${escapeHtml(prod.name)}</h3>
        <p class="product-desc">${escapeHtml(prod.desc)}</p>
        <div class="product-meta">
          <span>⚖️ ${escapeHtml(prod.weight)}g material</span>
          <span>⏱️ ${escapeHtml(prod.time)} aprox.</span>
        </div>
        <div class="product-actions">
          <button class="btn-card-quote" onclick="selectForQuotation('${escapeHtml(prod.id)}')">Cotizar / Pedir</button>
          <button class="btn-card-details" onclick="openProductModal('${escapeHtml(prod.id)}')">Detalles</button>
        </div>
      </div>
    </div>
  `).join("");
}

function setupFilters() {
  const buttons = document.querySelectorAll(".filter-btn");
  buttons.forEach(btn => {
    btn.addEventListener("click", () => {
      buttons.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      const filter = btn.getAttribute("data-filter");
      renderProducts(filter);
    });
  });
}

// ==========================================================================
// Renderizado Dinámico de Impresoras (Público)
// ==========================================================================
function renderPrinters() {
  const container = document.getElementById("printers-container");
  if (!container) return;

  const printers = state.printers;
  if (printers.length === 0) {
    container.innerHTML = `<p style="color:#94a3b8; grid-column:1/-1; text-align:center;">No hay impresoras registradas en este momento.</p>`;
    return;
  }

  container.innerHTML = printers.map(p => `
    <div class="printer-card">
      <div class="printer-img-box">
        <svg viewBox="0 0 100 100" width="85" height="85">
          <rect x="22" y="20" width="56" height="62" rx="5" fill="#1e293b" stroke="#38bdf8" stroke-width="2"/>
          <circle cx="50" cy="54" r="14" fill="#00ae42" opacity="0.85"/>
          <line x1="28" y1="36" x2="72" y2="36" stroke="#94a3b8" stroke-width="2"/>
        </svg>
      </div>
      <h3>${escapeHtml(p.name)}</h3>
      <p class="tagline">${escapeHtml(p.tagline)}</p>
      <ul class="printer-features">
        <li><strong>Volumen:</strong> ${escapeHtml(p.volume)}</li>
        ${(p.features || []).map(f => `<li>${escapeHtml(f)}</li>`).join("")}
      </ul>
      <span style="font-size:0.8rem; color:#94a3b8;">${escapeHtml(p.usage)}</span>
    </div>
  `).join("");
}

// ==========================================================================
// Calculadora Interactiva de Pedido
// ==========================================================================
function populateCalculatorProducts() {
  const productSelect = document.getElementById("calc-product");
  if (!productSelect) return;

  const products = state.products;
  const currentVal = productSelect.value;

  productSelect.innerHTML = products.map(p => `
    <option value="${escapeHtml(p.id)}">${escapeHtml(p.name)} (~${escapeHtml(p.weight)}g)</option>
  `).join("") + `<option value="custom">Archivo STL propio / Diseño personalizado</option>`;

  if (currentVal && (currentVal === "custom" || products.some(p => p.id === currentVal))) {
    productSelect.value = currentVal;
  }
  productSelect.dispatchEvent(new Event("change"));
}

function setupCalculator() {
  const productSelect = document.getElementById("calc-product");
  const materialSelect = document.getElementById("calc-material");
  const colorSelect = document.getElementById("calc-color");
  const qtyInput = document.getElementById("calc-qty");

  function recalculate() {
    const products = state.products;
    const selectedId = productSelect ? productSelect.value : (products[0] ? products[0].id : "custom");
    const material = materialSelect ? materialSelect.value : "pla";
    const qty = Math.max(1, parseInt(qtyInput ? qtyInput.value : 1) || 1);

    let baseWeight = 30;
    let basePrice = 2.50;

    if (selectedId !== "custom") {
      const prod = products.find(p => p.id === selectedId);
      if (prod) {
        baseWeight = prod.weight;
        basePrice = prod.priceBase;
      }
    } else {
      baseWeight = 45;
      basePrice = 4.00;
    }

    let materialMultiplier = 1.0;
    let materialName = "PLA Premium";
    if (material === "petg") {
      materialMultiplier = 1.15;
      materialName = "PETG Alta Resistencia";
    } else if (material === "tpu") {
      materialMultiplier = 1.30;
      materialName = "TPU Flexible";
    }

    const totalWeightGrams = baseWeight * qty;
    const unitPrice = basePrice * materialMultiplier;
    const totalPrice = (unitPrice * qty).toFixed(2);
    const estimatedHours = Math.ceil((baseWeight * 1.8 * qty) / 60);

    const elWeight = document.getElementById("calc-res-weight");
    const elPrice = document.getElementById("calc-res-price");
    const elTime = document.getElementById("calc-res-time");
    const elMaterial = document.getElementById("calc-res-material");

    if (elWeight) elWeight.textContent = `${totalWeightGrams} g aprox.`;
    if (elPrice) elPrice.textContent = `$${totalPrice} USD`;
    if (elTime) elTime.textContent = `${estimatedHours} hora${estimatedHours > 1 ? "s" : ""} aprox.`;
    if (elMaterial) elMaterial.textContent = materialName;
  }

  if (productSelect) productSelect.addEventListener("change", recalculate);
  if (materialSelect) materialSelect.addEventListener("change", recalculate);
  if (colorSelect) colorSelect.addEventListener("change", recalculate);
  if (qtyInput) qtyInput.addEventListener("input", recalculate);

  populateCalculatorProducts();
  recalculate();
}

window.selectForQuotation = function(productId) {
  const select = document.getElementById("calc-product");
  const calcSection = document.getElementById("calculadora");
  if (select) {
    select.value = productId;
    select.dispatchEvent(new Event("change"));
  }
  if (calcSection) {
    calcSection.scrollIntoView({ behavior: "smooth" });
  }
};

// Modal de detalles
window.openProductModal = function(productId) {
  const prod = state.products.find(p => p.id === productId);
  if (!prod) return;

  const modal = document.getElementById("product-modal");
  const modalBody = document.getElementById("modal-body-content");

  if (modal && modalBody) {
    modalBody.innerHTML = `
      <div style="display: flex; gap: 1.5rem; align-items: center; margin-bottom: 1rem;">
        <div style="width: 110px; height: 110px; background: #f8fafc; border-radius: 8px; display:flex; align-items:center; justify-content:center;">
          ${getProductSvg(prod.shape || 'default', prod.iconColor || '#00ae42')}
        </div>
        <div>
          <span class="custom-badge" style="position:static; display:inline-block; margin-bottom:0.4rem; background-color:${escapeHtml(prod.badgeColor || '#00ae42')};">${escapeHtml(prod.badge || prod.category)}</span>
          <h3 style="font-size:1.3rem; margin-bottom:0.3rem;">${escapeHtml(prod.name)}</h3>
          <p style="color:#64748b; font-size:0.88rem;">Dimensiones: <strong>${escapeHtml(prod.dimensions || 'A convenir')}</strong></p>
        </div>
      </div>
      <p style="color:#334155; line-height:1.5; margin-bottom:1rem;">${escapeHtml(prod.desc)}</p>
      <div style="background:#f1f5f9; padding:0.9rem; border-radius:8px; margin-bottom:1rem;">
        <h5 style="font-size:0.85rem; color:#0f172a; margin-bottom:0.25rem;">⚙️ Especificaciones de Fabricación:</h5>
        <p style="font-size:0.82rem; color:#475569;">${escapeHtml(prod.specs || 'Impresión en alta definición con tolerancias precisas.')}</p>
      </div>
      <div style="display:flex; justify-content:space-between; align-items:center; padding-top:0.75rem; border-top:1px solid #e2e8f0;">
        <span style="font-size:1.15rem; font-weight:800; color:#00ae42;">Desde $${Number(prod.priceBase).toFixed(2)} USD</span>
        <button class="btn-primary" onclick="closeProductModal(); selectForQuotation('${escapeHtml(prod.id)}')" style="padding:0.5rem 1.2rem; font-size:0.85rem;">
          Cotizar este Objeto →
        </button>
      </div>
    `;
    modal.classList.add("active");
  }
};

window.closeProductModal = function() {
  const modal = document.getElementById("product-modal");
  if (modal) modal.classList.remove("active");
};

// ==========================================================================
// Procesamiento de Solicitudes de Pedido (Captura de Datos del Cliente)
// ==========================================================================
window.submitCustomerOrder = async function() {
  const productSelect = document.getElementById("calc-product");
  const materialSelect = document.getElementById("calc-material");
  const colorSelect = document.getElementById("calc-color");
  const qtyInput = document.getElementById("calc-qty");
  const elPrice = document.getElementById("calc-res-price");

  const nameInput = document.getElementById("cust-name");
  const phoneInput = document.getElementById("cust-phone");
  const emailInput = document.getElementById("cust-email");
  const notesInput = document.getElementById("cust-notes");

  const customerName = nameInput ? nameInput.value.trim() : "";
  const customerPhone = phoneInput ? phoneInput.value.trim() : "";

  if (!customerName) {
    showToast("⚠️ Por favor ingresa tu Nombre Completo para registrar el pedido.");
    if (nameInput) nameInput.focus();
    return;
  }

  if (!customerPhone) {
    showToast("⚠️ Por favor ingresa tu Teléfono o WhatsApp de contacto.");
    if (phoneInput) phoneInput.focus();
    return;
  }

  const productName = productSelect ? productSelect.options[productSelect.selectedIndex].text : "Pieza 3D";
  const material = materialSelect ? materialSelect.options[materialSelect.selectedIndex].text : "PLA";
  const color = colorSelect ? colorSelect.options[colorSelect.selectedIndex].text : "Negro";
  const qty = Math.max(1, parseInt(qtyInput ? qtyInput.value : 1) || 1);
  const totalPrice = elPrice ? elPrice.textContent : "$0.00";
  const customerEmail = emailInput && emailInput.value.trim() ? emailInput.value.trim() : "No especificado";
  const customerNotes = notesInput && notesInput.value.trim() ? notesInput.value.trim() : "Sin notas adicionales";

  const orderFolio = "PL-" + Math.floor(1000 + Math.random() * 9000);
  const now = new Date();
  const dateStr = now.toLocaleDateString("es-ES") + " " + now.toLocaleTimeString("es-ES", {hour: '2-digit', minute:'2-digit'});

  const newOrder = {
    id: orderFolio,
    date: dateStr,
    customerName,
    customerPhone,
    customerEmail,
    customerNotes,
    productName,
    material,
    color,
    qty,
    totalPrice,
    status: "Pendiente"
  };

  // Preparar el enlace al mismo chat oficial de WhatsApp (0960582877)
  const message = `¡Hola PrintLab 3D! Acabo de registrar una solicitud de impresión:%0A%0A` +
    `🔖 *Folio:* ${orderFolio}%0A` +
    `👤 *Cliente:* ${encodeURIComponent(customerName)}%0A` +
    `📞 *Teléfono:* ${encodeURIComponent(customerPhone)}%0A` +
    `📦 *Objeto:* ${encodeURIComponent(productName)}%0A` +
    `🧵 *Material:* ${encodeURIComponent(material)}%0A` +
    `🎨 *Color:* ${encodeURIComponent(color)}%0A` +
    `🔢 *Cantidad:* ${qty}%0A` +
    `💰 *Estimado:* ${totalPrice}%0A` +
    `📝 *Notas:* ${encodeURIComponent(customerNotes)}%0A%0A` +
    `¿Podrían confirmarme los tiempos de entrega y métodos de pago?`;

  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${message}`;

  // Abrir la pestaña de forma síncrona dentro del clic para evitar bloqueo de popups tras await
  const waTab = window.open("", "_blank");

  try {
    await DataStore.createOrder(newOrder);
  } catch (err) {
    if (waTab && !waTab.closed) waTab.close();
    console.error("Error guardando solicitud:", err);
    showToast("❌ Error al guardar el pedido en la base de datos.");
    return;
  }

  if (nameInput) nameInput.value = "";
  if (phoneInput) phoneInput.value = "";
  if (emailInput) emailInput.value = "";
  if (notesInput) notesInput.value = "";

  showToast(`✅ ¡Solicitud registrada ${isSupabaseConnected ? "en Supabase" : ""}! Folio: ${orderFolio}`);

  if (waTab && !waTab.closed) {
    waTab.location.href = whatsappUrl;
  } else {
    window.location.href = whatsappUrl;
  }
};

// ==========================================================================
// MODO ADMINISTRADOR (Dashboard & Gestión)
// ==========================================================================
let currentAdminTab = "orders";

function updateAdminBadge() {
  const badge = document.getElementById("admin-orders-badge");
  const tabBadge = document.getElementById("admin-tab-orders-badge");
  const pendingCount = state.orders.filter(o => o.status === "Pendiente").length;

  if (badge) {
    badge.textContent = pendingCount;
    badge.style.display = pendingCount > 0 ? "inline-block" : "none";
  }
  if (tabBadge) {
    tabBadge.textContent = pendingCount;
    tabBadge.style.display = pendingCount > 0 ? "inline-block" : "none";
  }
}

window.openAdminAccess = function() {
  const isLogged = sessionStorage.getItem("printlab_admin_logged") === "true";
  if (isLogged) {
    openAdminDashboard();
  } else {
    const loginModal = document.getElementById("admin-login-modal");
    if (loginModal) loginModal.classList.add("active");
  }
};

window.closeAdminLoginModal = function() {
  const loginModal = document.getElementById("admin-login-modal");
  if (loginModal) loginModal.classList.remove("active");
};

function updateAdminNavbar() {
  const isLogged = sessionStorage.getItem("printlab_admin_logged") === "true";
  const adminText = document.getElementById("nav-admin-text");
  const logoutBtn = document.getElementById("nav-admin-logout-btn");

  if (adminText) {
    adminText.textContent = isLogged ? "⚙️ Panel Admin" : "👤 Admin";
  }
  if (logoutBtn) {
    logoutBtn.style.display = isLogged ? "inline-flex" : "none";
  }
}

window.handleAdminLogin = async function() {
  const passInput = document.getElementById("admin-password-input");
  const pass = passInput ? passInput.value : "";

  // Si está conectado a Supabase, consultar la clave más reciente en la BD
  if (isSupabaseConnected && supabaseClient) {
    try {
      const { data } = await supabaseClient
        .from("configuracion")
        .select("value")
        .eq("key", "admin_password")
        .maybeSingle();
      if (data && data.value) state.adminPassword = data.value;
    } catch (e) {
      console.warn("No se pudo verificar contraseña remota, usando caché:", e);
    }
  }

  if (pass === state.adminPassword) {
    sessionStorage.setItem("printlab_admin_logged", "true");
    if (passInput) passInput.value = "";
    closeAdminLoginModal();
    updateAdminNavbar();
    await openAdminDashboard();
    showToast("🔓 Sesión de Administrador iniciada.");
  } else {
    alert("❌ Contraseña incorrecta. Por favor intenta de nuevo.");
  }
};

window.openAdminDashboard = async function() {
  const modal = document.getElementById("admin-dashboard-modal");
  if (modal) {
    modal.classList.add("active");
    await DataStore.loadAll();
    renderProducts(state.currentFilter);
    renderPrinters();
    populateCalculatorProducts();
    switchAdminTab(currentAdminTab);
    updateAdminBadge();
    populateSupabaseInputs();
  }
};

window.closeAdminDashboard = function() {
  const modal = document.getElementById("admin-dashboard-modal");
  if (modal) modal.classList.remove("active");
};

window.adminLogout = function() {
  sessionStorage.removeItem("printlab_admin_logged");
  closeAdminDashboard();
  updateAdminNavbar();
  showToast("🔒 Has salido del modo administrador.");
};

window.switchAdminTab = function(tabName) {
  currentAdminTab = tabName;
  const tabButtons = document.querySelectorAll(".admin-tab-btn");
  const tabContents = document.querySelectorAll(".admin-tab-content");

  tabButtons.forEach(btn => {
    btn.classList.toggle("active", btn.getAttribute("data-tab") === tabName);
  });

  tabContents.forEach(content => {
    content.classList.toggle("active", content.id === `tab-content-${tabName}`);
  });

  if (tabName === "orders") renderAdminOrders();
  if (tabName === "products") renderAdminProducts();
  if (tabName === "printers") renderAdminPrinters();
  if (tabName === "settings") populateSupabaseInputs();
};

// --------------------------------------------------------------------------
// 1. Pestaña de Solicitudes (Admin)
// --------------------------------------------------------------------------
function renderAdminOrders() {
  const container = document.getElementById("admin-orders-table-body");
  if (!container) return;

  const orders = state.orders;
  updateAdminBadge();

  if (orders.length === 0) {
    container.innerHTML = `
      <tr>
        <td colspan="7" style="text-align: center; padding: 2.5rem; color: #64748b;">
          No hay solicitudes de clientes todavía. Las solicitudes enviadas por los visitantes aparecerán aquí en tiempo real.
        </td>
      </tr>
    `;
    return;
  }

  container.innerHTML = orders.map(o => `
    <tr>
      <td><strong>${escapeHtml(o.id)}</strong><br><span style="font-size:0.75rem; color:#64748b;">${escapeHtml(o.date)}</span></td>
      <td>
        <strong>${escapeHtml(o.customerName)}</strong><br>
        <span style="font-size:0.8rem; color:#0284c7;">📱 ${escapeHtml(o.customerPhone)}</span><br>
        <span style="font-size:0.75rem; color:#64748b;">✉️ ${escapeHtml(o.customerEmail)}</span>
      </td>
      <td>
        <strong>${escapeHtml(o.productName)}</strong> (x${escapeHtml(o.qty)})<br>
        <span style="font-size:0.78rem; color:#64748b;">🧵 ${escapeHtml(o.material)} • 🎨 ${escapeHtml(o.color)}</span>
      </td>
      <td><strong>${escapeHtml(o.totalPrice)}</strong></td>
      <td>
        <select onchange="updateOrderStatus('${escapeHtml(o.id)}', this.value)" class="form-control" style="font-size:0.8rem; padding:0.3rem 0.5rem;">
          <option value="Pendiente" ${o.status === 'Pendiente' ? 'selected' : ''}>🟡 Pendiente</option>
          <option value="En Impresión" ${o.status === 'En Impresión' ? 'selected' : ''}>🔵 En Impresión</option>
          <option value="Completado" ${o.status === 'Completado' ? 'selected' : ''}>🟢 Completado</option>
          <option value="Cancelado" ${o.status === 'Cancelado' ? 'selected' : ''}>⚪ Cancelado</option>
        </select>
      </td>
      <td>
        <span style="font-size:0.78rem; color:#475569; display:block; max-width:200px; white-space:normal;">
          ${escapeHtml(o.customerNotes || 'Sin notas')}
        </span>
      </td>
      <td>
        <div style="display:flex; gap:0.4rem; align-items:center;">
          <a href="https://wa.me/${String(o.customerPhone).replace(/[^0-9]/g, '')}?text=Hola%20${encodeURIComponent(o.customerName)},%20te%20contacto%20de%20PrintLab%203D%20sobre%20tu%20solicitud%20${encodeURIComponent(o.id)}..." target="_blank" class="action-btn action-btn-whatsapp" title="Escribir por WhatsApp">
            💬 WhatsApp
          </a>
          <button onclick="deleteOrder('${escapeHtml(o.id)}')" class="action-btn action-btn-danger" title="Eliminar Solicitud">🗑️</button>
        </div>
      </td>
    </tr>
  `).join("");
}

window.updateOrderStatus = async function(orderId, newStatus) {
  try {
    await DataStore.updateOrderStatus(orderId, newStatus);
    showToast(`Estado de ${orderId} actualizado a: ${newStatus}`);
  } catch (err) {
    console.error(err);
    showToast("❌ Error al actualizar el estado en Supabase.");
  }
};

window.deleteOrder = async function(orderId) {
  if (confirm(`¿Estás seguro de eliminar la solicitud ${orderId}?`)) {
    try {
      await DataStore.deleteOrder(orderId);
      renderAdminOrders();
      showToast(`Solicitud ${orderId} eliminada.`);
    } catch (err) {
      console.error(err);
      showToast("❌ Error al eliminar la solicitud en Supabase.");
    }
  }
};

// --------------------------------------------------------------------------
// 2. Pestaña de Productos (Admin)
// --------------------------------------------------------------------------
function renderAdminProducts() {
  const container = document.getElementById("admin-products-table-body");
  if (!container) return;

  const products = state.products;
  container.innerHTML = products.map(p => `
    <tr>
      <td>
        <div style="display:flex; align-items:center; gap:8px;">
          <div style="width:36px; height:36px; background:#f1f5f9; border-radius:6px; display:flex; align-items:center; justify-content:center;">
            ${getProductSvg(p.shape || 'default', p.iconColor || '#00ae42')}
          </div>
          <div>
            <strong>${escapeHtml(p.name)}</strong><br>
            <span style="font-size:0.75rem; color:#64748b;">${escapeHtml(p.dimensions || 'N/A')}</span>
          </div>
        </div>
      </td>
      <td><span class="custom-badge" style="position:static; display:inline-block; background:${escapeHtml(p.badgeColor || '#00ae42')};">${escapeHtml(p.category.toUpperCase())}</span></td>
      <td><strong>$${Number(p.priceBase).toFixed(2)} USD</strong></td>
      <td>${escapeHtml(p.weight)} g</td>
      <td>${escapeHtml(p.time)}</td>
      <td>
        <button onclick="deleteProduct('${escapeHtml(p.id)}')" class="action-btn action-btn-danger">🗑️ Eliminar</button>
      </td>
    </tr>
  `).join("");
}

window.addNewProduct = async function() {
  const name = document.getElementById("new-prod-name").value.trim();
  const category = document.getElementById("new-prod-category").value;
  const price = parseFloat(document.getElementById("new-prod-price").value) || 2.50;
  const weight = parseInt(document.getElementById("new-prod-weight").value) || 30;
  const time = document.getElementById("new-prod-time").value.trim() || "1h 00m";
  const dimensions = document.getElementById("new-prod-dimensions").value.trim() || "8 x 8 x 5 cm";
  const desc = document.getElementById("new-prod-desc").value.trim() || "Objeto práctico impreso en 3D.";
  const specs = document.getElementById("new-prod-specs").value.trim() || "Diseño sólido y resistente para uso cotidiano.";

  if (!name) {
    alert("Por favor ingresa al menos el Nombre del Producto.");
    return;
  }

  let badgeColor = "#00ae42";
  let shape = "default";
  if (category === "hogar") { badgeColor = "#10b981"; shape = "pot"; }
  if (category === "gadgets") { badgeColor = "#3b82f6"; shape = "stand"; }
  if (category === "oficina") { badgeColor = "#f59e0b"; shape = "clip"; }
  if (category === "repuestos") { badgeColor = "#ea580c"; shape = "hinge"; }

  const newProduct = {
    id: "prod-" + Date.now(),
    name,
    category,
    badge: category.toUpperCase(),
    badgeColor,
    weight,
    time,
    priceBase: price,
    desc,
    iconColor: badgeColor,
    shape,
    dimensions,
    specs
  };

  try {
    await DataStore.createProduct(newProduct);
  } catch (err) {
    console.error("Error guardando producto:", err);
    showToast("❌ Error al guardar el producto en Supabase.");
    return;
  }

  document.getElementById("new-prod-name").value = "";
  document.getElementById("new-prod-price").value = "";
  document.getElementById("new-prod-weight").value = "";
  document.getElementById("new-prod-time").value = "";
  document.getElementById("new-prod-dimensions").value = "";
  document.getElementById("new-prod-desc").value = "";
  document.getElementById("new-prod-specs").value = "";

  renderAdminProducts();
  renderProducts();
  populateCalculatorProducts();
  showToast(`✅ Producto "${name}" guardado ${isSupabaseConnected ? "en Supabase" : "en catálogo"}.`);
};

window.deleteProduct = async function(productId) {
  if (confirm("¿Estás seguro de que deseas eliminar este producto del catálogo?")) {
    try {
      await DataStore.deleteProduct(productId);
      renderAdminProducts();
      renderProducts();
      populateCalculatorProducts();
      showToast("🗑️ Producto eliminado.");
    } catch (err) {
      console.error(err);
      showToast("❌ Error al eliminar el producto en Supabase.");
    }
  }
};

// --------------------------------------------------------------------------
// 3. Pestaña de Impresoras (Admin)
// --------------------------------------------------------------------------
function renderAdminPrinters() {
  const container = document.getElementById("admin-printers-table-body");
  if (!container) return;

  const printers = state.printers;
  container.innerHTML = printers.map(p => `
    <tr>
      <td><strong>${escapeHtml(p.name)}</strong></td>
      <td>${escapeHtml(p.tagline)}</td>
      <td><code>${escapeHtml(p.volume)}</code></td>
      <td>
        <ul style="font-size:0.78rem; padding-left:1.2rem; margin:0; color:#475569;">
          ${(p.features || []).map(f => `<li>${escapeHtml(f)}</li>`).join("")}
        </ul>
      </td>
      <td><span style="font-size:0.8rem; color:#64748b;">${escapeHtml(p.usage)}</span></td>
      <td>
        <button onclick="deletePrinter('${escapeHtml(p.id)}')" class="action-btn action-btn-danger">🗑️ Eliminar</button>
      </td>
    </tr>
  `).join("");
}

window.addNewPrinter = async function() {
  const name = document.getElementById("new-printer-name").value.trim();
  const tagline = document.getElementById("new-printer-tagline").value.trim() || "Máquina de alta precisión";
  const volume = document.getElementById("new-printer-volume").value.trim() || "220 × 220 × 250 mm";
  const featuresRaw = document.getElementById("new-printer-features").value.trim();
  const usage = document.getElementById("new-printer-usage").value.trim() || "Uso general";

  if (!name) {
    alert("Por favor ingresa al menos el Nombre del Modelo de la Impresora.");
    return;
  }

  const features = featuresRaw
    ? featuresRaw.split("\n").map(f => f.trim()).filter(f => f.length > 0)
    : ["Alta velocidad y calibración automática", "Control térmico estable"];

  const newPrinter = {
    id: "printer-" + Date.now(),
    name,
    tagline,
    volume,
    features,
    usage: "Ideal para: " + usage
  };

  try {
    await DataStore.createPrinter(newPrinter);
  } catch (err) {
    console.error("Error guardando impresora:", err);
    showToast("❌ Error al guardar la impresora en Supabase.");
    return;
  }

  document.getElementById("new-printer-name").value = "";
  document.getElementById("new-printer-tagline").value = "";
  document.getElementById("new-printer-volume").value = "";
  document.getElementById("new-printer-features").value = "";
  document.getElementById("new-printer-usage").value = "";

  renderAdminPrinters();
  renderPrinters();
  showToast(`✅ Impresora "${name}" guardada ${isSupabaseConnected ? "en Supabase" : "en el sistema"}.`);
};

window.deletePrinter = async function(printerId) {
  if (confirm("¿Estás seguro de que deseas eliminar esta impresora de la lista?")) {
    try {
      await DataStore.deletePrinter(printerId);
      renderAdminPrinters();
      renderPrinters();
      showToast("🗑️ Impresora eliminada.");
    } catch (err) {
      console.error(err);
      showToast("❌ Error al eliminar la impresora en Supabase.");
    }
  }
};

// --------------------------------------------------------------------------
// 4. Configuración de Supabase, Contraseña & Datos
// --------------------------------------------------------------------------
function populateSupabaseInputs() {
  const urlInput = document.getElementById("sb-url-input");
  const keyInput = document.getElementById("sb-key-input");
  const cfg = getActiveSupabaseConfig();

  if (urlInput && cfg) urlInput.value = cfg.url;
  if (keyInput && cfg) keyInput.value = cfg.anonKey;
}

window.saveSupabaseSettings = async function() {
  const url = (document.getElementById("sb-url-input")?.value || "").trim();
  const key = (document.getElementById("sb-key-input")?.value || "").trim();

  if (!url.startsWith("https://") || key.length < 20) {
    alert("Por favor ingresa un Project URL (https://...) y una Anon Public Key válidos de Supabase.");
    return;
  }

  localStorage.setItem("printlab_sb_url", url);
  localStorage.setItem("printlab_sb_key", key);
  realtimeChannel = null;

  await DataStore.loadAll();
  renderProducts(state.currentFilter);
  renderPrinters();
  populateCalculatorProducts();
  renderAdminOrders();
  renderAdminProducts();
  renderAdminPrinters();
  updateAdminBadge();

  if (isSupabaseConnected) {
    showToast("✅ ¡Conectado y sincronizado con Supabase!");
  }
};

window.clearSupabaseOverride = async function() {
  localStorage.removeItem("printlab_sb_url");
  localStorage.removeItem("printlab_sb_key");
  realtimeChannel = null;
  await DataStore.loadAll();
  renderProducts(state.currentFilter);
  renderPrinters();
  populateCalculatorProducts();
  renderAdminOrders();
  renderAdminProducts();
  renderAdminPrinters();
  populateSupabaseInputs();
  showToast("🔄 Configuración recargada desde supabase-config.js.");
};

window.changeAdminPassword = async function() {
  const newPass = document.getElementById("new-admin-pass").value.trim();
  const confirmPass = document.getElementById("confirm-admin-pass").value.trim();

  if (!newPass || newPass.length < 4) {
    alert("La contraseña debe tener al menos 4 caracteres.");
    return;
  }

  if (newPass !== confirmPass) {
    alert("Las contraseñas no coinciden.");
    return;
  }

  try {
    await DataStore.updateAdminPassword(newPass);
    document.getElementById("new-admin-pass").value = "";
    document.getElementById("confirm-admin-pass").value = "";
    showToast("🔑 Contraseña de Administrador guardada.");
  } catch (err) {
    console.error(err);
    showToast("❌ Error al actualizar contraseña en Supabase.");
  }
};

window.resetToFactoryDefaults = async function() {
  if (confirm("⚠️ ¿Estás seguro de restaurar el catálogo e impresoras a los valores por defecto? Se conservarán los pedidos existentes.")) {
    try {
      await DataStore.resetCatalogAndPrinters();
      renderProducts();
      renderPrinters();
      populateCalculatorProducts();
      renderAdminProducts();
      renderAdminPrinters();
      showToast("🔄 Datos restablecidos por defecto.");
    } catch (err) {
      console.error(err);
      showToast("❌ Error al restablecer datos en Supabase.");
    }
  }
};

// Helper Toast
function showToast(msg) {
  let toast = document.getElementById("toast-notification");
  if (!toast) {
    toast = document.createElement("div");
    toast.id = "toast-notification";
    toast.className = "toast-msg";
    document.body.appendChild(toast);
  }
  toast.textContent = msg;
  toast.classList.add("show");
  setTimeout(() => {
    toast.classList.remove("show");
  }, 3500);
}

// Cerrar modales con clic afuera o ESC
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    closeProductModal();
    closeAdminLoginModal();
    closeAdminDashboard();
  }
});

// Inicialización General
document.addEventListener("DOMContentLoaded", async () => {
  setupFilters();
  setupCalculator();
  updateAdminNavbar();

  await DataStore.loadAll();
  renderProducts();
  renderPrinters();
  populateCalculatorProducts();
  updateAdminBadge();

  const modals = document.querySelectorAll(".modal-overlay");
  modals.forEach(m => {
    m.addEventListener("click", (e) => {
      if (e.target === m) {
        m.classList.remove("active");
      }
    });
  });
});
