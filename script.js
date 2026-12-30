/**
 * Capa & Escala 3D — Medellín
 * Interactividad: Cotizador COP, WhatsApp deep-link, scroll reveals y tilt 3D.
 */
(() => {
  // Reemplaza este número por tu WhatsApp real de Colombia (sin '+' ni espacios)
  const WHATSAPP_NUMBER = "573000000000";

  const weightRange = document.getElementById("weightRange");
  const hoursRange = document.getElementById("hoursRange");
  const weightOut = document.getElementById("weightOut");
  const hoursOut = document.getElementById("hoursOut");
  const prepCheck = document.getElementById("prepCheck");
  const multiColorCheck = document.getElementById("multiColorCheck");
  const urgentCheck = document.getElementById("urgentCheck");
  const priceRangeEl = document.getElementById("priceRange");
  const clientNote = document.getElementById("clientNote");
  const whatsappCta = document.getElementById("whatsappCta");
  const segButtons = document.querySelectorAll(".seg-btn");
  const serviceTriggers = document.querySelectorAll(".select-service");

  let selectedService = "maqueta";

  const SERVICE_CONFIG = {
    maqueta:  { label: "Maqueta Arquitectónica", marginMultiplier: 1.65, baseSetup: 15000 },
    mockup:   { label: "Mockup / Lote Empresa B2B", marginMultiplier: 1.85, baseSetup: 22000 },
    diseno:   { label: "Diseño Paramétrico / Objeto", marginMultiplier: 1.75, baseSetup: 18000 },
    modelado: { label: "Diseño y Modelado 3D a Medida", marginMultiplier: 1.9, baseSetup: 45000 }
  };

  function formatCOP(value) {
    return "$" + Math.round(value / 1000) * 1000 + " COP";
  }

  function formatCOPClean(value) {
    const rounded = Math.round(value / 1000) * 1000;
    return "$" + rounded.toLocaleString("es-CO");
  }

  function updateQuote() {
    const grams = Number(weightRange.value);
    const hours = Number(hoursRange.value);
    const cfg = SERVICE_CONFIG[selectedService];

    weightOut.textContent = `${grams} g`;
    hoursOut.textContent = `${hours} h`;

    // Costo base orientativo Medellín: PLA ~$85/g, energía+desgaste ~$1.610/h + setup
    const materialCost = grams * 85;
    const machineCost = hours * 1610;
    const prepCost = prepCheck.checked ? 45000 : 0;

    const rawCost = (materialCost + machineCost + cfg.baseSetup + prepCost) * 1.15;
    let estimated = rawCost * cfg.marginMultiplier;

    if (multiColorCheck && multiColorCheck.checked) {
      estimated *= 1.25;
    }

    if (urgentCheck.checked) {
      estimated *= 1.3;
    }

    const low = estimated * 0.92;
    const high = estimated * 1.12;
    priceRangeEl.textContent = `${formatCOPClean(low)} – ${formatCOPClean(high)} COP`;

    const noteText = clientNote.value.trim() ? `\n• Detalles: ${clientNote.value.trim()}` : "";
    const msg =
      `Hola Capa & Escala 3D, quiero cotizar:\n` +
      `• Servicio: ${cfg.label}\n` +
      `• Peso estimado: ${grams} g\n` +
      `• Tiempo estimado: ${hours} h\n` +
      `• Preparación de archivo: ${prepCheck.checked ? "Sí" : "No (ya tengo STL/3MF)"}\n` +
      `• Multicolor (hasta 4): ${multiColorCheck && multiColorCheck.checked ? "Sí" : "No (1 color)"}\n` +
      `• Entrega Express 24h: ${urgentCheck.checked ? "Sí" : "No"}\n` +
      `• Estimado web: ${priceRangeEl.textContent}${noteText}`;

    whatsappCta.href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`;
  }

  segButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      segButtons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      selectedService = btn.dataset.val;
      updateQuote();
    });
  });

  serviceTriggers.forEach((btn) => {
    btn.addEventListener("click", () => {
      const targetService = btn.dataset.service;
      selectedService = targetService;
      segButtons.forEach((b) => {
        b.classList.toggle("active", b.dataset.val === targetService);
      });
      updateQuote();
      document.getElementById("cotizador").scrollIntoView({ behavior: "smooth" });
    });
  });

  [weightRange, hoursRange, prepCheck, multiColorCheck, urgentCheck, clientNote].forEach((el) => {
    if (!el) return;
    el.addEventListener("input", updateQuote);
    el.addEventListener("change", updateQuote);
  });

  updateQuote();

  // Mobile Menu Toggle
  const menuToggle = document.getElementById("menuToggle");
  const mobileNav = document.getElementById("mobileNav");
  if (menuToggle && mobileNav) {
    menuToggle.addEventListener("click", () => {
      const isHidden = mobileNav.hasAttribute("hidden");
      if (isHidden) {
        mobileNav.removeAttribute("hidden");
        menuToggle.setAttribute("aria-expanded", "true");
      } else {
        mobileNav.setAttribute("hidden", "");
        menuToggle.setAttribute("aria-expanded", "false");
      }
    });

    mobileNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        mobileNav.setAttribute("hidden", "");
        menuToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // Scroll Reveal Observer
  const reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    reveals.forEach((el) => observer.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add("is-visible"));
  }

  // Subtle 3D Tilt on Hero Frame (Desktop)
  const heroTilt = document.getElementById("heroTilt");
  if (heroTilt && window.matchMedia("(pointer: fine)").matches) {
    heroTilt.addEventListener("mousemove", (e) => {
      const rect = heroTilt.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      heroTilt.style.transform = `perspective(900px) rotateY(${x * 6}deg) rotateX(${-y * 6}deg)`;
    });
    heroTilt.addEventListener("mouseleave", () => {
      heroTilt.style.transform = "perspective(900px) rotateY(0deg) rotateX(0deg)";
    });
  }
})();
