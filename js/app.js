/* ═══════════════════════════════════════════════════════════════
   AVANTE SOFTWARE STORE — JavaScript Engine
   Matrix Rain • Product Rendering • Modal • WhatsApp Integration
   ═══════════════════════════════════════════════════════════════ */

// ── Product Catalog Data ────────────────────────────────────────
const WHATSAPP_NUMBER = '584246670560';

const products = [
  {
    id: 'midas-erp',
    name: 'MIDAS ERP',
    tagline: 'Administración Empresarial Completa',
    description: 'El ERP más completo para PYMES. Dashboard ejecutivo con KPIs en tiempo real, Punto de Venta (POS), gestión de inventarios con código de barras, facturación electrónica, módulo de compras, cuentas por cobrar/pagar, RRHH con nómina, retenciones fiscales (IVA/ISLR), reportes gerenciales avanzados, y control multi-empresa. Soporte para USD y VES con tasa BCV.',
    price: 300,
    image: 'assets/products/midas-erp.png',
    pdf: null,
    pdfLabel: null,
    downloadUrl: 'https://drive.google.com/file/d/1el9NmULgFKnzc5eUpBZu3fQIMA6AYz87/view?usp=drive_link',
    features: ['Dashboard KPIs', 'Punto de Venta POS', 'Inventario Inteligente', 'Facturación Electrónica', 'RRHH y Nómina', 'Multi-empresa', 'Retenciones IVA/ISLR', 'Reportes Gerenciales'],
    category: 'Empresarial',
    featured: true
  },
  {
    id: 'pizzaflow',
    name: 'PizzaFlow POS',
    tagline: 'Punto de Venta para Pizzerías',
    description: 'Sistema de punto de venta diseñado específicamente para pizzerías y restaurantes. Gestión de pedidos en tiempo real, personalización de pizzas con ingredientes, control de mesas, cocina con pantalla de preparación, inventario de insumos, reportes de ventas diarios/semanales, y sistema de delivery integrado. Interfaz táctil optimizada para rapidez.',
    price: 200,
    image: 'assets/products/pizzaflow.png',
    pdf: 'pdfs/pizzaflow.pdf',
    pdfLabel: 'Manual Comercial',
    downloadUrl: 'https://drive.google.com/file/d/1joz5_PbcZfN_IxA8ENYpraRKFydrCmJn/view?usp=drive_link',
    features: ['POS Táctil', 'Gestión de Pedidos', 'Control de Mesas', 'Pantalla de Cocina', 'Delivery Integrado', 'Inventario de Insumos'],
    category: 'Restaurantes'
  },
  {
    id: 'midas-condominio',
    name: 'MIDAS Rentas & Condominio',
    tagline: 'Gestión Inmobiliaria Inteligente',
    description: 'Sistema completo de administración de propiedades, condominios y alquileres. Control de inquilinos con perfiles detallados, facturación automatizada de alquileres, cobros vía WhatsApp, alertas legales venezolanas (prórrogas, desahucio), gestión de alquileres vacacionales (Airbnb/Booking), tablero de ocupación por niveles, y generación de cartas legales automáticas.',
    price: 150,
    image: 'assets/products/condominio.png',
    pdf: 'pdfs/condominio.pdf',
    pdfLabel: 'Brochure Comercial',
    downloadUrl: 'https://drive.google.com/file/d/1a60FJXA0skl9g6tRWBPwpvvpi2XFyZEF/view?usp=drive_link',
    features: ['Control de Inquilinos', 'Facturación Automática', 'Alertas Legales', 'Cobros por WhatsApp', 'Alquileres Vacacionales', 'Cartas Legales Auto'],
    category: 'Inmobiliaria'
  },
  {
    id: 'astraecho',
    name: 'AstraEcho AI',
    tagline: 'Gestión Médica con Inteligencia Artificial',
    description: 'Software médico de nueva generación con inteligencia artificial. Directorio de pacientes con historial clínico completo, agendamiento de citas inteligente, generación de reportes médicos con IA, módulo de visión diagnóstica, registro de consultas detallado, y configuración multi-especialidad. Interfaz futurista diseñada para profesionales de la salud.',
    price: 150,
    image: 'assets/products/astraecho.png',
    pdf: 'pdfs/astraecho.pdf',
    pdfLabel: 'Manual de Usuario',
    downloadUrl: 'https://drive.google.com/file/d/1uKpMRoxWePdbpwVeKa9zTyJgvC3l_czG/view?usp=drive_link',
    features: ['Historial Clínico', 'Citas Inteligentes', 'Reportes con IA', 'Visión Diagnóstica', 'Multi-especialidad', 'Agenda Automática'],
    category: 'Medicina'
  },
  {
    id: 'nitido',
    name: 'Nítido Autolavado',
    tagline: 'Gestión Profesional de Autolavados',
    description: 'Sistema integral para administrar autolavados y car wash. Registro de vehículos con historial de servicios, control de empleados y comisiones, gestión de productos e inventario de insumos, punto de venta rápido, reportes de productividad por empleado, estadísticas de ingresos, y programa de fidelización de clientes frecuentes.',
    price: 150,
    image: 'assets/products/nitido.png',
    pdf: 'pdfs/nitido.pdf',
    pdfLabel: 'Manual Completo',
    downloadUrl: 'https://drive.google.com/file/d/111CsxmKts4ZBpFLfI296uyN4YvGbdKLX/view?usp=drive_link',
    features: ['Registro Vehicular', 'Control de Empleados', 'POS Rápido', 'Inventario Insumos', 'Reportes Productividad', 'Fidelización'],
    category: 'Servicios'
  },
  {
    id: 'codescan',
    name: 'CodeScan Pro',
    tagline: 'Inventario con Código de Barras',
    description: 'Sistema especializado de control de inventarios con lector de código de barras integrado. Entrada y salida de productos por escaneo, generación e impresión de etiquetas con códigos de barras, alertas de stock mínimo, reportes de movimientos, gestión de proveedores, y control de múltiples almacenes. Ideal para tiendas, farmacias y distribuidoras.',
    price: 100,
    image: 'assets/products/codescan.png',
    pdf: null,
    pdfLabel: null,
    downloadUrl: 'https://drive.google.com/file/d/1PNcWYNYUXKR4614TB-DKGdAMy7TeJqPh/view?usp=drive_link',
    features: ['Lector de Barras', 'Etiquetas Imprimibles', 'Alertas de Stock', 'Multi-almacén', 'Reportes de Movimiento', 'Gestión Proveedores'],
    category: 'Inventario'
  },
  {
    id: 'nestaflow',
    name: 'NestaFlow',
    tagline: 'Alquileres Vacacionales & Airbnb',
    description: 'Sistema especializado para la gestión de propiedades vacacionales y alquileres temporales (Airbnb, Booking, VRBO). Calendario interactivo de reservas, control de huéspedes, check-in/check-out, gestión de limpieza y mantenimiento, KPIs de ocupación e ingresos (ADR, RevPAR), y cálculo automático de tarifas por temporada.',
    price: 150,
    image: 'assets/products/nestaflow.png',
    pdf: 'pdfs/nestaflow.pdf',
    pdfLabel: 'Manual de Usuario',
    downloadUrl: 'https://drive.google.com/file/d/12hv8qrzRKwwK8u9hxkl74cnWgZXmrUln/view?usp=drive_link',
    features: ['Calendario Reservas', 'Control de Huéspedes', 'Check-in / Check-out', 'Gestión de Limpieza', 'KPIs Ocupación', 'Tarifas Temporada'],
    category: 'Hospedaje'
  }
];


// ── Matrix Digital Rain Engine ──────────────────────────────────
class MatrixRain {
  constructor(canvasId) {
    this.canvas = document.getElementById(canvasId);
    this.ctx = this.canvas.getContext('2d');
    this.columns = [];
    this.chars = 'アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロワヲン0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ<>{}[]|/\\=+*&^%$#@!';
    this.fontSize = 14;
    this.resizeHandler = this.resize.bind(this);
    this.animFrame = null;
    this.init();
  }

  init() {
    window.addEventListener('resize', this.resizeHandler);
    this.resize();
    this.animate();
  }

  resize() {
    this.canvas.width = window.innerWidth;
    this.canvas.height = window.innerHeight;
    const colCount = Math.floor(this.canvas.width / this.fontSize);
    this.columns = Array.from({ length: colCount }, () =>
      Math.floor(Math.random() * -50)
    );
  }

  draw() {
    this.ctx.fillStyle = 'rgba(0, 0, 0, 0.06)';
    this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);
    this.ctx.font = `${this.fontSize}px monospace`;

    for (let i = 0; i < this.columns.length; i++) {
      const char = this.chars[Math.floor(Math.random() * this.chars.length)];
      const x = i * this.fontSize;
      const y = this.columns[i] * this.fontSize;

      // Brighter green for the head of each column
      if (Math.random() > 0.92) {
        this.ctx.fillStyle = '#ffffff';
      } else {
        const brightness = Math.random();
        if (brightness > 0.5) {
          this.ctx.fillStyle = '#00ff41';
        } else {
          this.ctx.fillStyle = 'rgba(0, 255, 65, 0.6)';
        }
      }

      this.ctx.fillText(char, x, y);

      if (y > this.canvas.height && Math.random() > 0.975) {
        this.columns[i] = 0;
      }
      this.columns[i]++;
    }
  }

  animate() {
    this.draw();
    this.animFrame = requestAnimationFrame(() => this.animate());
  }
}


// ── Product Card Renderer ───────────────────────────────────────
function renderProducts() {
  const grid = document.getElementById('products-grid');
  if (!grid) return;

  grid.innerHTML = products.map(product => `
    <article class="product-card reveal-item" data-product-id="${product.id}">
      <div class="card-image-container">
        <img src="${product.image}" alt="${product.name}" class="card-image" loading="lazy">
        <div class="card-badge">1er MES GRATIS</div>
        <div class="card-category">${product.category}</div>
      </div>
      <div class="card-content">
        <h3 class="card-title">${product.name}</h3>
        <p class="card-tagline">${product.tagline}</p>
        <p class="card-description">${product.description}</p>
        <div class="card-price">
          <span class="price-currency">$</span>
          <span class="price-amount">${product.price}</span>
          <span class="price-label">Licencia de por vida</span>
        </div>
        <div class="card-actions">
          <a href="${product.downloadUrl}" target="_blank" rel="noopener" class="btn btn-download" title="Descargar desde Google Drive">
            <span class="btn-icon">⬇</span> Descargar
          </a>
          <button class="btn btn-details" onclick="openModal('${product.id}')" title="Ver detalles completos">
            Ver Más
          </button>
        </div>
      </div>
    </article>
  `).join('');

  // Re-initialize scroll reveal and card tilt for new elements
  initScrollReveal();
  initCardTilt();
}


// ── Modal System ────────────────────────────────────────────────
function openModal(productId) {
  const product = products.find(p => p.id === productId);
  if (!product) return;

  const modal = document.getElementById('product-modal');
  const content = modal.querySelector('.modal-content');

  // Build features HTML
  const featuresHtml = product.features.map(f =>
    `<div class="modal-feature"><span class="feature-check">✓</span>${f}</div>`
  ).join('');

  // Build PDF button
  const pdfBtn = product.pdf
    ? `<a href="${product.pdf}" target="_blank" class="btn-modal btn-pdf">📄 ${product.pdfLabel || 'Ver PDF'}</a>`
    : '';

  // Build WhatsApp message
  const waMessage = encodeURIComponent(
    `🟢 *AVANTE — Solicitud de Licencia*\n` +
    `━━━━━━━━━━━━━━━━━━━━\n` +
    `📦 Producto: ${product.name}\n` +
    `💰 Precio: $${product.price} USD (Licencia de por vida)\n` +
    `━━━━━━━━━━━━━━━━━━━━\n` +
    `Hola, estoy interesado en adquirir la licencia de *${product.name}*. ¿Cómo procedo con el pago?`
  );
  const waLink = `https://wa.me/${WHATSAPP_NUMBER}?text=${waMessage}`;

  content.innerHTML = `
    <button class="modal-close" onclick="closeModal()" aria-label="Cerrar">&times;</button>
    <div class="modal-image-container">
      <img src="${product.image}" alt="${product.name}" class="modal-image">
    </div>
    <div class="modal-body">
      <p class="modal-category">${product.category}</p>
      <h2 class="modal-title">${product.name}</h2>
      <p class="modal-tagline">${product.tagline}</p>
      <p class="modal-description">${product.description}</p>
      <div class="modal-features">${featuresHtml}</div>
      <div class="modal-price-section">
        <div class="modal-price-info">
          <span class="modal-price-tag">Licencia de por vida</span>
          <span class="modal-price-value"><span>$</span>${product.price}</span>
        </div>
        <div class="modal-free-badge">⚡ 1er MES GRATIS</div>
      </div>
      <div class="modal-actions">
        <a href="${product.downloadUrl}" target="_blank" rel="noopener" class="btn-modal btn-download-modal">⬇ Descargar Gratis</a>
        ${pdfBtn}
        <a href="${waLink}" target="_blank" rel="noopener" class="btn-modal btn-buy">💬 Comprar Licencia por WhatsApp</a>
      </div>
    </div>
  `;

  modal.classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  const modal = document.getElementById('product-modal');
  modal.classList.remove('active');
  document.body.style.overflow = '';
}


// ── Scroll Reveal (Intersection Observer) ───────────────────────
function initScrollReveal() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

  document.querySelectorAll('.reveal-item').forEach(item => {
    observer.observe(item);
  });
}


// ── 3D Card Tilt Effect ─────────────────────────────────────────
function initCardTilt() {
  document.querySelectorAll('.product-card').forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      const rotateX = ((y - centerY) / centerY) * -6;
      const rotateY = ((x - centerX) / centerX) * 6;

      card.style.transform = `perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-8px)`;
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = 'perspective(800px) rotateX(0deg) rotateY(0deg) translateY(0px)';
    });
  });
}


// ── Navbar Scroll Effect ────────────────────────────────────────
function initNavbarScroll() {
  const navbar = document.getElementById('navbar');
  if (!navbar) return;

  let ticking = false;
  window.addEventListener('scroll', () => {
    if (!ticking) {
      requestAnimationFrame(() => {
        if (window.scrollY > 80) {
          navbar.classList.add('scrolled');
        } else {
          navbar.classList.remove('scrolled');
        }
        ticking = false;
      });
      ticking = true;
    }
  });
}


// ── Mobile Hamburger Menu ───────────────────────────────────────
function initMobileMenu() {
  const hamburger = document.querySelector('.nav-hamburger');
  const navLinks = document.querySelector('.nav-links');
  if (!hamburger || !navLinks) return;

  hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('active');
  });

  // Close menu on link click
  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('active');
    });
  });
}


// ── Typing Animation ───────────────────────────────────────────
function initTypingEffect() {
  const element = document.getElementById('typing-text');
  if (!element) return;

  const phrases = [
    'Potencia tu negocio con software profesional.',
    'Primer mes completamente gratis.',
    'Licencias de por vida. Un solo pago.',
    'Soporte técnico dedicado vía WhatsApp.',
    '7 soluciones para 7 industrias diferentes.',
    'Diseñado en Venezuela. Hecho con pasión.'
  ];

  let phraseIndex = 0;
  let charIndex = 0;
  let isDeleting = false;
  let currentText = '';

  function type() {
    const currentPhrase = phrases[phraseIndex];

    if (isDeleting) {
      currentText = currentPhrase.substring(0, charIndex - 1);
      charIndex--;
    } else {
      currentText = currentPhrase.substring(0, charIndex + 1);
      charIndex++;
    }

    element.innerHTML = `<span class="typed-text">${currentText}</span><span class="cursor"></span>`;

    let delay = isDeleting ? 30 : 55;

    if (!isDeleting && charIndex === currentPhrase.length) {
      delay = 2500; // Pause at end
      isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      phraseIndex = (phraseIndex + 1) % phrases.length;
      delay = 400;
    }

    setTimeout(type, delay);
  }

  // Start after a short delay
  setTimeout(type, 1200);
}


// ── Counter Animation ──────────────────────────────────────────
function initCounterAnimation() {
  const counters = document.querySelectorAll('.stat-number');
  if (!counters.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const counter = entry.target;
        const target = parseInt(counter.dataset.target);
        const suffix = counter.dataset.suffix || '';
        animateCounter(counter, 0, target, 2000, suffix);
        observer.unobserve(counter);
      }
    });
  }, { threshold: 0.5 });

  counters.forEach(counter => observer.observe(counter));
}

function animateCounter(element, start, end, duration, suffix) {
  const startTime = performance.now();

  function update(currentTime) {
    const elapsed = currentTime - startTime;
    const progress = Math.min(elapsed / duration, 1);
    // Ease out quart
    const eased = 1 - Math.pow(1 - progress, 4);
    const current = Math.floor(start + (end - start) * eased);

    element.textContent = current.toLocaleString() + suffix;

    if (progress < 1) {
      requestAnimationFrame(update);
    } else {
      element.textContent = end.toLocaleString() + suffix;
    }
  }

  requestAnimationFrame(update);
}


// ── Close Modal on Escape / Backdrop Click ──────────────────────
function initModalEvents() {
  const modal = document.getElementById('product-modal');
  if (!modal) return;

  // Close on backdrop click
  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });

  // Close on Escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeModal();
  });
}


// ── Smooth Scroll for Anchor Links ──────────────────────────────
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      e.preventDefault();
      const targetId = anchor.getAttribute('href').slice(1);
      const targetElement = document.getElementById(targetId);
      if (targetElement) {
        const navHeight = document.getElementById('navbar')?.offsetHeight || 0;
        const targetPosition = targetElement.offsetTop - navHeight - 20;
        window.scrollTo({ top: targetPosition, behavior: 'smooth' });
      }
    });
  });
}


// ── Initialize Everything on DOM Ready ──────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  // Start Matrix Rain
  new MatrixRain('matrix-canvas');

  // Render products
  renderProducts();

  // Initialize interactions
  initNavbarScroll();
  initMobileMenu();
  initTypingEffect();
  initCounterAnimation();
  initModalEvents();
  initSmoothScroll();

  // Also reveal non-product items (steps)
  initScrollReveal();
});
