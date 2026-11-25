// ==========================================================================
// PrintLab 3D - Lógica Completa (Catálogo, Calculadora, Pedidos y Modo Admin)
// ==========================================================================

// Productos por defecto (Semilla inicial)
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

// Impresoras por defecto (Semilla inicial)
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

// Solicitud de demostración inicial para que el admin vea la interfaz
const DEMO_ORDERS = [
  {
    id: "PL-1001",
    date: new Date().toLocaleDateString("es-ES") + " " + new Date().toLocaleTimeString("es-ES", {hour: '2-digit', minute:'2-digit'}),
    customerName: "Carlos Méndez",
    customerPhone: "+52 55 4123 8900",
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
// Servicios de Almacenamiento Local (LocalStorage)
// ==========================================================================
const Storage = {
  getProducts() {
    const data = localStorage.getItem("printlab_products");
    if (!data) {
      localStorage.setItem("printlab_products", JSON.stringify(DEFAULT_PRODUCTS));
      return DEFAULT_PRODUCTS;
    }
    try { return JSON.parse(data); } catch(e) { return DEFAULT_PRODUCTS; }
  },
  saveProducts(products) {
    localStorage.setItem("printlab_products", JSON.stringify(products));
  },
  getPrinters() {
    const data = localStorage.getItem("printlab_printers");
    if (!data) {
      localStorage.setItem("printlab_printers", JSON.stringify(DEFAULT_PRINTERS));
      return DEFAULT_PRINTERS;
    }
    try { return JSON.parse(data); } catch(e) { return DEFAULT_PRINTERS; }
  },
  savePrinters(printers) {
    localStorage.setItem("printlab_printers", JSON.stringify(printers));
  },
  getOrders() {
    const data = localStorage.getItem("printlab_orders");
    if (!data) {
      localStorage.setItem("printlab_orders", JSON.stringify(DEMO_ORDERS));
      return DEMO_ORDERS;
    }
    try { return JSON.parse(data); } catch(e) { return []; }
  },
  saveOrders(orders) {
    localStorage.setItem("printlab_orders", JSON.stringify(orders));
  },
  addOrder(order) {
    const orders = this.getOrders();
    orders.unshift(order);
    this.saveOrders(orders);
    updateAdminBadge();
  },
  getAdminPassword() {
    return localStorage.getItem("printlab_admin_pass") || "admin123";
  },
  setAdminPassword(newPass) {
    localStorage.setItem("printlab_admin_pass", newPass);
  }
};

// Generador de SVGs para renderizar gráficos de productos
function getProductSvg(shape, color) {
  switch (shape) {
    case "pot":
      return `
        <svg viewBox="0 0 100 100" class="product-img-svg">
          <defs>
            <linearGradient id="grad-pot-${color.replace('#','')}" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stop-color="${color}" stop-opacity="0.9"/>
              <stop offset="100%" stop-color="#0284c7"/>
            </linearGradient>
          </defs>
          <polygon points="25,35 75,35 68,85 32,85" fill="url(#grad-pot-${color.replace('#','')})"/>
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
          <path d="M 30 70 L 65 25 L 72 28 L 38 72 Z" fill="${color}"/>
          <path d="M 30 70 L 38 70 L 38 60 L 32 60 Z" fill="#64748b"/>
          <rect x="42" y="28" width="30" height="48" rx="4" transform="rotate(-30 42 28)" fill="#0f172a" stroke="#94a3b8" stroke-width="2"/>
        </svg>
      `;
    case "token":
      return `
        <svg viewBox="0 0 100 100" class="product-img-svg">
          <rect x="18" y="32" width="64" height="36" rx="8" fill="${color}" filter="drop-shadow(0 4px 6px rgba(0,0,0,0.15))"/>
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
          <path d="M 40 45 L 40 38" stroke="${color}" stroke-width="3" stroke-linecap="round"/>
          <path d="M 60 45 L 60 38" stroke="${color}" stroke-width="3" stroke-linecap="round"/>
          <circle cx="40" cy="52" r="4" fill="#38bdf8"/>
          <circle cx="60" cy="52" r="4" fill="#f59e0b"/>
        </svg>
      `;
    case "assist":
      return `
        <svg viewBox="0 0 100 100" class="product-img-svg">
          <path d="M 25 25 L 75 25 L 75 35 L 35 35 L 35 70 L 65 70 L 65 60 L 75 60 L 75 80 L 25 80 Z" fill="${color}"/>
          <circle cx="50" cy="20" r="5" fill="#64748b"/>
        </svg>
      `;
    default:
      return `
        <svg viewBox="0 0 100 100" class="product-img-svg">
          <rect x="25" y="25" width="50" height="50" rx="8" fill="${color}"/>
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
function renderProducts(filter = "todos") {
  const container = document.getElementById("products-container");
  if (!container) return;

  const products = Storage.getProducts();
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
    <div class="product-card" data-category="${prod.category}">
      <div class="product-img-wrapper">
        <span class="custom-badge" style="background-color: ${prod.badgeColor || '#00ae42'};">${prod.badge || prod.category.toUpperCase()}</span>
        ${getProductSvg(prod.shape || 'default', prod.iconColor || '#00ae42')}
      </div>
      <div class="product-info">
        <div class="product-category">${prod.category.toUpperCase()}</div>
        <h3 class="product-name">${prod.name}</h3>
        <p class="product-desc">${prod.desc}</p>
        <div class="product-meta">
          <span>⚖️ ${prod.weight}g material</span>
          <span>⏱️ ${prod.time} aprox.</span>
        </div>
        <div class="product-actions">
          <button class="btn-card-quote" onclick="selectForQuotation('${prod.id}')">Cotizar / Pedir</button>
          <button class="btn-card-details" onclick="openProductModal('${prod.id}')">Detalles</button>
        </div>
      </div>
    </div>
  `).join("");
}

// Configurar Filtros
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

  const printers = Storage.getPrinters();
  container.innerHTML = printers.map(p => `
    <div class="printer-card">
      <div class="printer-img-box">
        <svg viewBox="0 0 100 100" width="85" height="85">
          <rect x="22" y="20" width="56" height="62" rx="5" fill="#1e293b" stroke="#38bdf8" stroke-width="2"/>
          <circle cx="50" cy="54" r="14" fill="#00ae42" opacity="0.85"/>
          <line x1="28" y1="36" x2="72" y2="36" stroke="#94a3b8" stroke-width="2"/>
        </svg>
      </div>
      <h3>${p.name}</h3>
      <p class="tagline">${p.tagline}</p>
      <ul class="printer-features">
        <li><strong>Volumen:</strong> ${p.volume}</li>
        ${p.features.map(f => `<li>${f}</li>`).join("")}
      </ul>
      <span style="font-size:0.8rem; color:#94a3b8;">${p.usage}</span>
    </div>
  `).join("");
}

// ==========================================================================
// Calculadora Interactiva de Pedido
// ==========================================================================
function populateCalculatorProducts() {
  const productSelect = document.getElementById("calc-product");
  if (!productSelect) return;

  const products = Storage.getProducts();
  const currentVal = productSelect.value;

  productSelect.innerHTML = products.map(p => `
    <option value="${p.id}">${p.name} (~${p.weight}g)</option>
  `).join("") + `<option value="custom">Archivo STL propio / Diseño personalizado</option>`;

  if (currentVal) productSelect.value = currentVal;
}

function setupCalculator() {
  const productSelect = document.getElementById("calc-product");
  const materialSelect = document.getElementById("calc-material");
  const colorSelect = document.getElementById("calc-color");
  const qtyInput = document.getElementById("calc-qty");

  populateCalculatorProducts();

  function recalculate() {
    const products = Storage.getProducts();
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
  const products = Storage.getProducts();
  const prod = products.find(p => p.id === productId);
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
          <span class="custom-badge" style="position:static; display:inline-block; margin-bottom:0.4rem; background-color:${prod.badgeColor || '#00ae42'};">${prod.badge || prod.category}</span>
          <h3 style="font-size:1.3rem; margin-bottom:0.3rem;">${prod.name}</h3>
          <p style="color:#64748b; font-size:0.88rem;">Dimensiones: <strong>${prod.dimensions || 'A convenir'}</strong></p>
        </div>
      </div>
      <p style="color:#334155; line-height:1.5; margin-bottom:1rem;">${prod.desc}</p>
      <div style="background:#f1f5f9; padding:0.9rem; border-radius:8px; margin-bottom:1rem;">
        <h5 style="font-size:0.85rem; color:#0f172a; margin-bottom:0.25rem;">⚙️ Especificaciones de Fabricación:</h5>
        <p style="font-size:0.82rem; color:#475569;">${prod.specs || 'Impresión en alta definición con tolerancias precisas.'}</p>
      </div>
      <div style="display:flex; justify-content:space-between; align-items:center; padding-top:0.75rem; border-top:1px solid #e2e8f0;">
        <span style="font-size:1.15rem; font-weight:800; color:#00ae42;">Desde $${prod.priceBase.toFixed(2)} USD</span>
        <button class="btn-primary" onclick="closeProductModal(); selectForQuotation('${prod.id}')" style="padding:0.5rem 1.2rem; font-size:0.85rem;">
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
window.submitCustomerOrder = function() {
  // Inputs de producto
  const productSelect = document.getElementById("calc-product");
  const materialSelect = document.getElementById("calc-material");
  const colorSelect = document.getElementById("calc-color");
  const qtyInput = document.getElementById("calc-qty");
  const elPrice = document.getElementById("calc-res-price");

  // Inputs de datos del cliente
  const nameInput = document.getElementById("cust-name");
  const phoneInput = document.getElementById("cust-phone");
  const emailInput = document.getElementById("cust-email");
  const notesInput = document.getElementById("cust-notes");

  // Validaciones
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
  const qty = qtyInput ? qtyInput.value : 1;
  const totalPrice = elPrice ? elPrice.textContent : "$0.00";
  const customerEmail = emailInput ? emailInput.value.trim() : "No especificado";
  const customerNotes = notesInput ? notesInput.value.trim() : "Sin notas adicionales";

  // Generar folio único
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

  // Guardar en almacenamiento para el Admin
  Storage.addOrder(newOrder);

  // Limpiar campos de cliente
  if (nameInput) nameInput.value = "";
  if (phoneInput) phoneInput.value = "";
  if (emailInput) emailInput.value = "";
  if (notesInput) notesInput.value = "";

  showToast(`✅ ¡Solicitud registrada con éxito! Folio: ${orderFolio}`);

  // Preparar mensaje para WhatsApp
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

  const whatsappNumber = "593960582877"; // Número directo de WhatsApp (Ecuador: 0960582877)
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${message}`;
  window.open(whatsappUrl, "_blank");
};

// ==========================================================================
// MODO ADMINISTRADOR (Dashboard & Gestión)
// ==========================================================================
let currentAdminTab = "orders";

function updateAdminBadge() {
  const badge = document.getElementById("admin-orders-badge");
  const tabBadge = document.getElementById("admin-tab-orders-badge");
  const orders = Storage.getOrders();
  const pendingCount = orders.filter(o => o.status === "Pendiente").length;

  if (badge) {
    badge.textContent = pendingCount;
    badge.style.display = pendingCount > 0 ? "inline-block" : "none";
  }
  if (tabBadge) {
    tabBadge.textContent = pendingCount;
    tabBadge.style.display = pendingCount > 0 ? "inline-block" : "none";
  }
}

// Abrir Modal de Admin (Login o Dashboard si ya inició sesión)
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

// Actualizar visibilidad de controles de administrador en la barra superior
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

// Autenticar Admin
window.handleAdminLogin = function() {
  const passInput = document.getElementById("admin-password-input");
  const pass = passInput ? passInput.value : "";
  const storedPass = Storage.getAdminPassword();

  if (pass === storedPass) {
    sessionStorage.setItem("printlab_admin_logged", "true");
    if (passInput) passInput.value = "";
    closeAdminLoginModal();
    updateAdminNavbar();
    openAdminDashboard();
    showToast("🔓 Sesión de Administrador iniciada.");
  } else {
    alert("❌ Contraseña incorrecta. Por favor intenta de nuevo.");
  }
};

window.openAdminDashboard = function() {
  const modal = document.getElementById("admin-dashboard-modal");
  if (modal) {
    modal.classList.add("active");
    switchAdminTab(currentAdminTab);
    updateAdminBadge();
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

// Cambiar de Pestaña en el Admin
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
};

// --------------------------------------------------------------------------
// 1. Pestaña de Solicitudes (Admin)
// --------------------------------------------------------------------------
function renderAdminOrders() {
  const container = document.getElementById("admin-orders-table-body");
  if (!container) return;

  const orders = Storage.getOrders();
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

  container.innerHTML = orders.map((o, idx) => `
    <tr>
      <td><strong>${o.id}</strong><br><span style="font-size:0.75rem; color:#64748b;">${o.date}</span></td>
      <td>
        <strong>${o.customerName}</strong><br>
        <span style="font-size:0.8rem; color:#0284c7;">📱 ${o.customerPhone}</span><br>
        <span style="font-size:0.75rem; color:#64748b;">✉️ ${o.customerEmail}</span>
      </td>
      <td>
        <strong>${o.productName}</strong> (x${o.qty})<br>
        <span style="font-size:0.78rem; color:#64748b;">🧵 ${o.material} • 🎨 ${o.color}</span>
      </td>
      <td><strong>${o.totalPrice}</strong></td>
      <td>
        <select onchange="updateOrderStatus('${o.id}', this.value)" class="form-control" style="font-size:0.8rem; padding:0.3rem 0.5rem;">
          <option value="Pendiente" ${o.status === 'Pendiente' ? 'selected' : ''}>🟡 Pendiente</option>
          <option value="En Impresión" ${o.status === 'En Impresión' ? 'selected' : ''}>🔵 En Impresión</option>
          <option value="Completado" ${o.status === 'Completado' ? 'selected' : ''}>🟢 Completado</option>
          <option value="Cancelado" ${o.status === 'Cancelado' ? 'selected' : ''}>⚪ Cancelado</option>
        </select>
      </td>
      <td>
        <span style="font-size:0.78rem; color:#475569; display:block; max-width:200px; white-space:normal;">
          ${o.customerNotes || 'Sin notas'}
        </span>
      </td>
      <td>
        <div style="display:flex; gap:0.4rem; align-items:center;">
          <a href="https://wa.me/${o.customerPhone.replace(/[^0-9]/g, '')}?text=Hola%20${encodeURIComponent(o.customerName)},%20te%20contacto%20de%20PrintLab%203D%20sobre%20tu%20solicitud%20${o.id}..." target="_blank" class="action-btn action-btn-whatsapp" title="Escribir por WhatsApp">
            💬 WhatsApp
          </a>
          <button onclick="deleteOrder('${o.id}')" class="action-btn action-btn-danger" title="Eliminar Solicitud">🗑️</button>
        </div>
      </td>
    </tr>
  `).join("");
}

window.updateOrderStatus = function(orderId, newStatus) {
  const orders = Storage.getOrders();
  const order = orders.find(o => o.id === orderId);
  if (order) {
    order.status = newStatus;
    Storage.saveOrders(orders);
    updateAdminBadge();
    showToast(`Estado de ${orderId} actualizado a: ${newStatus}`);
  }
};

window.deleteOrder = function(orderId) {
  if (confirm(`¿Estás seguro de eliminar la solicitud ${orderId}?`)) {
    let orders = Storage.getOrders();
    orders = orders.filter(o => o.id !== orderId);
    Storage.saveOrders(orders);
    renderAdminOrders();
    showToast(`Solicitud ${orderId} eliminada.`);
  }
};

// --------------------------------------------------------------------------
// 2. Pestaña de Productos (Admin)
// --------------------------------------------------------------------------
function renderAdminProducts() {
  const container = document.getElementById("admin-products-table-body");
  if (!container) return;

  const products = Storage.getProducts();
  container.innerHTML = products.map(p => `
    <tr>
      <td>
        <div style="display:flex; align-items:center; gap:8px;">
          <div style="width:36px; height:36px; background:#f1f5f9; border-radius:6px; display:flex; align-items:center; justify-content:center;">
            ${getProductSvg(p.shape || 'default', p.iconColor || '#00ae42')}
          </div>
          <div>
            <strong>${p.name}</strong><br>
            <span style="font-size:0.75rem; color:#64748b;">${p.dimensions || 'N/A'}</span>
          </div>
        </div>
      </td>
      <td><span class="custom-badge" style="position:static; display:inline-block; background:${p.badgeColor || '#00ae42'};">${p.category.toUpperCase()}</span></td>
      <td><strong>$${p.priceBase.toFixed(2)} USD</strong></td>
      <td>${p.weight} g</td>
      <td>${p.time}</td>
      <td>
        <button onclick="deleteProduct('${p.id}')" class="action-btn action-btn-danger">🗑️ Eliminar</button>
      </td>
    </tr>
  `).join("");
}

window.addNewProduct = function() {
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

  // Asignar colores e iconos según categoría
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

  const products = Storage.getProducts();
  products.push(newProduct);
  Storage.saveProducts(products);

  // Limpiar formulario
  document.getElementById("new-prod-name").value = "";
  document.getElementById("new-prod-price").value = "";
  document.getElementById("new-prod-weight").value = "";
  document.getElementById("new-prod-time").value = "";
  document.getElementById("new-prod-dimensions").value = "";
  document.getElementById("new-prod-desc").value = "";
  document.getElementById("new-prod-specs").value = "";

  // Actualizar vistas
  renderAdminProducts();
  renderProducts();
  populateCalculatorProducts();
  showToast(`✅ Producto "${name}" agregado al catálogo con éxito.`);
};

window.deleteProduct = function(productId) {
  if (confirm("¿Estás seguro de que deseas eliminar este producto del catálogo?")) {
    let products = Storage.getProducts();
    products = products.filter(p => p.id !== productId);
    Storage.saveProducts(products);
    renderAdminProducts();
    renderProducts();
    populateCalculatorProducts();
    showToast("🗑️ Producto eliminado.");
  }
};

// --------------------------------------------------------------------------
// 3. Pestaña de Impresoras (Admin)
// --------------------------------------------------------------------------
function renderAdminPrinters() {
  const container = document.getElementById("admin-printers-table-body");
  if (!container) return;

  const printers = Storage.getPrinters();
  container.innerHTML = printers.map(p => `
    <tr>
      <td><strong>${p.name}</strong></td>
      <td>${p.tagline}</td>
      <td><code>${p.volume}</code></td>
      <td>
        <ul style="font-size:0.78rem; padding-left:1.2rem; margin:0; color:#475569;">
          ${p.features.map(f => `<li>${f}</li>`).join("")}
        </ul>
      </td>
      <td><span style="font-size:0.8rem; color:#64748b;">${p.usage}</span></td>
      <td>
        <button onclick="deletePrinter('${p.id}')" class="action-btn action-btn-danger">🗑️ Eliminar</button>
      </td>
    </tr>
  `).join("");
}

window.addNewPrinter = function() {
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

  const printers = Storage.getPrinters();
  printers.push(newPrinter);
  Storage.savePrinters(printers);

  // Limpiar campos
  document.getElementById("new-printer-name").value = "";
  document.getElementById("new-printer-tagline").value = "";
  document.getElementById("new-printer-volume").value = "";
  document.getElementById("new-printer-features").value = "";
  document.getElementById("new-printer-usage").value = "";

  // Actualizar vistas
  renderAdminPrinters();
  renderPrinters();
  showToast(`✅ Impresora "${name}" agregada con éxito.`);
};

window.deletePrinter = function(printerId) {
  if (confirm("¿Estás seguro de que deseas eliminar esta impresora de la lista?")) {
    let printers = Storage.getPrinters();
    printers = printers.filter(p => p.id !== printerId);
    Storage.savePrinters(printers);
    renderAdminPrinters();
    renderPrinters();
    showToast("🗑️ Impresora eliminada.");
  }
};

// --------------------------------------------------------------------------
// 4. Configuración & Seguridad (Admin)
// --------------------------------------------------------------------------
window.changeAdminPassword = function() {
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

  Storage.setAdminPassword(newPass);
  document.getElementById("new-admin-pass").value = "";
  document.getElementById("confirm-admin-pass").value = "";
  showToast("🔑 Contraseña de Administrador actualizada correctamente.");
};

window.resetToFactoryDefaults = function() {
  if (confirm("⚠️ ¿Estás seguro de restaurar el catálogo e impresoras a los valores por defecto? Se conservarán los pedidos existentes.")) {
    localStorage.removeItem("printlab_products");
    localStorage.removeItem("printlab_printers");
    renderProducts();
    renderPrinters();
    populateCalculatorProducts();
    renderAdminProducts();
    renderAdminPrinters();
    showToast("🔄 Datos del sistema restablecidos por defecto.");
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
document.addEventListener("DOMContentLoaded", () => {
  renderProducts();
  renderPrinters();
  setupFilters();
  setupCalculator();
  updateAdminBadge();
  updateAdminNavbar();

  // Cerrar modales si se hace clic en el fondo oscuro
  const modals = document.querySelectorAll(".modal-overlay");
  modals.forEach(m => {
    m.addEventListener("click", (e) => {
      if (e.target === m) {
        m.classList.remove("active");
      }
    });
  });
});
