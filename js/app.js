/* ==========================================================================
   ⚙️ TIAGOTECH CORE APPLICATION CONTROLLER (APP.JS)
   100% Focused on Business Software, Sistemas a Medida & AI Assistant
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  const body = document.body;

  // ==================== 🏹 TIAGOTECH ARROW CURSOR CONTROLLER (OPCIÓN 1 - GPU ACCELERATED) ====================
  const cursorDot = document.getElementById('cursor-dot');
  const cursorRing = document.getElementById('cursor-ring');
  const isTouchDevice = ('ontouchstart' in window) || (navigator.maxTouchPoints > 0) || window.innerWidth < 992;

  if (isTouchDevice) {
    if (cursorDot) cursorDot.style.display = 'none';
    if (cursorRing) cursorRing.style.display = 'none';
  } else if (cursorDot && cursorRing) {
    cursorRing.style.width = '';
    cursorRing.style.height = '';
    cursorRing.style.borderRadius = '';

    // Inyectar el SVG de la flecha tecnológica ultra-optimizada (Vector limpio, Cero filtro SVG)
    cursorDot.innerHTML = `
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="tiagoArrowGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#0084FF" />
            <stop offset="60%" stop-color="#0ea5e9" />
            <stop offset="100%" stop-color="#22C55E" />
          </linearGradient>
        </defs>
        <path d="M2 2L8.5 22.5L12.5 13.5L21.5 9.5L2 2Z" fill="url(#tiagoArrowGrad)" stroke="#FFFFFF" stroke-width="1.3" stroke-linejoin="round"/>
        <circle cx="12.5" cy="13.5" r="1.6" fill="#FFFFFF"/>
      </svg>
    `;

    let mouseX = -100, mouseY = -100;
    let ringX = -100, ringY = -100;
    let isInitialized = false;
    let ringRafId = null;
    let isRingActive = true;

    // Seguimiento suave de la retícula orbital HUD (solo corre mientras el anillo alcanza al puntero)
    function animateRing() {
      if (!isRingActive) {
        ringRafId = null;
        return;
      }

      const dx = mouseX - ringX;
      const dy = mouseY - ringY;

      if (Math.abs(dx) < 0.15 && Math.abs(dy) < 0.15) {
        ringX = mouseX;
        ringY = mouseY;
        cursorRing.style.transform = `translate3d(${ringX.toFixed(1)}px, ${ringY.toFixed(1)}px, 0)`;
        ringRafId = null;
        return;
      }

      ringX += dx * 0.22;
      ringY += dy * 0.22;

      cursorRing.style.transform = `translate3d(${ringX.toFixed(1)}px, ${ringY.toFixed(1)}px, 0)`;
      ringRafId = requestAnimationFrame(animateRing);
    }

    // Seguimiento 1:1 inmediato en tiempo real mediante translate3d (Cero Reflow, 0% CPU en reposo)
    document.addEventListener('mousemove', (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;

      if (!isInitialized) {
        ringX = mouseX;
        ringY = mouseY;
        cursorDot.style.opacity = '1';
        cursorRing.style.opacity = '0.4';
        cursorRing.style.transform = `translate3d(${ringX.toFixed(1)}px, ${ringY.toFixed(1)}px, 0)`;
        isInitialized = true;
      }

      cursorDot.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0)`;
      if (!ringRafId && isRingActive) {
        ringRafId = requestAnimationFrame(animateRing);
      }
    }, { passive: true });

    // Pausa de renderizado cuando la pestaña está en segundo plano (Ahorro de batería y CPU)
    document.addEventListener('visibilitychange', () => {
      isRingActive = !document.hidden;
      if (isRingActive) {
        if (!ringRafId && isInitialized && (Math.abs(mouseX - ringX) >= 0.15 || Math.abs(mouseY - ringY) >= 0.15)) {
          ringRafId = requestAnimationFrame(animateRing);
        }
      } else if (ringRafId) {
        cancelAnimationFrame(ringRafId);
        ringRafId = null;
      }
    });

    // Elementos interactivos que activan la retícula HUD "Target Locked"
    const TARGETS = 'a, button, .btn, .cc-btn-apk, .cc-quick-chip, .btn-adm, .admin-filter-btn, .proof-thumb, .copy-mini-btn, .month-pill-btn, .pay-method-tab, .proof-dropzone, .btn-whatsapp, .chatbot-bubble, .chatbot-system-row, .chatbot-back-btn, .mobile-menu-btn, .glass-card, .system-card, .faq-item summary, .step-option-btn, .chip, input, select, textarea';

    let isTargetHovered = false;
    document.addEventListener('mouseover', (e) => {
      const isTarget = !!e.target.closest(TARGETS);
      if (isTarget !== isTargetHovered) {
        isTargetHovered = isTarget;
        document.body.classList.toggle('cursor-hover', isTargetHovered);
      }
    }, { passive: true });

    // Feedback táctil instantáneo al hacer clic (efecto recoil)
    document.addEventListener('mousedown', () => document.body.classList.add('cursor-click'), { passive: true });
    document.addEventListener('mouseup', () => document.body.classList.remove('cursor-click'), { passive: true });

    // Gestión de entrada y salida de la ventana
    document.addEventListener('mouseleave', () => {
      cursorDot.style.opacity = '0';
      cursorRing.style.opacity = '0';
    }, { passive: true });

    document.addEventListener('mouseenter', () => {
      cursorDot.style.opacity = '1';
      cursorRing.style.opacity = '0.4';
    }, { passive: true });
  }

  // ==================== 🍔 MOBILE MENU INTERACTIVITY ====================
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const mobileNavMenu = document.getElementById('mobile-nav-menu');

  function closeMobileMenu() {
    if (!mobileNavMenu) return;
    mobileNavMenu.classList.remove('active');
    if (mobileMenuBtn) mobileMenuBtn.classList.remove('active');
    document.body.style.overflow = '';
  }

  window.toggleMobileMenu = function() {
    if (!mobileNavMenu) return;
    const willOpen = !mobileNavMenu.classList.contains('active');
    mobileNavMenu.classList.toggle('active', willOpen);
    if (mobileMenuBtn) mobileMenuBtn.classList.toggle('active', willOpen);
    document.body.style.overflow = willOpen ? 'hidden' : '';
  };

  if (mobileMenuBtn && mobileNavMenu) {
    mobileMenuBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      window.toggleMobileMenu();
    });

    // Manejo confiable de todos los enlaces dentro del menú móvil (scroll a anclas + navegación)
    mobileNavMenu.querySelectorAll('a').forEach((link) => {
      // Limpiar posibles onclick inline legados para evitar doble toggle
      if (link.hasAttribute('onclick')) {
        link.removeAttribute('onclick');
      }
      link.addEventListener('click', (e) => {
        const href = (link.getAttribute('href') || '').trim();
        if (href.startsWith('#') && href.length > 1) {
          const targetEl = document.querySelector(href);
          if (targetEl) {
            e.preventDefault();
            closeMobileMenu();
            setTimeout(() => {
              const headerOffset = 76;
              const y = targetEl.getBoundingClientRect().top + window.scrollY - headerOffset;
              window.scrollTo({ top: Math.max(0, y), behavior: 'smooth' });
              if (history.replaceState) history.replaceState(null, '', href);
            }, 60);
            return;
          }
        }
        closeMobileMenu();
      });
    });

    // Cerrar al tocar fuera del menú
    document.addEventListener('click', (e) => {
      if (mobileNavMenu.classList.contains('active') && !mobileNavMenu.contains(e.target) && !mobileMenuBtn.contains(e.target)) {
        closeMobileMenu();
      }
    });
  }

  // ==================== 🎛️ SMART CATALOG AUTO-FILL ====================
  const selectDropdown = document.getElementById('form-service');
  document.querySelectorAll('a[href^="#contacto"]').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const card = btn.closest('.system-card');
      if (card && selectDropdown) {
        const title = card.querySelector('h3')?.innerText.toLowerCase() || '';
        if (title.includes('personalizado') || title.includes('medida')) selectDropdown.value = 'custom';
        else if (title.includes('pos')) selectDropdown.value = 'pos';
        else if (title.includes('menú') || title.includes('menu')) selectDropdown.value = 'menu_qr';
        else if (title.includes('cita')) selectDropdown.value = 'citas';
        else if (title.includes('facturador') || title.includes('cotizador')) selectDropdown.value = 'cotizador';
        else if (title.includes('gimnasio') || title.includes('gym')) selectDropdown.value = 'gym';
        else if (title.includes('dashboard')) selectDropdown.value = 'dashboard';
        else if (title.includes('e-commerce') || title.includes('tienda')) selectDropdown.value = 'ecommerce';
      }
    });
  });

  // Selección automática de plan en páginas de sistemas individuales
  document.querySelectorAll('.plan-btn[data-plan]').forEach(btn => {
    btn.addEventListener('click', () => {
      const selectedPlan = btn.getAttribute('data-plan');
      const formPlan = document.getElementById('form-plan');
      const formMsg = document.getElementById('form-msg');
      if (formPlan && selectedPlan) {
        formPlan.value = selectedPlan;
      }
      if (formMsg && selectedPlan) {
        setTimeout(() => {
          if (!formMsg.value.trim()) {
            formMsg.value = `¡Hola Tiago! Estoy interesado en el plan [ ${selectedPlan} ] y me gustaría activarlo para mi negocio.`;
          }
        }, 0);
      }
    });
  });

  // ==================== 📨 WEB3FORMS AJAX SUBMISSION & SUCCESS FLOW ====================
  const contactForm = document.getElementById('contact-form');
  const contactSuccessCard = document.getElementById('contact-form-success');
  const formSuccessWaBtn = document.getElementById('form-success-wa-btn');
  const formResetBtn = document.getElementById('form-reset-btn');

  if (contactForm) {
    contactForm.addEventListener('submit', async (e) => {
      e.preventDefault();

      // 🛡️ Hardening Anti-Spam: Rate limiting en cliente (45s cooldown)
      const lastSubmit = sessionStorage.getItem('tiagotech_form_last_submit');
      if (lastSubmit && (Date.now() - parseInt(lastSubmit, 10)) < 45000) {
        alert('⏳ Por seguridad y control de spam, por favor espera unos segundos antes de enviar otra consulta, o escríbenos directamente a WhatsApp (+58 424-7046941).');
        return;
      }

      // 🛡️ Hardening: Validación estricta de formato de correo
      const emailInput = contactForm.querySelector('input[type="email"]');
      const emailVal = emailInput ? emailInput.value.trim() : '';
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(emailVal)) {
        alert('⚠️ Por favor ingresa una dirección de correo electrónico válida.');
        if (emailInput) emailInput.focus();
        return;
      }

      const submitBtn = contactForm.querySelector('button[type="submit"]');
      const originalText = submitBtn ? submitBtn.innerText : 'Enviar';

      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.innerText = 'Enviando requerimientos...';
      }

      const formData = new FormData(contactForm);
      const jsonObject = Object.fromEntries(formData.entries());

      try {
        const response = await fetch('https://api.web3forms.com/submit', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json'
          },
          body: JSON.stringify(jsonObject)
        });

        const result = await response.json();

        if (response.status === 200) {
          // Registrar tiempo de envío exitoso para rate-limiting
          sessionStorage.setItem('tiagotech_form_last_submit', Date.now().toString());

          // Personalizar botón de WhatsApp de seguimiento
          const clientName = (jsonObject.name || '').trim();
          const serviceSelect = contactForm.querySelector('select[name="service"]');
          const serviceName = serviceSelect ? serviceSelect.options[serviceSelect.selectedIndex].text : 'un sistema';

          if (formSuccessWaBtn) {
            const waText = encodeURIComponent(`¡Hola Tiago! Acabo de enviar el formulario web sobre ${serviceName}. Mi nombre o negocio es "${clientName}". Me gustaría consultar detalles y disponibilidad.`);
            formSuccessWaBtn.href = `https://wa.me/584247046941?text=${waText}`;
          }

          // Transición elegante en pantalla
          contactForm.style.display = 'none';
          if (contactSuccessCard) {
            contactSuccessCard.style.display = 'block';
            contactSuccessCard.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
          }
          contactForm.reset();
        } else {
          alert('⚠️ Ocurrió un inconveniente al enviar: ' + (result.message || 'Inténtalo más tarde o escríbenos por WhatsApp.'));
        }
      } catch (err) {
        console.error('Error al enviar formulario:', err);
        alert('⚠️ Error de conexión. Si lo prefieres, contáctanos directamente a nuestro WhatsApp oficial (+58 424-7046941).');
      } finally {
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.innerText = originalText;
        }
      }
    });

    if (formResetBtn && contactSuccessCard) {
      formResetBtn.addEventListener('click', () => {
        contactSuccessCard.style.display = 'none';
        contactForm.style.display = 'block';
      });
    }
  }

  // ==================== 🤖 TIAGOTECH AI CHATBOT ENGINE ====================
  const chatbotBubble = document.getElementById('chatbot-bubble');
  const chatbotWindow = document.getElementById('chatbot-window');
  const chatbotClose = document.getElementById('chatbot-close');
  const chatbotReset = document.getElementById('chatbot-reset-btn');
  const chatbotMessages = document.getElementById('chatbot-messages');
  const chatbotForm = document.getElementById('chatbot-form');
  const chatbotInput = document.getElementById('chatbot-input');
  const chatbotTyping = document.getElementById('chatbot-typing');
  const chatbotPrompts = document.getElementById('chatbot-prompts');

  const KNOWLEDGE_BASE = {
    cuadracaja: {
      title: "📱 CuadraCaja — App Android de Ventas, Fiados e Inventario",
      pageUrl: "cuadracaja.html",
      text: "¡La nueva App móvil oficial de TiagoTech para Android (v1.2.2) con respaldo automático en la nube 24/7!\n\n" +
            "✨ **¿Qué puedes hacer con CuadraCaja desde tu celular?**\n" +
            "• **Carrito Multi-Producto:** Suma varios productos, calcula USD y Bs al instante y descuenta inventario automático.\n" +
            "• **Tasa BCV en Vivo:** Actualización oficial automática y calculadora rápida USD ⇄ Bs.\n" +
            "• **Control de Fiados + WhatsApp:** Lleva cuentas por cobrar, registra abonos y envía cobros por WhatsApp en 1 toque.\n" +
            "• **Recibos PDF con tu Logo y RIF:** Comprobantes profesionales listos para compartir.\n" +
            "• **Cierre de Caja y Ganancia Neta:** Desglose por Efectivo $, Pago Móvil, Efectivo Bs, Binance o Zelle restando tus gastos.\n\n" +
            "💰 **Planes de Lanzamiento CuadraCaja:**\n" +
            "• **Prueba Gratis:** $0 por 7 días completos.\n" +
            "• **Plan Mensual (Lanzamiento solo este mes):** $5 USD/mes *(precio regular después: $8/mes)*.\n" +
            "• **Plan Anual:** $50 USD/año *(máximo ahorro)*.\n\n" +
            "📲 **Descarga el APK directo y pide tu cuenta de prueba gratis tocando abajo.**"
    },
    telegram_bot: {
      title: "🤖 Bots de Telegram para Personas & Empresas (T-Bot)",
      tgUrl: "https://t.me/tiagotech_tbot_bot",
      pageUrl: "sistema-telegram-bot.html",
      text: "¡El nuevo sistema oficial de TiagoTech! Automatiza la atención de tu negocio, cobra suscripciones y monetiza comunidades en Telegram las 24 horas del día.\n\n" +
            "✨ **Beneficios comerciales clave:**\n" +
            "• **Monetización de Canales & Grupos VIP:** Cobro de membresías automáticas con enlaces de acceso temporales de 1 solo uso que se revocan si el usuario no renueva.\n" +
            "• **Alertas y Notificaciones en Tiempo Real:** Recibe avisos instantáneos en tu teléfono cuando se registre una venta, nuevo pedido o balance.\n" +
            "• **Menús y Botones Visuales Interactivos:** Menús rápidos con botones en pantalla, catálogos y respuestas 24/7 sin depender de WhatsApp.\n" +
            "• **Integración Directa:** Conectado a tus bases de datos, sistemas web o pasarelas de pago (Pago Móvil, Binance Pay, transferencias).\n\n" +
            "🤖 **T-Bot ya está activo en Telegram:** Puedes probarlo en vivo ahora mismo hablando con **@tiagotech_tbot_bot** tocando el botón azul de abajo.\n\n" +
            "💼 **Cotización:** Planes y presupuestos a la medida según las funciones que requiera tu empresa o canal."
    },
    custom: {
      title: "💻 Software & Sistemas Web 100% a la Medida (Personalizado)",
      text: "¡El servicio más solicitado y de mayor impacto de TiagoTech! Desarrollamos cualquier solución web o software creada desde cero para adaptarse a los flujos únicos de tu empresa.\n\n" +
            "✨ **¿Por qué elegir un sistema a la medida?**\n" +
            "• **El sistema se adapta a tu negocio, no tu negocio a una plantilla genérica.**\n" +
            "• **Levantamiento 1 a 1:** Analizamos cómo opera tu empresa y qué procesos deseas automatizar.\n" +
            "• **Base de Datos Privada:** 100% de tu propiedad, sin comisiones ni intermediarios.\n" +
            "• **Entrega con Instalación y Capacitación:** Todo listo y operativo en tu red o en la nube.\n\n" +
            "💼 **Cotización:** Presupuestos justos y planes de suscripción mensual según la magnitud del proyecto.\n" +
            "👉 Escríbeme a WhatsApp para contarnos tu idea y recibir asesoría inicial sin costo."
    },
    pos: {
      title: "🛒 TiagoTech POS & Inventario Bimoneda",
      text: "El sistema definitivo para blindar tu comercio contra pérdidas y cuadrar tu caja en 3 minutos.\n\n" +
            "✨ **Beneficios comerciales clave:**\n" +
            "• Facturación ultra-rápida en mostrador en bolívares y divisas a tasa del día.\n" +
            "• Control estricto de inventario con alertas de stock mínimo para evitar roturas de stock.\n" +
            "• Arqueo diario exacto de caja sin descuadres (Efectivo, Pago Móvil, Zelle, Binance).\n" +
            "• Módulo de apartados y créditos para clientes frecuentes.\n\n" +
            "💼 **Planes y Cotización:** Mensualidades accesibles con soporte continuo e instalación guiada 1 a 1."
    },
    menu_qr: {
      title: "🍽️ Menú Digital QR + Pedidos WhatsApp",
      text: "Carta interactiva de alta velocidad para restaurantes, pizzerías, cafeterías y food trucks.\n\n" +
            "✨ **Beneficios comerciales clave:**\n" +
            "• Cero descargas de apps: tus comensales escanean en mesa o delivery y ven la carta al instante.\n" +
            "• Ahorra cientos de dólares en reimpresiones: cambia precios o platos agotados en 5 segundos desde tu celular.\n" +
            "• Carrito express que genera el pedido ordenado y lo envía directo al WhatsApp de cocina.\n" +
            "• 0% comisiones por pedido: el 100% de la venta es tuyo.\n\n" +
            "💼 **Planes y Cotización:** Mensualidad accesible adaptada al tamaño de tu local."
    },
    citas: {
      title: "✂️ TiagoTech Citas & Agenda en Piloto Automático",
      text: "Tu recepcionista digital 24/7 para barberías, peluquerías, salones de belleza, spas y consultorios.\n\n" +
            "✨ **Beneficios comerciales clave:**\n" +
            "• Permite que tus clientes se agenden solos desde Instagram o WhatsApp las 24 horas.\n" +
            "• Reduce ausencias gracias a recordatorios automáticos de confirmación.\n" +
            "• Calcula comisiones exactas por especialista o barbero sin discusiones al final del día.\n" +
            "• Agenda visual del día consultable desde cualquier teléfono o tablet.\n\n" +
            "💼 **Planes y Cotización:** Planes a tu medida según la cantidad de profesionales o sillones."
    },
    taller: {
      title: "🔧 Gestión de Talleres Mecánicos & Servicio Técnico",
      text: "Control total de órdenes de trabajo, repuestos y avance para talleres automotrices y centros de reparación.\n\n" +
            "✨ **Beneficios comerciales clave:**\n" +
            "• Emisión de órdenes de servicio digitales con fotos del estado del vehículo o equipo.\n" +
            "• Portal web donde el cliente consulta el avance de su reparación en vivo con su ticket (ahorra decenas de llamadas diarias).\n" +
            "• Desglose transparente de repuestos vs. mano de obra.\n" +
            "• Aviso automático por WhatsApp cuando el trabajo está listo para entregar y cobrar.\n\n" +
            "💼 **Planes y Cotización:** Mensualidad con instalación y acompañamiento para tu equipo."
    },
    cobranzas: {
      title: "💵 Control de Cobranzas & Cuentas por Cobrar",
      text: "La herramienta para distribuidores, mayoristas y comercios que venden a crédito y quieren recuperar su capital a tiempo.\n\n" +
            "✨ **Beneficios comerciales clave:**\n" +
            "• Semáforo visual de clientes: Al día, Por vencer, Morosos.\n" +
            "• Botón de cobro en 1 clic: genera y envía el recordatorio formal por WhatsApp con saldo, número de factura y datos de pago.\n" +
            "• Registro de abonos parciales en bolívares o divisas con recibo digital.\n" +
            "• Controla miles de dólares en la calle sin que te dé pena cobrar ni dañar relaciones comerciales.\n\n" +
            "💼 **Planes y Cotización:** Planes ajustados al volumen de cartera de tu negocio."
    },
    cotizador: {
      title: "📄 Cotizador & Presupuestos Express PDF",
      text: "Herramienta ágil para contratistas, técnicos, carpinteros, herreros y empresas de servicios.\n\n" +
            "✨ **Beneficios comerciales clave:**\n" +
            "• Genera cotizaciones y presupuestos ejecutivos con membrete en menos de 60 segundos.\n" +
            "• Imagen seria y corporativa con tu logotipo, desglose de IVA y condiciones de pago que justifica cobrar más.\n" +
            "• Envío directo del archivo PDF o resumen a WhatsApp y correo en 1 clic.\n\n" +
            "💼 **Planes y Cotización:** Licencia o suscripción flexible según tus requerimientos."
    },
    gym: {
      title: "🏋️ Control de Membresías & Gimnasios",
      text: "Sistema de recepción y socios para gimnasios, dojos de artes marciales, academias de baile y crossfit.\n\n" +
            "✨ **Beneficios comerciales clave:**\n" +
            "• Check-in rápido en puerta por cédula o QR con semáforo visual (Al día / Vencido).\n" +
            "• Cero entrenamientos gratis: detecta inmediatamente a quienes tienen la cuota vencida.\n" +
            "• Mensajes de cobro y recordatorio amigables preconfigurados para WhatsApp.\n" +
            "• Reporte de ingresos del mes y nuevos socios inscritos.\n\n" +
            "💼 **Planes y Cotización:** Mensualidades accesibles adaptadas al número de socios activos."
    },
    dashboard: {
      title: "📊 Dashboards & Reportes Analíticos",
      text: "Transforma tus registros de Excel, CSV o bases de datos en paneles ejecutivos en tiempo real.\n\n" +
            "✨ **Características:**\n" +
            "• Gráficos dinámicos e interactivos (ventas por día, productos más rentables, evolución de gastos).\n" +
            "• Exportación de balances a PDF con un solo clic.\n" +
            "• Privacidad total y arquitectura ligera sin depender de servidores pesados.\n\n" +
            "💼 **Planes y Cotización:** Ajustado al volumen de datos y métricas requeridas."
    },
    ecommerce: {
      title: "🌐 E-Commerce & Tienda Online",
      text: "Portales de comercio electrónico ultra-rápidos para vender tus productos en toda la región.\n\n" +
            "✨ **Características:**\n" +
            "• Catálogo interactivo con filtros por categoría y búsqueda instantánea.\n" +
            "• Carrito de compras con checkout express conectado a WhatsApp o pasarela de pagos.\n" +
            "• Panel de control para cargar nuevos productos y fotos desde tu celular.\n" +
            "• 0% comisiones por transacción.\n\n" +
            "💼 **Planes y Cotización:** Cotización personalizada según catálogo y módulos requeridos."
    },
    pagos: {
      title: "💳 Portal de Pagos & Métodos Disponibles",
      pageUrl: "pagar.html",
      text: "Si ya eres cliente de TiagoTech, puedes consultar tu estado de cuenta, ver tu monto exacto a tasa oficial BCV, reportar tu pago y descargar tu Recibo Oficial PDF directamente en nuestro Portal de Pagos.\n\n" +
            "Aceptamos:\n" +
            "1. 🇻🇪 **Pago Móvil (Bs)**: Banco de Venezuela (0102) a tasa oficial BCV del día.\n" +
            "2. 🟡 **Binance Pay / USDT**: Pagos instantáneos sin comisiones vía criptoactivos estables.\n" +
            "La activación y emisión de tu Recibo Oficial en PDF se procesa al confirmar tu pago."
    },
    garantias: {
      title: "🛡️ Garantías y Soporte TiagoTech",
      text: "Todos los servicios y licencias de TiagoTech incluyen:\n\n" +
            "• 🛠️ **Instalación Guiada 1 a 1**: Conexión remota vía AnyDesk o despliegue en la nube para dejar el sistema listo.\n" +
            "• 🎓 **Capacitación Incluida**: Te enseñamos paso a paso a ti y a tus empleados a operar el software.\n" +
            "• ⚡ **Sin Comisiones por Venta**: Todo lo que factures en tu negocio es 100% tuyo.\n" +
            "• 💬 **Soporte Directo por WhatsApp**: Canal prioritario directo con el desarrollador (+58 424-7046941)."
    }
  };

  function getSystemsMenuHtml() {
    return `
      <div class="chatbot-systems-menu">
        <div class="chatbot-menu-header">📋 Sistemas disponibles (toca uno para ver detalles):</div>
        <div class="chatbot-systems-vertical-list">
          <button type="button" class="chatbot-system-row chatbot-sys-featured" data-key="cuadracaja" style="border-color: rgba(34, 197, 94, 0.55); background: linear-gradient(135deg, rgba(34, 197, 94, 0.16) 0%, rgba(14, 165, 233, 0.10) 100%);">
            <span class="chatbot-sys-icon">📱</span>
            <span class="chatbot-sys-info">
              <strong style="color: #4ADE80;">CuadraCaja — App Android</strong>
              <small style="color: #38BDF8; font-weight: 600;">⚡ NUEVA APP // Ventas, Fiados, BCV &amp; Recibos PDF</small>
            </span>
            <span class="chatbot-sys-arrow">›</span>
          </button>

          <button type="button" class="chatbot-system-row chatbot-sys-featured" data-key="telegram_bot" style="border-color: rgba(42, 171, 238, 0.55); background: linear-gradient(135deg, rgba(42, 171, 238, 0.16) 0%, rgba(0, 132, 255, 0.10) 100%);">
            <span class="chatbot-sys-icon">🤖</span>
            <span class="chatbot-sys-info">
              <strong style="color: #38BDF8;">Bots de Telegram para Negocios & VIP</strong>
              <small style="color: #2AABEE; font-weight: 600;">⚡ NUEVO // Canales VIP, Automatización 24/7 & Pagos</small>
            </span>
            <span class="chatbot-sys-arrow">›</span>
          </button>

          <button type="button" class="chatbot-system-row chatbot-sys-featured" data-key="custom" style="border-color: rgba(0, 132, 255, 0.45); background: linear-gradient(135deg, rgba(0, 132, 255, 0.12) 0%, rgba(34, 197, 94, 0.08) 100%);">
            <span class="chatbot-sys-icon">⭐</span>
            <span class="chatbot-sys-info">
              <strong style="color: #38BDF8;">Software & Sistema a la Medida</strong>
              <small style="color: #4ADE80; font-weight: 600;">🔥 EL MÁS POPULAR // 100% Personalizado</small>
            </span>
            <span class="chatbot-sys-arrow">›</span>
          </button>

          <button type="button" class="chatbot-system-row" data-key="pos">
            <span class="chatbot-sys-icon">🛒</span>
            <span class="chatbot-sys-info">
              <strong>POS & Control de Stock</strong>
              <small>Caja, inventario y facturación ágil</small>
            </span>
            <span class="chatbot-sys-arrow">›</span>
          </button>

          <button type="button" class="chatbot-system-row" data-key="menu_qr">
            <span class="chatbot-sys-icon">🍽️</span>
            <span class="chatbot-sys-info">
              <strong>Menú Digital QR + WhatsApp</strong>
              <small>Restaurantes y delivery sin comisiones</small>
            </span>
            <span class="chatbot-sys-arrow">›</span>
          </button>

          <button type="button" class="chatbot-system-row" data-key="citas">
            <span class="chatbot-sys-icon">✂️</span>
            <span class="chatbot-sys-info">
              <strong>Citas & Agenda Web 24/7</strong>
              <small>Barberías, salones y spas</small>
            </span>
            <span class="chatbot-sys-arrow">›</span>
          </button>

          <button type="button" class="chatbot-system-row" data-key="taller">
            <span class="chatbot-sys-icon">🔧</span>
            <span class="chatbot-sys-info">
              <strong>Talleres & Servicio Técnico</strong>
              <small>Órdenes digitales y rastreo en vivo</small>
            </span>
            <span class="chatbot-sys-arrow">›</span>
          </button>

          <button type="button" class="chatbot-system-row" data-key="cobranzas">
            <span class="chatbot-sys-icon">💵</span>
            <span class="chatbot-sys-info">
              <strong>Cobranzas & Cuentas por Cobrar</strong>
              <small>Semáforo de deudas y cobros 1-clic</small>
            </span>
            <span class="chatbot-sys-arrow">›</span>
          </button>

          <button type="button" class="chatbot-system-row" data-key="cotizador">
            <span class="chatbot-sys-icon">📄</span>
            <span class="chatbot-sys-info">
              <strong>Facturador & Cotizador PDF</strong>
              <small>Presupuestos y notas express en 60s</small>
            </span>
            <span class="chatbot-sys-arrow">›</span>
          </button>

          <button type="button" class="chatbot-system-row" data-key="gym">
            <span class="chatbot-sys-icon">🏋️</span>
            <span class="chatbot-sys-info">
              <strong>Control Gym & Membresías</strong>
              <small>Acceso en puerta y control de socios</small>
            </span>
            <span class="chatbot-sys-arrow">›</span>
          </button>

          <button type="button" class="chatbot-system-row" data-key="ecommerce">
            <span class="chatbot-sys-icon">🌐</span>
            <span class="chatbot-sys-info">
              <strong>E-Commerce & Tienda Online</strong>
              <small>Catálogo y pedidos directo a WhatsApp</small>
            </span>
            <span class="chatbot-sys-arrow">›</span>
          </button>

          <button type="button" class="chatbot-system-row" data-key="dashboard">
            <span class="chatbot-sys-icon">📊</span>
            <span class="chatbot-sys-info">
              <strong>Dashboards & Reportes Analíticos</strong>
              <small>Gráficos y métricas clave en tiempo real</small>
            </span>
            <span class="chatbot-sys-arrow">›</span>
          </button>

          <a href="pagar.html" class="chatbot-system-row" style="text-decoration:none; color:inherit; border-color: rgba(34, 197, 94, 0.45); background: rgba(34, 197, 94, 0.08);">
            <span class="chatbot-sys-icon">💳</span>
            <span class="chatbot-sys-info">
              <strong style="color: #4ADE80;">Pagar Mensualidad / Recibo PDF</strong>
              <small>Consulta tu cuenta por Cédula, tasa BCV y descarga tu recibo</small>
            </span>
            <span class="chatbot-sys-arrow">↗</span>
          </a>

          <button type="button" class="chatbot-system-row" data-key="pagos">
            <span class="chatbot-sys-icon">💳</span>
            <span class="chatbot-sys-info">
              <strong>Métodos de Pago Disponibles</strong>
              <small>Pago Móvil, Binance USDT, Transferencias</small>
            </span>
            <span class="chatbot-sys-arrow">›</span>
          </button>

          <a href="Catalogo_TiagoTech_Sistemas_2026.pdf" target="_blank" download="Catalogo_TiagoTech_Sistemas_2026.pdf" class="chatbot-system-row" style="text-decoration:none; color:inherit;">
            <span class="chatbot-sys-icon">📄</span>
            <span class="chatbot-sys-info">
              <strong>Descargar Catálogo Completo PDF</strong>
              <small>Todos los sistemas en documento listo para imprimir o enviar</small>
            </span>
            <span class="chatbot-sys-arrow">↓</span>
          </a>

          <a href="https://t.me/tiagotech_tbot_bot" target="_blank" rel="noopener noreferrer" class="chatbot-system-row" style="text-decoration:none; color:inherit; border-color: rgba(42, 171, 238, 0.45); background: rgba(42, 171, 238, 0.08);">
            <span class="chatbot-sys-icon"><img src="assets/img/T-Bot/TELEGRAMBOT_avatar.webp" alt="T-Bot" style="width:18px;height:18px;border-radius:50%;object-fit:cover;"></span>
            <span class="chatbot-sys-info">
              <strong style="color: #2AABEE;">Probar a T-Bot en Telegram 🤖</strong>
              <small>Chatear con el bot oficial activo 24/7 (@tiagotech_tbot_bot)</small>
            </span>
            <span class="chatbot-sys-arrow">↗</span>
          </a>

          <button type="button" class="chatbot-system-row chatbot-sys-whatsapp" data-key="whatsapp">
            <span class="chatbot-sys-icon"><img src="assets/img/whatsapp.svg" alt="WhatsApp" class="btn-whatsapp-icon" style="width:16px;height:16px;"></span>
            <span class="chatbot-sys-info">
              <strong>Hablar con Tiago en WhatsApp</strong>
              <small>Asesoría personalizada directa</small>
            </span>
            <span class="chatbot-sys-arrow">›</span>
          </button>
        </div>
      </div>
    `;
  }

  function formatSystemResponse(item) {
    const waText = encodeURIComponent(`¡Hola Tiago! Me interesa cotizar y conocer más detalles sobre ${item.title}.`);
    const waUrl = `https://wa.me/584247046941?text=${waText}`;

    let bodyHtml = item.text
      .replace(/\n\n/g, '<br><br>')
      .replace(/\n/g, '<br>')
      .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
      .replace(/• /g, '&bull; ');

    let extraActionButtons = '';
    if (item.tgUrl) {
      extraActionButtons += `
        <a href="${item.tgUrl}" target="_blank" rel="noopener noreferrer" style="display:inline-flex; align-items:center; justify-content:center; gap:7px; text-decoration:none; padding:9px 12px; font-size:12px; width:100%; box-sizing:border-box; background:linear-gradient(135deg, #2AABEE 0%, #0084FF 100%); color:#fff; border-radius:8px; font-weight:700; box-shadow:0 4px 14px rgba(42,171,238,0.4);">
          🤖 Probar a T-Bot en Telegram (@tiagotech_tbot_bot)
        </a>
      `;
    }
    if (item.pageUrl) {
      extraActionButtons += `
        <a href="${item.pageUrl}" style="display:inline-flex; align-items:center; justify-content:center; gap:7px; text-decoration:none; padding:8px 12px; font-size:11.5px; width:100%; box-sizing:border-box; border:1px solid #2AABEE; color:#38BDF8; border-radius:8px; font-weight:600; text-align:center; background:rgba(42,171,238,0.08);">
          🌐 Ver Información Completa y Demo del Sistema
        </a>
      `;
    }

    return `
      <div style="font-weight:700; font-size:13px; color:var(--accent-primary); margin-bottom:8px;">${item.title}</div>
      <div style="color:#e2e8f0; font-size:12px; line-height:1.5;">${bodyHtml}</div>
      <div style="display:flex; flex-direction:column; gap:7px; margin-top:12px;">
        ${extraActionButtons}
        <a href="${waUrl}" target="_blank" rel="noopener noreferrer" class="btn-whatsapp btn-whatsapp-sm" style="display:inline-flex; align-items:center; justify-content:center; gap:6px; text-decoration:none; padding:8px 12px; font-size:11.5px; width:100%; box-sizing:border-box;">
          <img src="assets/img/whatsapp.svg" alt="WhatsApp" class="btn-whatsapp-icon"> Cotizar con Tiago en WhatsApp (+58 424-7046941)
        </a>
        <button type="button" class="chatbot-back-btn">📋 Ver lista de otros sistemas</button>
      </div>
    `;
  }

  function attachMenuClickHandlers() {
    if (!chatbotMessages) return;

    chatbotMessages.querySelectorAll('.chatbot-system-row:not([data-bound])').forEach(btn => {
      btn.setAttribute('data-bound', 'true');
      btn.addEventListener('click', () => {
        const key = btn.getAttribute('data-key');
        const strong = btn.querySelector('strong');
        const label = strong ? strong.innerText : key;
        handleUserQuery(label, key);
      });
    });

    chatbotMessages.querySelectorAll('.chatbot-back-btn:not([data-bound])').forEach(btn => {
      btn.setAttribute('data-bound', 'true');
      btn.addEventListener('click', () => {
        appendMessage('user', 'Ver lista de sistemas');
        showTyping(() => {
          appendMessage('bot', getSystemsMenuHtml(), true);
        }, 350);
      });
    });
  }

  // 🛡️ Hardening de Seguridad: Función para escapar entidades HTML y prevenir DOM XSS
  function escapeHtml(unsafeText) {
    if (!unsafeText) return '';
    return String(unsafeText)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#039;');
  }

  function appendMessage(sender, text, isHtml = false, autoScroll = true) {
    if (!chatbotMessages) return;
    const msgDiv = document.createElement('div');
    msgDiv.className = `chatbot-msg chatbot-msg-${sender}`;

    const contentDiv = document.createElement('div');
    contentDiv.className = 'chatbot-msg-content';

    if (isHtml) {
      contentDiv.innerHTML = text;
    } else {
      // 🛡️ Prevención estricta contra DOM-based XSS:
      // Se neutralizan caracteres HTML peligrosos antes de aplicar el formateo de estilos
      const safeText = escapeHtml(text);
      let formatted = safeText
        .replace(/\n\n/g, '<br><br>')
        .replace(/\n/g, '<br>')
        .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
        .replace(/• /g, '&bull; ');
      contentDiv.innerHTML = formatted;
    }

    msgDiv.appendChild(contentDiv);
    chatbotMessages.appendChild(msgDiv);
    if (autoScroll) {
      chatbotMessages.scrollTop = chatbotMessages.scrollHeight;
    }

    attachMenuClickHandlers();
  }

  function showTyping(callback, delay = 600) {
    if (chatbotTyping) chatbotTyping.style.display = 'flex';
    if (chatbotMessages) chatbotMessages.scrollTop = chatbotMessages.scrollHeight;

    setTimeout(() => {
      if (chatbotTyping) chatbotTyping.style.display = 'none';
      callback();
    }, delay);
  }

  // Historial contextual para Gemini Flash Lite
  const chatHistory = [];

  function formatAIReply(replyText) {
    let bodyHtml = escapeHtml(replyText)
      .replace(/\n\n/g, '<br><br>')
      .replace(/\n/g, '<br>')
      .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
      .replace(/• /g, '&bull; ');

    const waText = encodeURIComponent('¡Hola Tiago! Estoy hablando con T-Bot en tu web y me gustaría recibir una cotización para mi negocio.');
    const waUrl = `https://wa.me/584247046941?text=${waText}`;

    return `
      <div style="color:#e2e8f0; font-size:12.5px; line-height:1.55;">${bodyHtml}</div>
      <div style="display:flex; flex-direction:column; gap:7px; margin-top:12px;">
        <a href="${waUrl}" target="_blank" rel="noopener noreferrer" class="btn-whatsapp btn-whatsapp-sm" style="display:inline-flex; align-items:center; justify-content:center; gap:6px; text-decoration:none; padding:8px 12px; font-size:11.5px; width:100%; box-sizing:border-box;">
          <img src="assets/img/whatsapp.svg" alt="WhatsApp" class="btn-whatsapp-icon"> Cotizar con Tiago en WhatsApp (+58 424-7046941)
        </a>
        <a href="https://t.me/tiagotech_tbot_bot" target="_blank" rel="noopener noreferrer" style="display:inline-flex; align-items:center; justify-content:center; gap:6px; text-decoration:none; padding:7px 12px; font-size:11.5px; width:100%; box-sizing:border-box; background:rgba(42,171,238,0.12); border:1px solid #2AABEE; color:#38BDF8; border-radius:8px; font-weight:600;">
          🤖 Probar a T-Bot en Telegram (@tiagotech_tbot_bot)
        </a>
        <button type="button" class="chatbot-back-btn">📋 Ver lista de todos los sistemas</button>
      </div>
    `;
  }

  function fallbackRuleResponse(userText) {
    const clean = userText.toLowerCase();

    if (clean.includes('cuadracaja') || clean.includes('cuadra caja') || clean.includes('fiado') || clean.includes('apk') || clean.includes('android')) {
      return formatSystemResponse(KNOWLEDGE_BASE.cuadracaja);
    } else if (clean.includes('telegram') || clean.includes('t-bot') || clean.includes('tbot') || clean.includes('bot') || clean.includes('canal vip') || clean.includes('canales vip')) {
      return formatSystemResponse(KNOWLEDGE_BASE.telegram_bot);
    } else if (clean.includes('personaliz') || clean.includes('a la medida') || clean.includes('medida') || clean.includes('custom') || clean.includes('software a medida') || clean.includes('sistema a la medida') || clean.includes('crear sistema') || clean.includes('programar') || clean.includes('desarrollo') || clean.includes('popular')) {
      return formatSystemResponse(KNOWLEDGE_BASE.custom);
    } else if (clean.includes('pos') || clean.includes('inventario') || clean.includes('stock') || clean.includes('caja') || clean.includes('factura')) {
      return formatSystemResponse(KNOWLEDGE_BASE.pos);
    } else if (clean.includes('menú') || clean.includes('menu') || clean.includes('restaurante') || clean.includes('comida') || clean.includes('qr')) {
      return formatSystemResponse(KNOWLEDGE_BASE.menu_qr);
    } else if (clean.includes('cita') || clean.includes('agenda') || clean.includes('barber') || clean.includes('peluquer') || clean.includes('spa')) {
      return formatSystemResponse(KNOWLEDGE_BASE.citas);
    } else if (clean.includes('cotiz') || clean.includes('presupuesto') || clean.includes('recibo') || clean.includes('pdf')) {
      return formatSystemResponse(KNOWLEDGE_BASE.cotizador);
    } else if (clean.includes('gym') || clean.includes('gimnasio') || clean.includes('socio') || clean.includes('membres')) {
      return formatSystemResponse(KNOWLEDGE_BASE.gym);
    } else if (clean.includes('dash') || clean.includes('reporte') || clean.includes('excel') || clean.includes('analit')) {
      return formatSystemResponse(KNOWLEDGE_BASE.dashboard);
    } else if (clean.includes('e-commerce') || clean.includes('ecommerce') || clean.includes('tienda') || clean.includes('carrito') || clean.includes('online')) {
      return formatSystemResponse(KNOWLEDGE_BASE.ecommerce);
    } else if (clean.includes('pago') || clean.includes('binance') || clean.includes('usdt') || clean.includes('transferencia') || clean.includes('dolar') || clean.includes('bolivar')) {
      return formatSystemResponse(KNOWLEDGE_BASE.pagos);
    } else if (clean.includes('garant') || clean.includes('soporte') || clean.includes('capacit') || clean.includes('instal')) {
      return formatSystemResponse(KNOWLEDGE_BASE.garantias);
    } else if (clean.includes('sistema') || clean.includes('lista') || clean.includes('opciones')) {
      return getSystemsMenuHtml();
    } else if (clean.includes('precio') || clean.includes('costo') || clean.includes('cuanto vale') || clean.includes('plan')) {
      return `<strong>📋 Planes y Cotización TiagoTech:</strong><br><br>` +
        `Todos nuestros sistemas se cotizan de forma personalizada y accesible según las características y necesidades de tu negocio, sin tarifas ocultas ni comisiones por venta.<br><br>` +
        `Todos incluyen soporte prioritario vía WhatsApp, hosting seguro y capacitación completa.<br><br>` +
        `<div style="display:flex; flex-direction:column; gap:7px;">` +
          `<a href="https://wa.me/584247046941?text=%C2%A1Hola%20Tiago!%20Quiero%20una%20cotizaci%C3%B3n%20para%20mi%20negocio." target="_blank" rel="noopener noreferrer" class="btn-whatsapp btn-whatsapp-sm" style="display:inline-flex; align-items:center; justify-content:center; gap:6px; text-decoration:none; padding:8px 12px; font-size:11.5px; width:100%; box-sizing:border-box;">` +
            `<img src="assets/img/whatsapp.svg" alt="WhatsApp" class="btn-whatsapp-icon"> Solicitar Cotización en WhatsApp</a>` +
          `<button type="button" class="chatbot-back-btn">📋 Ver lista de sistemas</button>` +
        `</div>`;
    } else if (clean.includes('hola') || clean.includes('buenas') || clean.includes('saludos') || clean.includes('que tal')) {
      return `¡Hola! 👋 Soy <strong>T-Bot</strong> de <strong>TiagoTech</strong>. También puedes hablar conmigo directo 24/7 por <a href="https://t.me/tiagotech_tbot_bot" target="_blank" rel="noopener noreferrer" style="color: #38BDF8; font-weight: 700; text-decoration: underline;">Telegram (@tiagotech_tbot_bot)</a>.<br><br>` +
        getSystemsMenuHtml();
    } else if (clean.includes('whatsapp') || clean.includes('contacto') || clean.includes('telefono') || clean.includes('tiago')) {
      return `Puedes hablar directamente con Tiago en WhatsApp para una asesoría personalizada:<br><br>` +
        `<a href="https://wa.me/584247046941?text=%C2%A1Hola%20Tiago!%20Quiero%20asesor%C3%ADa%20personalizada%20para%20mi%20negocio." target="_blank" rel="noopener noreferrer" class="btn-whatsapp btn-whatsapp-sm" style="display:inline-flex; align-items:center; justify-content:center; gap:6px; text-decoration:none; padding:8px 12px; font-size:11.5px; width:100%; box-sizing:border-box;">` +
        `<img src="assets/img/whatsapp.svg" alt="WhatsApp" class="btn-whatsapp-icon"> Abrir WhatsApp (+58 424-7046941)</a>` +
        `<button type="button" class="chatbot-back-btn" style="margin-top:8px;">📋 Ver lista de otros sistemas</button>`;
    } else {
      return `Entendido. Para darte la mejor recomendación y cotización exacta para tu caso específico, puedes hablar directamente con Tiago en WhatsApp o elegir uno de nuestros sistemas:<br><br>` +
        `<div style="display:flex; flex-direction:column; gap:7px;">` +
          `<a href="https://wa.me/584247046941?text=%C2%A1Hola%20Tiago!%20Quiero%20asesor%C3%ADa%20para%20mi%20negocio." target="_blank" rel="noopener noreferrer" class="btn-whatsapp btn-whatsapp-sm" style="display:inline-flex; align-items:center; justify-content:center; gap:6px; text-decoration:none; padding:8px 12px; font-size:11.5px; width:100%; box-sizing:border-box;">` +
            `<img src="assets/img/whatsapp.svg" alt="WhatsApp" class="btn-whatsapp-icon"> Escribir a Tiago en WhatsApp</a>` +
          `<button type="button" class="chatbot-back-btn">📋 Ver lista de sistemas</button>` +
        `</div>`;
    }
  }

  async function handleUserQuery(userText, directKey = null) {
    appendMessage('user', userText);

    // 1. Clic directo a un sistema del menú (Respuesta instantánea)
    if (directKey && KNOWLEDGE_BASE[directKey]) {
      showTyping(() => {
        appendMessage('bot', formatSystemResponse(KNOWLEDGE_BASE[directKey]), true);
      }, 300);
      chatHistory.push({ role: 'user', text: userText });
      chatHistory.push({ role: 'bot', text: KNOWLEDGE_BASE[directKey].title });
      return;
    }

    if (directKey === 'whatsapp') {
      showTyping(() => {
        const html = `¿Quieres atención inmediata con Tiago para revisar o cotizar tu proyecto?<br><br>` +
          `<a href="https://wa.me/584247046941?text=%C2%A1Hola%20Tiago!%20Vengo%20del%20asistente%20web%20y%20quiero%20cotizar%20un%20sistema." target="_blank" rel="noopener noreferrer" class="btn-whatsapp btn-whatsapp-sm" style="display:inline-flex; align-items:center; justify-content:center; gap:6px; text-decoration:none; padding:8px 12px; font-size:11.5px; width:100%; box-sizing:border-box;">` +
          `<img src="assets/img/whatsapp.svg" alt="WhatsApp" class="btn-whatsapp-icon"> Abrir Chat en WhatsApp (+58 424-7046941)</a>` +
          `<button type="button" class="chatbot-back-btn" style="margin-top:8px;">📋 Ver lista de otros sistemas</button>`;
        appendMessage('bot', html, true);
      }, 300);
      return;
    }

    // 2. Consulta libre escrita por el usuario: Conectar con Gemini Flash Lite
    if (chatbotTyping) chatbotTyping.style.display = 'flex';
    if (chatbotMessages) chatbotMessages.scrollTop = chatbotMessages.scrollHeight;

    try {
      const response = await fetch('/api/tbot', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: userText,
          history: chatHistory.slice(-4)
        })
      });

      if (chatbotTyping) chatbotTyping.style.display = 'none';

      if (response.ok) {
        const data = await response.json();
        if (data.success && data.reply) {
          appendMessage('bot', formatAIReply(data.reply), true);
          chatHistory.push({ role: 'user', text: userText });
          chatHistory.push({ role: 'bot', text: data.reply });
          return;
        }
      }
      throw new Error('Fallback needed');
    } catch (err) {
      // 3. Fallback inteligente: si falla la red o cuota, responde con el motor local
      if (chatbotTyping) chatbotTyping.style.display = 'none';
      appendMessage('bot', fallbackRuleResponse(userText), true);
    }
  }

  function initChatbot() {
    chatHistory.length = 0;
    if (!chatbotMessages) return;
    chatbotMessages.innerHTML = '';
    if (chatbotPrompts) chatbotPrompts.innerHTML = '';

    const welcomeHtml = `
      <div style="display: flex; flex-direction: column; gap: 10px; margin-bottom: 12px; background: rgba(42, 171, 238, 0.09); border: 1px solid rgba(42, 171, 238, 0.35); padding: 11px 12px; border-radius: 10px;">
        <div style="display: flex; gap: 10px; align-items: flex-start;">
          <img src="assets/img/T-Bot/tbot-perfil_avatar.webp" alt="T-Bot" style="width: 44px; height: 44px; border-radius: 50%; object-fit: cover; object-position: center 20%; border: 2px solid var(--accent-secondary); box-shadow: 0 0 10px rgba(34, 197, 94, 0.35); flex-shrink: 0;">
          <div style="font-size: 12.5px; line-height: 1.5; color: #E2E8F0;">
            ¡Hola! 👋 Soy <strong style="color: #fff;">T-Bot</strong> de <strong style="color: #FFFFFF;">Tiago<span style="color: var(--accent-secondary);">Tech</span></strong>.<br>
            También puedes hablar directamente con <strong style="color: #38BDF8;">T-Bot por Telegram 24/7</strong> (<code style="color: #7DD3FC; font-size: 11px;">@tiagotech_tbot_bot</code>) o elegir un sistema abajo:
          </div>
        </div>
        <a href="https://t.me/tiagotech_tbot_bot" target="_blank" rel="noopener noreferrer" style="display: inline-flex; align-items: center; justify-content: center; gap: 7px; text-decoration: none; padding: 9px 10px; font-size: 11.5px; line-height: 1.2; white-space: nowrap; width: 100%; box-sizing: border-box; background: linear-gradient(135deg, #2AABEE 0%, #0084FF 100%); color: #fff; border-radius: 8px; font-weight: 700; box-shadow: 0 4px 14px rgba(42, 171, 238, 0.35);">
          <img src="assets/img/telegram.svg" alt="Telegram" style="width: 17px; height: 17px; border-radius: 50%; border: 1.5px solid rgba(255,255,255,0.85); flex-shrink: 0;">
          <span>Abrir T-Bot en Telegram ↗</span>
        </a>
      </div>` +
      getSystemsMenuHtml();

    // autoScroll = false para que el usuario empiece arriba viendo el mensaje de saludo
    appendMessage('bot', welcomeHtml, true, false);

    chatbotMessages.scrollTop = 0;
    setTimeout(() => {
      if (chatbotMessages) chatbotMessages.scrollTop = 0;
    }, 50);
  }

  if (chatbotBubble && chatbotWindow) {
    chatbotBubble.addEventListener('click', () => {
      chatbotWindow.classList.toggle('active');
      if (chatbotWindow.classList.contains('active')) {
        if (chatbotMessages && chatbotMessages.children.length === 0) {
          initChatbot();
        } else if (chatbotMessages && chatbotMessages.children.length === 1) {
          chatbotMessages.scrollTop = 0;
          setTimeout(() => {
            if (chatbotMessages) chatbotMessages.scrollTop = 0;
          }, 50);
        }
      }
    });

    if (chatbotClose) {
      chatbotClose.addEventListener('click', () => {
        chatbotWindow.classList.remove('active');
      });
    }

    if (chatbotReset) {
      chatbotReset.addEventListener('click', () => {
        initChatbot();
      });
    }

    if (chatbotForm && chatbotInput) {
      chatbotForm.addEventListener('submit', (e) => {
        e.preventDefault();
        // 🛡️ Límite de seguridad de 500 caracteres para evitar ataques de DoS o saturación del DOM
        const text = chatbotInput.value.trim().slice(0, 500);
        if (text) {
          handleUserQuery(text);
          chatbotInput.value = '';
        }
      });
    }
  }

  // ==========================================
  // 💬 WIDGET FLOTANTE DE WHATSAPP CON POPUP
  // ==========================================
  const waPopup = document.getElementById('wa-popup');
  const waPopupClose = document.getElementById('wa-popup-close');
  let waAutoCloseTimer = null;

  if (waPopup) {
    // Show popup after 3 seconds only if not dismissed before
    const isDismissed = sessionStorage.getItem('wa_popup_dismissed');

    if (!isDismissed && window.innerWidth > 768) {
      setTimeout(() => {
        waPopup.classList.add('active');

        // Auto-close after 6 seconds so it NEVER blocks client reading
        waAutoCloseTimer = setTimeout(() => {
          waPopup.classList.remove('active');
        }, 6000);
      }, 3000);

      // Hide immediately as soon as the user starts scrolling to read
      let scrolled = false;
      window.addEventListener('scroll', () => {
        if (!scrolled && waPopup.classList.contains('active')) {
          scrolled = true;
          waPopup.classList.remove('active');
          if (waAutoCloseTimer) clearTimeout(waAutoCloseTimer);
        }
      }, { passive: true });

      // Pause auto-close if the user hovers over the popup
      waPopup.addEventListener('mouseenter', () => {
        if (waAutoCloseTimer) clearTimeout(waAutoCloseTimer);
      });

      // Resume auto-close if user leaves the popup
      waPopup.addEventListener('mouseleave', () => {
        waAutoCloseTimer = setTimeout(() => {
          waPopup.classList.remove('active');
        }, 2000);
      });
    }

    if (waPopupClose) {
      waPopupClose.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        waPopup.classList.remove('active');
        sessionStorage.setItem('wa_popup_dismissed', 'true');
        if (waAutoCloseTimer) clearTimeout(waAutoCloseTimer);
      });
    }
  }

  // ==========================================
  // ❓ FAQ ACORDEÓN INTERACTIVO
  // ==========================================
  const faqItems = document.querySelectorAll('.faq-item');
  faqItems.forEach(item => {
    const question = item.querySelector('.faq-question');
    if (question) {
      question.addEventListener('click', () => {
        const isOpen = item.classList.contains('open');
        faqItems.forEach(other => other.classList.remove('open'));
        if (!isOpen) {
          item.classList.add('open');
        }
      });
    }
  });

  // ==========================================
  // 🧭 ASESOR INTERACTIVO EN 3 PASOS (WIZARD)
  // ==========================================
  const wizardStep1 = document.getElementById('wizard-step-1');
  const wizardStep2 = document.getElementById('wizard-step-2');
  const wizardStep3 = document.getElementById('wizard-step-3');
  const node1 = document.getElementById('wizard-node-1');
  const node2 = document.getElementById('wizard-node-2');
  const node3 = document.getElementById('wizard-node-3');
  const goalsGrid = document.getElementById('wizard-goals-grid');
  const backBtn = document.getElementById('wizard-back-btn');
  const resultBox = document.getElementById('wizard-result-box');

  let selectedBusiness = null;
  let selectedBusinessLabel = '';

  const BUSINESS_GOALS = {
    custom: [
      { goal: 'custom_full', title: 'Crear un software desde cero para mi empresa', desc: 'Reglas de negocio propias, bases de datos exclusivas y automatización integral.', system: 'Software & Sistemas Web Personalizados (A la Medida)', icon: '⭐', url: 'sistema-personalizado.html' },
      { goal: 'custom_rubro', title: 'Digitalizar clínica, distribuidora, logística o colegio', desc: 'Sistemas especializados para sectores específicos que no resuelven apps genéricas.', system: 'Software & Sistemas Web Personalizados (A la Medida)', icon: '💻', url: 'sistema-personalizado.html' },
      { goal: 'custom_portal', title: 'Portal web exclusivo para clientes y personal', desc: 'Panel privado con accesos por rol, reportes avanzados y sincronización en la nube.', system: 'Software & Sistemas Web Personalizados (A la Medida)', icon: '🌐', url: 'sistema-personalizado.html' }
    ],
    comercio: [
      { goal: 'pos', title: 'Cobrar rápido y controlar inventario', desc: 'Registrar ventas de mostrador, arqueos de caja y alertas de stock bajo.', system: 'TiagoTech POS & Inventario', icon: '🛒', url: 'sistema-pos.html' },
      { goal: 'online', title: 'Vender por internet las 24 horas', desc: 'Catálogo web propio con carrito de compra y pagos automatizados.', system: 'E-Commerce & Tienda Online', icon: '🌐', url: 'sistema-ecommerce.html' },
      { goal: 'facturas', title: 'Emitir presupuestos formales', desc: 'Cotizaciones en PDF con logo y datos bancarios para clientes mayoristas.', system: 'Facturador & Cotizador Express PDF', icon: '📄', url: 'sistema-cotizador.html' }
    ],
    gastronomia: [
      { goal: 'menu_qr', title: 'Carta interactiva con pedidos a WhatsApp', desc: 'Clientes escanean el QR en la mesa y envían el pedido directo a tu cocina.', system: 'Menú Digital QR + WhatsApp', icon: '🍽️', url: 'sistema-menu-qr.html' },
      { goal: 'pos_food', title: 'Punto de venta y caja rápida', desc: 'Cobrar mesas, tickets de consumo y control de stock de insumos.', system: 'TiagoTech POS & Inventario', icon: '🛒', url: 'sistema-pos.html' },
      { goal: 'analytics_food', title: 'Controlar costos, mermas y ganancias', desc: 'Dashboards con gráficos de ventas semanales y balance mensual.', system: 'Dashboards & Analytics', icon: '📊', url: 'sistema-dashboard.html' }
    ],
    citas: [
      { goal: 'agenda', title: 'Agendamiento online de turnos', desc: 'Clientes eligen especialista, servicio y hora sin llamadas ni desorden.', system: 'Sistema de Citas & Agenda Online', icon: '📅', url: 'sistema-citas.html' },
      { goal: 'caja_citas', title: 'Cobro de servicios y comisiones', desc: 'Llevar la cuenta de lo que produjo cada barbero, estilista o doctor.', system: 'TiagoTech POS & Inventario', icon: '🛒', url: 'sistema-pos.html' }
    ],
    servicios: [
      { goal: 'telegram_bot', title: 'Bot de Telegram para atención o canal VIP', desc: 'Monetizar suscripciones VIP o responder consultas de clientes automáticamente 24/7.', system: 'Bots de Telegram para Personas & Empresas', icon: '🤖', url: 'sistema-telegram-bot.html' },
      { goal: 'taller', title: 'Órdenes de servicio y rastreo de reparación', desc: 'Gestionar equipos/vehículos, repuestos y avisar por WhatsApp cuando estén listos.', system: 'Gestión de Talleres & Servicio Técnico', icon: '🔧', url: 'sistema-talleres.html' },
      { goal: 'cobranzas', title: 'Control de clientes morosos y cuentas por cobrar', desc: 'Semáforo de deudores y recordatorios formales de pago en 1 clic.', system: 'Control de Cobranzas & Cuentas por Cobrar', icon: '💵', url: 'sistema-cobranzas.html' },
      { goal: 'cotizador', title: 'Cotizaciones en PDF en 60 segundos', desc: 'Presupuestos ejecutivos con membrete listos para enviar por WhatsApp al cliente.', system: 'Facturador & Cotizador Express PDF', icon: '📄', url: 'sistema-cotizador.html' },
      { goal: 'dash_servicios', title: 'Control de proyectos y cobranzas', desc: 'Saber exactamente cuánto dinero tienes por cobrar de trabajos pendientes.', system: 'Dashboards & Analytics', icon: '📊', url: 'sistema-dashboard.html' }
    ],
    fitness: [
      { goal: 'gym', title: 'Control de accesos y mensualidades', desc: 'Saber quién pagó y avisar por WhatsApp cuando la cuota está por vencer.', system: 'Control de Membresías & Gimnasios', icon: '🏋️', url: 'sistema-gym.html' },
      { goal: 'citas_fit', title: 'Reserva de clases y cupos limitados', desc: 'Gestionar horarios de spinning, yoga, crossfit o artes marciales.', system: 'Sistema de Citas & Agenda Online', icon: '📅', url: 'sistema-citas.html' }
    ],
    ecommerce: [
      { goal: 'store', title: 'Tienda virtual rápida con catálogo propio', desc: 'Vende sin comisiones de terceros con pasarelas de pago listas.', system: 'E-Commerce & Tienda Online', icon: '🌐', url: 'sistema-ecommerce.html' },
      { goal: 'dash_ecom', title: 'Métricas de pedidos y conversión', desc: 'Gráficos de ventas diarias, clientes recurrentes y productos estrella.', system: 'Dashboards & Analytics', icon: '📊', url: 'sistema-dashboard.html' }
    ]
  };

  const choiceBtns = document.querySelectorAll('#wizard-step-1 .wizard-choice-btn');
  choiceBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      selectedBusiness = btn.getAttribute('data-business');
      selectedBusinessLabel = btn.getAttribute('data-label');

      choiceBtns.forEach(b => b.classList.remove('selected'));
      btn.classList.add('selected');

      renderWizardStep2();
    });
  });

  function renderWizardStep2() {
    if (!goalsGrid || !selectedBusiness) return;
    const goals = BUSINESS_GOALS[selectedBusiness] || BUSINESS_GOALS.comercio;

    goalsGrid.innerHTML = goals.map(item => `
      <button type="button" class="wizard-choice-btn" data-system="${item.system}" data-url="${item.url}" data-title="${item.title}">
        <span class="wizard-choice-icon">${item.icon}</span>
        <span class="wizard-choice-title">${item.title}</span>
        <span class="wizard-choice-desc">${item.desc}</span>
      </button>
    `).join('');

    goalsGrid.querySelectorAll('.wizard-choice-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const systemName = btn.getAttribute('data-system');
        const systemUrl = btn.getAttribute('data-url');
        const goalTitle = btn.getAttribute('data-title');
        renderWizardStep3(systemName, systemUrl, goalTitle);
      });
    });

    wizardStep1.classList.remove('active');
    wizardStep2.classList.add('active');
    node1.classList.add('done');
    node2.classList.add('active');
  }

  if (backBtn) {
    backBtn.addEventListener('click', () => {
      wizardStep2.classList.remove('active');
      wizardStep1.classList.add('active');
      node2.classList.remove('active');
      node1.classList.remove('done');
      node1.classList.add('active');
    });
  }

  function renderWizardStep3(systemName, systemUrl, goalTitle) {
    if (!resultBox) return;

    const waText = encodeURIComponent(`¡Hola Tiago! Hice el asesor express en tu web:\n• Mi tipo de negocio: ${selectedBusinessLabel}\n• Mi objetivo principal: ${goalTitle}\n• Sistema recomendado: ${systemName}\n\nMe gustaría cotizar la instalación y ver una demostración para mi local...`);
    const waLink = `https://wa.me/584247046941?text=${waText}`;

    resultBox.innerHTML = `
      <div style="display: inline-block; background: rgba(39, 201, 63, 0.15); border: 1px solid #27C93F; color: #27C93F; font-size: 11px; font-weight: 800; font-family: var(--font-code); padding: 4px 12px; border-radius: 20px; margin-bottom: 12px;">
        🎯 SISTEMA 100% RECOMENDADO PARA TI
      </div>
      <h3 style="font-size: 24px; font-weight: 800; color: #fff; margin-bottom: 8px; font-family: var(--font-accent);">
        ${systemName}
      </h3>
      <p style="color: var(--text-secondary); font-size: 14px; max-width: 600px; margin: 0 auto 18px auto; line-height: 1.6;">
        Basado en tu rubro (<strong>${selectedBusinessLabel}</strong>) y tu meta de <strong>${goalTitle.toLowerCase()}</strong>, esta es la plataforma exacta que resolverá tus tareas diarias sin complicaciones.
      </p>

      <div style="display: flex; gap: 10px; justify-content: center; flex-wrap: wrap;">
        <a href="${waLink}" target="_blank" rel="noopener noreferrer" class="btn-whatsapp" style="font-size: 15px; padding: 12px 24px;">
          <img src="assets/img/whatsapp.svg" alt="WhatsApp" class="btn-whatsapp-icon"> Cotizar e Instalar por WhatsApp
        </a>
        <a href="${systemUrl}" class="btn btn-outline" style="font-size: 14px;">
          ${systemUrl.startsWith('#') ? 'Ver en Sistemas Destacados &darr;' : 'Ver Detalles & Demo en Vivo &rarr;'}
        </a>
        <button type="button" class="btn" id="wizard-restart-btn" style="background: var(--bg-tertiary); border-color: var(--card-border); color: var(--text-muted); font-size: 13px;">
          🔄 Probar con otro rubro
        </button>
      </div>
    `;

    const restartBtn = document.getElementById('wizard-restart-btn');
    if (restartBtn) {
      restartBtn.addEventListener('click', () => {
        wizardStep3.classList.remove('active');
        wizardStep1.classList.add('active');
        node1.className = 'wizard-step-node active';
        node2.className = 'wizard-step-node';
        node3.className = 'wizard-step-node';
        selectedBusiness = null;
        choiceBtns.forEach(b => b.classList.remove('selected'));
      });
    }

    wizardStep2.classList.remove('active');
    wizardStep3.classList.add('active');
    node2.classList.remove('active');
    node2.classList.add('done');
    node3.classList.add('active');
  }

  // ==========================================
  // 📱 PWA SERVICE WORKER REGISTRATION & INSTALL PROMPT
  // ==========================================
  if ('serviceWorker' in navigator && (window.location.protocol === 'https:' || window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1')) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('/sw.js').then((reg) => {
        if (reg) reg.update();
      }).catch((err) => {
        console.debug('SW registration skipped:', err.message);
      });
    });
  }

  let deferredInstallPrompt = null;
  const pwaInstallBtns = document.querySelectorAll('.pwa-install-pill');

  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    deferredInstallPrompt = e;
    pwaInstallBtns.forEach(btn => {
      btn.style.display = 'inline-flex';
      btn.addEventListener('click', async () => {
        if (!deferredInstallPrompt) return;
        deferredInstallPrompt.prompt();
        const choice = await deferredInstallPrompt.userChoice;
        if (choice && choice.outcome === 'accepted') {
          pwaInstallBtns.forEach(b => b.style.display = 'none');
        }
        deferredInstallPrompt = null;
      });
    });
  });

  window.addEventListener('appinstalled', () => {
    pwaInstallBtns.forEach(b => b.style.display = 'none');
    deferredInstallPrompt = null;
  });

});
