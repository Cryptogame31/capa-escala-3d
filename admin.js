/**
 * Capa & Escala 3D — Panel Interno Admin & Operaciones
 * Persiste checklists y pedidos en localStorage, calcula costos reales y copia plantillas.
 */
(() => {
  const formatCOP = (n) => "$" + Math.round(n).toLocaleString("es-CO") + " COP";

  // 1. Checklists persistentes
  const STORAGE_CHECKS = "capa_escala_admin_checks_v1";
  const savedChecks = JSON.parse(localStorage.getItem(STORAGE_CHECKS) || "{}");
  document.querySelectorAll(".checklist input[type='checkbox']").forEach((cb) => {
    const id = cb.dataset.id;
    if (savedChecks[id]) cb.checked = true;
    cb.addEventListener("change", () => {
      savedChecks[id] = cb.checked;
      localStorage.setItem(STORAGE_CHECKS, JSON.stringify(savedChecks));
    });
  });

  // 2. Calculadora interna de costos reales
  const inputs = [
    "admRollo", "admGramos", "admHorasMaq", "admKwh",
    "admDesgaste", "admHorasDis", "admTarifaDis", "admEmpaque", "admMargen"
  ].map((id) => document.getElementById(id));

  const costoOut = document.getElementById("admCostoOut");
  const precioOut = document.getElementById("admPrecioOut");
  const anticipoOut = document.getElementById("admAnticipoOut");
  const utilidadOut = document.getElementById("admUtilidadOut");

  function calcAdmin() {
    const rollo = Number(document.getElementById("admRollo").value) || 0;
    const gramos = Number(document.getElementById("admGramos").value) || 0;
    const horasMaq = Number(document.getElementById("admHorasMaq").value) || 0;
    const kwh = Number(document.getElementById("admKwh").value) || 0;
    const desgaste = Number(document.getElementById("admDesgaste").value) || 0;
    const horasDis = Number(document.getElementById("admHorasDis").value) || 0;
    const tarifaDis = Number(document.getElementById("admTarifaDis").value) || 0;
    const empaque = Number(document.getElementById("admEmpaque").value) || 0;
    const margen = Number(document.getElementById("admMargen").value) || 0;

    const cMaterial = (rollo / 1000) * gramos;
    const cEnergia = 0.12 * horasMaq * kwh;
    const cDesgaste = horasMaq * desgaste;
    const cDiseno = horasDis * tarifaDis;

    const costoConFallo = (cMaterial + cEnergia + cDesgaste + cDiseno + empaque) * 1.15;
    const precioVenta = costoConFallo * (1 + margen / 100);
    const anticipo = precioVenta * 0.5;
    const utilidad = precioVenta - costoConFallo;

    costoOut.textContent = formatCOP(costoConFallo);
    precioOut.textContent = formatCOP(precioVenta);
    anticipoOut.textContent = formatCOP(anticipo);
    utilidadOut.textContent = formatCOP(utilidad);
  }

  inputs.forEach((el) => el && el.addEventListener("input", calcAdmin));
  calcAdmin();

  // 3. Copiar plantillas WhatsApp
  document.querySelectorAll(".copy-btn").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const text = document.getElementById(btn.dataset.target).textContent;
      try {
        await navigator.clipboard.writeText(text);
        const orig = btn.textContent;
        btn.textContent = "¡Copiado ✓!";
        setTimeout(() => (btn.textContent = orig), 1600);
      } catch {
        alert("No se pudo copiar automáticamente; selecciona el texto manualmente.");
      }
    });
  });

  // 4. Tracker de Pedidos (LocalStorage)
  const STORAGE_ORDERS = "capa_escala_orders_v1";
  let orders = JSON.parse(localStorage.getItem(STORAGE_ORDERS) || "[]");
  const ordersBody = document.getElementById("ordersBody");
  const orderForm = document.getElementById("orderForm");

  const STATES = ["Cotizado", "Anticipo 50% OK", "En Diseño", "Imprimiendo", "Entregado"];

  function saveAndRenderOrders() {
    localStorage.setItem(STORAGE_ORDERS, JSON.stringify(orders));
    ordersBody.innerHTML = "";
    if (!orders.length) {
      ordersBody.innerHTML = `<tr><td colspan="6" style="color:var(--text-muted);">Sin pedidos registrados aún. Agrega el primero arriba.</td></tr>`;
      return;
    }
    orders.forEach((ord, idx) => {
      const tr = document.createElement("tr");
      const selectOpts = STATES.map(
        (st) => `<option value="${st}" ${ord.state === st ? "selected" : ""}>${st}</option>`
      ).join("");

      tr.innerHTML = `
        <td><strong>${ord.client}</strong></td>
        <td>${ord.line}</td>
        <td>${formatCOP(ord.total)}</td>
        <td>${formatCOP(ord.total * 0.5)}</td>
        <td><select class="state-sel" data-idx="${idx}" style="background:rgba(255,255,255,0.05);color:var(--text);border:1px solid var(--border-strong);border-radius:6px;padding:4px 6px;">${selectOpts}</select></td>
        <td><button type="button" class="btn btn--ghost btn--sm del-ord" data-idx="${idx}">✕</button></td>
      `;
      ordersBody.appendChild(tr);
    });

    ordersBody.querySelectorAll(".state-sel").forEach((sel) => {
      sel.addEventListener("change", (e) => {
        orders[Number(e.target.dataset.idx)].state = e.target.value;
        saveAndRenderOrders();
      });
    });

    ordersBody.querySelectorAll(".del-ord").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        orders.splice(Number(e.target.dataset.idx), 1);
        saveAndRenderOrders();
      });
    });
  }

  orderForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const client = document.getElementById("ordClient").value.trim();
    const line = document.getElementById("ordLine").value;
    const total = Number(document.getElementById("ordTotal").value) || 0;
    if (!client || total <= 0) return;

    orders.unshift({ client, line, total, state: "Cotizado" });
    orderForm.reset();
    saveAndRenderOrders();
  });

  saveAndRenderOrders();
})();
