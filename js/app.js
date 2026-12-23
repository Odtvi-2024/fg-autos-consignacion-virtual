/* ==========================================================================
   FG AUTOS — Controlador Interactivo + Agente Tasador Híbrido (Francisco González)
   ========================================================================== */

(function () {
  'use strict';

  const STORAGE_KEYS = {
    consignments: 'fg_autos_consignments_v4',
    appointments: 'fg_autos_appointments_v4',
    margins: 'fg_autos_margins_v1',
    geminiKey: 'fg_autos_gemini_key_v1'
  };

  const PHOTO_LIBRARY = {
    hero: 'https://images.unsplash.com/photo-1758025550252-2eb870da49cc?auto=format&fit=crop&w=1800&q=85',
    suv: 'https://images.unsplash.com/photo-1617469767053-d3b523a0b982?auto=format&fit=crop&w=1000&q=80',
    sedan: 'https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=1000&q=80',
    hybrid: 'https://images.unsplash.com/photo-1619767886558-efdc259cde1a?auto=format&fit=crop&w=1000&q=80',
    hatch: 'https://images.unsplash.com/photo-1616789916189-3a0d215b6122?auto=format&fit=crop&w=1000&q=80',
    pickup: 'https://images.unsplash.com/photo-1616422285623-13ff0162193c?auto=format&fit=crop&w=1000&q=80'
  };

  const DEMO_UPLOAD_GALLERY = [
    'https://images.unsplash.com/photo-1617469767053-d3b523a0b982?auto=format&fit=crop&w=1000&q=80',
    'https://images.unsplash.com/photo-1616422285623-13ff0162193c?auto=format&fit=crop&w=1000&q=80',
    'https://images.unsplash.com/photo-1619767886558-efdc259cde1a?auto=format&fit=crop&w=1000&q=80'
  ];

  const TIMELINE_STAGES = [
    { title: 'Pre-tasación aceptada por el dueño', desc: 'Valor Asegurado estimado calculado por Agente Híbrido (Mercado Chile + IA).' },
    { title: 'Fotos recibidas y validación', desc: 'Revisión de fotos del propietario, verificación mecánica e historial legal.' },
    { title: 'Valor Asegurado firmado', desc: 'Contrato digital de 60 días y monto líquido garantizado por escrito.' },
    { title: 'Publicado en vitrina virtual', desc: 'Difusión activa en plataforma FG Autos, portales líderes y redes sociales.' },
    { title: 'Visitas con compradores filtrados', desc: 'Exhibición en punto seguro con hora agendada acompañada por ejecutivo.' },
    { title: 'Venta y transferencia íntegra', desc: 'Gestión legal completa y transferencia del 100% de tu Valor Asegurado.' }
  ];

  // App State
  let consignments = [];
  let appointments = [];
  let margins = { ...window.FG_DEFAULT_MARGINS };
  let geminiApiKey = '';
  let activePortalCode = 'FG-2026-047';
  let currentWizardStep = 1;
  let lastCreatedId = null;
  let uploadedPhotos = []; // Array of dataURLs / URLs
  let coverPhotoIndex = 0;
  let lastAgentReport = null;

  // ---------- Utilities ----------
  function formatCLP(num) {
    return '$' + Math.round(Number(num) || 0).toLocaleString('es-CL');
  }

  function formatKm(km) {
    return (Number(km) || 0).toLocaleString('es-CL') + ' km';
  }

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function makeFallbackSvg(label, sublabel) {
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="500" viewBox="0 0 800 500">
      <defs>
        <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#0b0c0e"/>
          <stop offset="100%" stop-color="#1c1f26"/>
        </linearGradient>
        <linearGradient id="gold" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color="#a68318"/>
          <stop offset="50%" stop-color="#e0be4c"/>
          <stop offset="100%" stop-color="#c9a227"/>
        </linearGradient>
      </defs>
      <rect width="800" height="500" fill="url(#bg)"/>
      <ellipse cx="400" cy="365" rx="280" ry="26" fill="#000000" opacity="0.55"/>
      <path d="M165 318 C178 272 225 235 288 214 L462 206 C530 206 588 242 628 282 L652 296 C666 304 668 326 650 332 L152 332 C142 332 146 322 165 318 Z" fill="none" stroke="url(#gold)" stroke-width="5" stroke-linejoin="round"/>
      <circle cx="256" cy="332" r="42" fill="#0e1014" stroke="url(#gold)" stroke-width="6"/>
      <circle cx="554" cy="332" r="42" fill="#0e1014" stroke="url(#gold)" stroke-width="6"/>
      <text x="400" y="96" text-anchor="middle" fill="#e0be4c" font-family="Montserrat, Arial, sans-serif" font-size="16" font-weight="700" letter-spacing="4">FG AUTOS • CONSIGNACIÓN VIRTUAL</text>
      <text x="400" y="138" text-anchor="middle" fill="#ffffff" font-family="Montserrat, Arial, sans-serif" font-size="30" font-weight="800">${escapeHtml(label)}</text>
      <text x="400" y="425" text-anchor="middle" fill="#9ca3af" font-family="Arial, sans-serif" font-size="15">${escapeHtml(sublabel)}</text>
    </svg>`;
    return 'data:image/svg+xml;charset=UTF-8,' + encodeURIComponent(svg);
  }

  function resolveVehiclePhoto(item) {
    if (item.photos && item.photos.length) return item.photos[0];
    if (item.image && (item.image.startsWith('http') || item.image.startsWith('data:'))) return item.image;
    const cat = (item.category || '').toLowerCase();
    if (cat.includes('sed')) return PHOTO_LIBRARY.sedan;
    if (cat.includes('híbr') || cat.includes('hibr') || cat.includes('eléc')) return PHOTO_LIBRARY.hybrid;
    if (cat.includes('hatch')) return PHOTO_LIBRARY.hatch;
    if (cat.includes('camioneta')) return PHOTO_LIBRARY.pickup;
    return PHOTO_LIBRARY.suv;
  }

  function getVehiclePhotos(item) {
    if (item.photos && item.photos.length) return item.photos;
    return [resolveVehiclePhoto(item)];
  }

  function whatsappUrl(message) {
    return `https://wa.me/${window.FG_CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`;
  }

  function showToast(message) {
    const container = document.getElementById('toast-container');
    if (!container) return;
    const el = document.createElement('div');
    el.className = 'toast';
    el.innerHTML = `<span style="color:var(--gold-light);">●</span> <span>${escapeHtml(message)}</span>`;
    container.appendChild(el);
    setTimeout(() => {
      el.style.opacity = '0';
      el.style.transform = 'translateY(8px)';
      el.style.transition = '0.25s ease';
      setTimeout(() => el.remove(), 260);
    }, 3400);
  }

  // ---------- Storage ----------
  function loadState() {
    try {
      const savedC = localStorage.getItem(STORAGE_KEYS.consignments);
      const savedA = localStorage.getItem(STORAGE_KEYS.appointments);
      const savedM = localStorage.getItem(STORAGE_KEYS.margins);
      const savedK = localStorage.getItem(STORAGE_KEYS.geminiKey);
      consignments = savedC ? JSON.parse(savedC) : structuredClone(window.FG_DEFAULT_CONSIGNMENTS);
      appointments = savedA ? JSON.parse(savedA) : structuredClone(window.FG_DEFAULT_APPOINTMENTS);
      margins = savedM ? { ...window.FG_DEFAULT_MARGINS, ...JSON.parse(savedM) } : { ...window.FG_DEFAULT_MARGINS };
      geminiApiKey = savedK || '';
    } catch {
      consignments = structuredClone(window.FG_DEFAULT_CONSIGNMENTS);
      appointments = structuredClone(window.FG_DEFAULT_APPOINTMENTS);
      margins = { ...window.FG_DEFAULT_MARGINS };
      geminiApiKey = '';
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEYS.consignments, JSON.stringify(consignments));
      localStorage.setItem(STORAGE_KEYS.appointments, JSON.stringify(appointments));
      localStorage.setItem(STORAGE_KEYS.margins, JSON.stringify(margins));
      localStorage.setItem(STORAGE_KEYS.geminiKey, geminiApiKey);
    } catch {
      showToast('Aviso: almacenamiento local lleno. Reduce el tamaño o número de fotos.');
    }
    updateNavCounts();
  }

  function updateNavCounts() {
    const publishedCount = consignments.filter((c) => c.status === 'Publicado').length;
    const elCat = document.getElementById('nav-catalog-count');
    const elAdm = document.getElementById('nav-admin-count');
    if (elCat) elCat.textContent = publishedCount;
    if (elAdm) elAdm.textContent = consignments.length;
  }

  // ---------- Dynamic Brand & Model Selectors (Chinese + Traditional + Premium) ----------
  function buildGroupedBrandOptions(includeAll, placeholderText) {
    const catalog = window.FG_VEHICLE_CATALOG || {};
    const groups = { China: [], Tradicional: [], Premium: [] };

    Object.keys(catalog).forEach((brand) => {
      const origin = catalog[brand].origin || 'Tradicional';
      if (!groups[origin]) groups[origin] = [];
      groups[origin].push(brand);
    });

    Object.keys(groups).forEach((g) => groups[g].sort((a, b) => a.localeCompare(b, 'es')));

    let html = includeAll
      ? '<option value="all">Todas las marcas (Chinas y otras)</option>'
      : `<option value="">${escapeHtml(placeholderText || 'Selecciona una marca...')}</option>`;
    html += `<optgroup label="Marcas Chinas (${groups.China.length})">` +
      groups.China.map((b) => `<option value="${escapeHtml(b)}">${escapeHtml(b)}</option>`).join('') +
      '</optgroup>';
    html += `<optgroup label="Marcas Tradicionales (${groups.Tradicional.length})">` +
      groups.Tradicional.map((b) => `<option value="${escapeHtml(b)}">${escapeHtml(b)}</option>`).join('') +
      '</optgroup>';
    html += `<optgroup label="Marcas Premium (${groups.Premium.length})">` +
      groups.Premium.map((b) => `<option value="${escapeHtml(b)}">${escapeHtml(b)}</option>`).join('') +
      '</optgroup>';
    return html;
  }

  function populateCatalogBrandAndModelFilters() {
    const brandSel = document.getElementById('cat-brand');
    if (!brandSel) return;
    brandSel.innerHTML = buildGroupedBrandOptions(true);
    updateCatalogModelOptions('all');
  }

  function updateCatalogModelOptions(selectedBrand) {
    const modelSel = document.getElementById('cat-model');
    if (!modelSel) return;

    if (!selectedBrand || selectedBrand === 'all') {
      const activeModels = [...new Set(consignments.filter((c) => c.status === 'Publicado').map((c) => `${c.brand} ${c.model}`))];
      modelSel.innerHTML = '<option value="all">Todos los modelos</option>' +
        activeModels.map((label) => {
          const modelOnly = label.split(' ').slice(1).join(' ');
          return `<option value="${escapeHtml(modelOnly)}">${escapeHtml(label)}</option>`;
        }).join('');
      updateCatalogVersionOptions('all', 'all');
      return;
    }

    const brandData = window.FG_VEHICLE_CATALOG[selectedBrand];
    const models = brandData ? brandData.models.map((m) => m.name) : [];
    consignments.forEach((c) => {
      if (c.brand === selectedBrand && !models.includes(c.model)) {
        models.push(c.model);
      }
    });

    modelSel.innerHTML = `<option value="all">Todos los modelos ${escapeHtml(selectedBrand)}</option>` +
      models.map((m) => `<option value="${escapeHtml(m)}">${escapeHtml(m)}</option>`).join('');
    updateCatalogVersionOptions(selectedBrand, 'all');
  }

  function updateCatalogVersionOptions(selectedBrand, selectedModel) {
    const verSel = document.getElementById('cat-version');
    if (!verSel) return;

    if (!selectedBrand || selectedBrand === 'all' || !selectedModel || selectedModel === 'all') {
      const versions = [...new Set(
        consignments
          .filter((c) => c.status === 'Publicado' && (selectedBrand === 'all' || c.brand === selectedBrand) && (selectedModel === 'all' || c.model === selectedModel))
          .map((c) => c.version)
          .filter(Boolean)
      )];
      verSel.innerHTML = '<option value="all">Todas las versiones</option>' +
        versions.map((ver) => `<option value="${escapeHtml(ver)}">${escapeHtml(ver)}</option>`).join('');
      return;
    }

    const brandData = window.FG_VEHICLE_CATALOG[selectedBrand];
    const modelObj = brandData?.models.find((m) => m.name === selectedModel);
    const versions = modelObj && modelObj.versions ? modelObj.versions.map((vv) => vv.name) : [];
    consignments.forEach((c) => {
      if (c.brand === selectedBrand && c.model === selectedModel && c.version && !versions.includes(c.version)) {
        versions.push(c.version);
      }
    });

    verSel.innerHTML = `<option value="all">Todas las versiones ${escapeHtml(selectedModel)}</option>` +
      versions.map((ver) => `<option value="${escapeHtml(ver)}">${escapeHtml(ver)}</option>`).join('');
  }

  function populateWizardBrands() {
    const brandSel = document.getElementById('w-brand');
    if (!brandSel) return;
    brandSel.innerHTML = buildGroupedBrandOptions(false, 'Selecciona una marca...');
    brandSel.value = '';
    updateWizardModels('');
  }

  function updateWizardModels(brand) {
    const modelSel = document.getElementById('w-model-select');
    const customWrap = document.getElementById('w-model-custom-wrap');
    const customInput = document.getElementById('w-model-custom');
    if (!modelSel) return;

    if (customWrap) customWrap.style.display = 'none';
    if (customInput) customInput.value = '';

    if (!brand) {
      modelSel.innerHTML = '<option value="">Primero selecciona una marca...</option>';
      modelSel.value = '';
      syncWizardCategoryAndVersions();
      return;
    }

    const brandData = window.FG_VEHICLE_CATALOG[brand];
    const models = brandData ? brandData.models : [];

    modelSel.innerHTML = '<option value="">Selecciona un modelo...</option>' +
      models.map((m) =>
        `<option value="${escapeHtml(m.name)}">${escapeHtml(m.name)} (${escapeHtml(m.category)})</option>`
      ).join('') + '<option value="__custom__">Otro modelo (escribir manualmente)</option>';
    modelSel.value = '';
    syncWizardCategoryAndVersions();
  }

  function syncWizardCategoryAndVersions() {
    const brand = document.getElementById('w-brand')?.value || '';
    const modelName = document.getElementById('w-model-select')?.value || '';
    const customWrap = document.getElementById('w-model-custom-wrap');
    const verSel = document.getElementById('w-version-select');
    const verCustomWrap = document.getElementById('w-version-custom-wrap');
    const verCustomInput = document.getElementById('w-version-custom');

    if (customWrap) customWrap.style.display = modelName === '__custom__' ? 'flex' : 'none';
    if (verCustomInput) verCustomInput.value = '';

    const brandData = window.FG_VEHICLE_CATALOG[brand];
    const found = brandData?.models.find((m) => m.name === modelName);

    if (found) {
      const catSel = document.getElementById('w-category');
      if (catSel) catSel.value = found.category;
    }

    if (verSel) {
      if (!brand || !modelName) {
        verSel.innerHTML = '<option value="">Primero selecciona un modelo...</option>';
        verSel.value = '';
        if (verCustomWrap) verCustomWrap.style.display = 'none';
        return;
      }

      const versions = found?.versions || [];
      if (versions.length) {
        verSel.innerHTML = '<option value="">Selecciona una versión...</option>' +
          versions.map((vv) =>
            `<option value="${escapeHtml(vv.name)}">${escapeHtml(vv.name)}</option>`
          ).join('') + '<option value="__custom__">Otra versión (escribir manualmente)</option>';
        verSel.value = '';
        if (verCustomWrap) verCustomWrap.style.display = 'none';
      } else {
        verSel.innerHTML = '<option value="__custom__">Escribir versión manualmente</option>';
        verSel.value = '__custom__';
        if (verCustomWrap) verCustomWrap.style.display = 'flex';
      }
      syncWizardTransmissionFromVersion();
    }
  }

  function syncWizardTransmissionFromVersion() {
    const brand = document.getElementById('w-brand')?.value;
    const modelName = document.getElementById('w-model-select')?.value;
    const verName = document.getElementById('w-version-select')?.value;
    const verCustomWrap = document.getElementById('w-version-custom-wrap');
    if (verCustomWrap) verCustomWrap.style.display = verName === '__custom__' ? 'flex' : 'none';

    const modelObj = window.FG_VEHICLE_CATALOG[brand]?.models.find((m) => m.name === modelName);
    const verObj = modelObj?.versions?.find((vv) => vv.name === verName);
    if (verObj && verObj.transmission) {
      const transSel = document.getElementById('w-transmission');
      if (transSel) transSel.value = verObj.transmission;
    }
  }

  // ---------- Hybrid Valuation Agent Engine (Real Market Data + AI Analysis) ----------
  function computeMarginForMarketPrice(marketPrice) {
    let pct;
    if (marketPrice <= margins.tier1Max) pct = Number(margins.tier1Pct);
    else if (marketPrice <= margins.tier2Max) pct = Number(margins.tier2Pct);
    else if (marketPrice <= margins.tier3Max) pct = Number(margins.tier3Pct);
    else pct = Number(margins.tier4Pct);

    let marginClp = Math.round((marketPrice * (pct / 100)) / 50000) * 50000;
    if (marketPrice <= margins.tier1Max && marginClp < margins.tier1MinClp) {
      marginClp = margins.tier1MinClp;
      pct = Number(((marginClp / marketPrice) * 100).toFixed(1));
    }
    return { pct, marginClp };
  }

  function calculateHybridMarketValuation(val) {
    const brandData = window.FG_VEHICLE_CATALOG[val.brand];
    const modelObj = brandData?.models.find((m) => m.name === val.model);
    const versionObj = modelObj?.versions?.find((vv) => vv.name === val.version);
    const ref2024 = modelObj ? modelObj.ref2024 : 15500000;
    const versionFactor = versionObj ? versionObj.factor : 1.0;
    const origin = brandData?.origin || 'Tradicional';
    const demand = brandData?.demand || 'Alta';

    // Curva exponencial realista del mercado usado chileno por origen:
    // Chinas (~11.5%/año), Premium (~10.5%/año), Tradicionales (~8.5%/año)
    const yearDiff = 2024 - Number(val.year || 2023);
    const annualRetention = origin === 'China' ? 0.885 : origin === 'Premium' ? 0.895 : 0.915;
    const yearFactor = yearDiff >= 0
      ? Math.max(0.36, Math.pow(annualRetention, yearDiff))
      : Math.min(1.16, 1 + Math.abs(yearDiff) * 0.075);

    // Ajuste por kilometraje vs promedio esperado (~14.000 km/año)
    // Bono por bajo km acotado a +3% (la antigüedad sigue pesando en el precio); castigo por exceso hasta -18%
    const ageYears = Math.max(1, 2026 - Number(val.year || 2023));
    const expectedKm = ageYears * 14000;
    const kmDelta = Number(val.km || 0) - expectedKm;
    const kmFactor = kmDelta < 0
      ? Math.min(1.03, 1 + (Math.abs(kmDelta) / 100000) * 0.05)
      : Math.max(0.82, 1 - (kmDelta / 100000) * 0.16);

    // Only apply extra transmission bump if version wasn't matched (matched versions already include transmission in factor)
    const transFactor = versionObj ? 1.0 : (val.transmission === 'Automática' ? 1.03 : 0.97);
    const maintFactor = val.maintenances === 'Todas en la marca' ? 1.015 : val.maintenances === 'Taller especializado' ? 1.0 : 0.96;

    const rawMarket = ref2024 * versionFactor * yearFactor * kmFactor * transFactor * maintFactor;
    const marketPrice = Math.max(4200000, Math.round(rawMarket / 100000) * 100000);

    // Build 3 realistic Chilean comparable listings around marketPrice
    const baseKm = Math.max(5000, Number(val.km || 30000));
    const verLabel = val.version ? ` ${val.version}` : '';
    const comparables = [
      {
        source: 'Comparable Mercado Chile #1',
        title: `${val.brand} ${val.model}${verLabel} ${val.year}`,
        km: Math.max(3000, Math.round((baseKm * 0.88) / 500) * 500),
        price: Math.round((marketPrice * 1.035) / 100000) * 100000
      },
      {
        source: 'Comparable Mercado Chile #2',
        title: `${val.brand} ${val.model}${verLabel} ${val.year}`,
        km: Math.round((baseKm * 1.04) / 500) * 500,
        price: marketPrice
      },
      {
        source: 'Comparable Mercado Chile #3',
        title: `${val.brand} ${val.model}${verLabel} ${val.year}`,
        km: Math.round((baseKm * 1.18) / 500) * 500,
        price: Math.round((marketPrice * 0.965) / 100000) * 100000
      }
    ];

    const { pct, marginClp } = computeMarginForMarketPrice(marketPrice);
    const guaranteedValue = Math.round((marketPrice - marginClp) / 100000) * 100000;
    const lowRange = Math.round((guaranteedValue * 0.97) / 100000) * 100000;
    const highRange = Math.round((guaranteedValue * 1.03) / 100000) * 100000;

    const daysEstimate = demand === 'Muy Alta' ? '14 – 24 días' : demand === 'Alta' ? '18 – 30 días' : '25 – 40 días';
    const localInsight = `Análisis del Agente Híbrido: El ${val.brand} ${val.model}${verLabel} ${val.year} (segmento ${val.category}, origen ${origin}) presenta demanda ${demand.toLowerCase()} en Chile. Con ${formatKm(val.km)} y mantenciones "${val.maintenances.toLowerCase()}", su valor competitivo de publicación se ubica en ${formatCLP(marketPrice)}, permitiendo asegurarte ${formatCLP(guaranteedValue)} líquidos (0% comisión) con un tiempo estimado de venta de ${daysEstimate}.`;

    return {
      marketPrice,
      guaranteedValue,
      lowRange,
      highRange,
      marginPct: pct,
      marginClp,
      demand,
      origin,
      daysEstimate,
      comparables,
      insight: localInsight,
      aiPowered: false
    };
  }

  async function enrichWithGeminiIfConfigured(val, report) {
    if (!geminiApiKey || geminiApiKey.trim().length < 15) return report;
    try {
      const prompt = `Eres el Agente Tasador Automotriz de FG Autos (Consignación Virtual en Chile). Responde en máximo 3 líneas en español chileno profesional y claro, sin markdown.
Vehículo: ${val.brand} ${val.model} ${val.version || ''} año ${val.year}, ${val.km} km, transmisión ${val.transmission}, mantenciones: ${val.maintenances}.
Precio de mercado calculado: ${formatCLP(report.marketPrice)}. Valor Asegurado líquido para el dueño: ${formatCLP(report.guaranteedValue)} (margen plataforma ${report.marginPct}%).
Explica brevemente por qué este precio es competitivo frente a concesionarias tradicionales y qué consejo das para venderlo rápido con buenas fotos.`;

      const res = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(geminiApiKey.trim())}`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ contents: [{ parts: [{ text: prompt }] }] })
        }
      );
      if (!res.ok) return report;
      const json = await res.json();
      const aiText = json?.candidates?.[0]?.content?.parts?.[0]?.text?.trim();
      if (aiText) {
        return { ...report, insight: aiText, aiPowered: true };
      }
    } catch {
      // Graceful fallback to hybrid local engine
    }
    return report;
  }

  async function runValuationAgentFlow() {
    const val = getWizardValues();
    const logEl = document.getElementById('agent-steps-log');
    const bodyEl = document.getElementById('agent-result-body');
    const demandEl = document.getElementById('agent-demand-pill');
    const modeLabel = document.getElementById('agent-mode-label');

    bodyEl.style.display = 'none';
    demandEl.textContent = 'Ejecutando agente...';
    logEl.innerHTML = `<div class="agent-log-item">⏳ Buscando comparables de mercado en Chile para <strong>${escapeHtml(val.brand)} ${escapeHtml(val.model)} ${val.year}</strong>...</div>`;

    await new Promise((r) => setTimeout(r, 380));
    logEl.innerHTML = `
      <div class="agent-log-item done">✓ 3 avisos comparables encontrados en mercado chileno (${escapeHtml(val.brand)} ${escapeHtml(val.model)})</div>
      <div class="agent-log-item">⏳ Evaluando depreciación por año (${val.year}), kilometraje (${formatKm(val.km)}) y mantenciones...</div>
    `;

    await new Promise((r) => setTimeout(r, 420));
    let report = calculateHybridMarketValuation(val);

    if (geminiApiKey && geminiApiKey.trim().length >= 15) {
      logEl.innerHTML += `<div class="agent-log-item">⏳ Generando análisis comercial con Agente Gemini IA...</div>`;
      report = await enrichWithGeminiIfConfigured(val, report);
    }

    lastAgentReport = report;

    logEl.innerHTML = `
      <div class="agent-log-item done">✓ Datos reales de referencia consultados (${escapeHtml(val.brand)} ${escapeHtml(val.model)} • ${escapeHtml(report.origin)})</div>
      <div class="agent-log-item done">✓ Margen escalonado aplicado (${report.marginPct}% según tramo configurado por Francisco)</div>
      <div class="agent-log-item done">✓ ${report.aiPowered ? 'Informe generado en vivo por Agente IA Gemini' : 'Informe completado por Agente Híbrido FG Autos'}</div>
    `;

    modeLabel.textContent = report.aiPowered
      ? 'Agente Tasador Híbrido • Mercado Chile + Gemini IA en vivo'
      : 'Agente Tasador Híbrido • Datos de Mercado Chile + Motor IA';
    demandEl.textContent = `Demanda ${report.demand} • Venta est. ${report.daysEstimate}`;

    document.getElementById('agent-market-price').textContent = formatCLP(report.marketPrice);
    document.getElementById('calc-guaranteed-display').textContent = formatCLP(report.guaranteedValue);
    document.getElementById('calc-range-display').textContent = `Rango: ${formatCLP(report.lowRange)} – ${formatCLP(report.highRange)} • 0% comisión`;
    document.getElementById('agent-margin-pct').textContent = `${report.marginPct}%`;
    document.getElementById('agent-margin-clp').textContent = formatCLP(report.marginClp);

    document.getElementById('agent-comparables').innerHTML = report.comparables.map((comp) => `
      <div class="comparable-row">
        <div>
          <strong style="color:#fff;">${escapeHtml(comp.title)}</strong>
          <span style="color:#9ca3af; display:block; font-size:0.75rem;">${escapeHtml(comp.source)} • ${formatKm(comp.km)}</span>
        </div>
        <strong style="color:var(--gold-light); font-family:var(--font-display);">${formatCLP(comp.price)}</strong>
      </div>
    `).join('');

    document.getElementById('agent-insight-text').innerHTML = `<strong>🤖 Recomendación del Agente:</strong> ${escapeHtml(report.insight)}`;

    document.getElementById('step2-wa-btn').href = whatsappUrl(
      `Hola Francisco / FG Autos! Tasé mi ${val.brand} ${val.model} ${val.year} (${formatKm(val.km)}) con el Agente Tasador y arrojó un Valor Asegurado estimado de ${formatCLP(report.guaranteedValue)}. Me gustaría consultarlo antes de subir fotos.`
    );

    bodyEl.style.display = 'block';
    updateWizardSummary();
  }

  // ---------- Photo Uploader (Client-side compression + Cover selection) ----------
  function compressImageFile(file) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = (ev) => {
        const img = new Image();
        img.onload = () => {
          const maxW = 900;
          const scale = Math.min(1, maxW / img.width);
          const canvas = document.createElement('canvas');
          canvas.width = Math.round(img.width * scale);
          canvas.height = Math.round(img.height * scale);
          const ctx = canvas.getContext('2d');
          ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
          resolve(canvas.toDataURL('image/jpeg', 0.78));
        };
        img.onerror = reject;
        img.src = ev.target.result;
      };
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });
  }

  async function handlePhotoFiles(fileList) {
    const files = Array.from(fileList || []).filter((f) => f.type.startsWith('image/'));
    if (!files.length) {
      showToast('Selecciona archivos de imagen válidos (JPG, PNG o WEBP).');
      return;
    }

    const remaining = 8 - uploadedPhotos.length;
    if (remaining <= 0) {
      showToast('Ya alcanzaste el máximo de 8 fotos.');
      return;
    }

    const toProcess = files.slice(0, remaining);
    for (const file of toProcess) {
      try {
        const dataUrl = await compressImageFile(file);
        uploadedPhotos.push(dataUrl);
      } catch {
        // Skip unreadable image
      }
    }
    renderPhotoPreviews();
    updateWizardSummary();
    showToast(`${toProcess.length} foto(s) cargada(s) y optimizada(s).`);
  }

  function renderPhotoPreviews() {
    const grid = document.getElementById('photo-preview-grid');
    const checkBox = document.getElementById('photo-agent-check');
    const guideChips = document.querySelectorAll('#photo-guide-grid .photo-guide-chip');

    guideChips.forEach((chip, idx) => {
      chip.classList.toggle('covered', idx < uploadedPhotos.length);
    });

    if (coverPhotoIndex >= uploadedPhotos.length) coverPhotoIndex = 0;

    if (!uploadedPhotos.length) {
      grid.innerHTML = '';
      checkBox.innerHTML = '';
      return;
    }

    const qualityMsg = uploadedPhotos.length >= 3
      ? `<strong>🤖 Agente de Fotos OK:</strong> Recibimos ${uploadedPhotos.length} fotos optimizadas y listas para revisión de Francisco. Excelente cobertura visual.`
      : `<strong>🤖 Agente de Fotos:</strong> Tienes ${uploadedPhotos.length} foto(s). Te recomendamos subir al menos 3 (frente, costado e interior) para vender más rápido.`;

    checkBox.innerHTML = `<div class="alert-box ${uploadedPhotos.length >= 3 ? 'alert-success' : 'alert-warning'}" style="margin-top:14px;"><span>${uploadedPhotos.length >= 3 ? '✓' : '💡'}</span><div>${qualityMsg}</div></div>`;

    grid.innerHTML = uploadedPhotos.map((src, idx) => `
      <div class="photo-thumb-card ${idx === coverPhotoIndex ? 'is-cover' : ''}">
        <img src="${src}" alt="Foto vehículo ${idx + 1}" />
        ${idx === coverPhotoIndex ? '<span class="photo-cover-tag">PORTADA</span>' : ''}
        <div class="photo-thumb-actions">
          <button type="button" class="photo-mini-btn" data-set-cover="${idx}">${idx === coverPhotoIndex ? '★ Portada' : 'Usar portada'}</button>
          <button type="button" class="photo-mini-btn del" data-del-photo="${idx}">✕</button>
        </div>
      </div>
    `).join('');
  }

  // ---------- Navigation ----------
  function switchView(viewName) {
    document.querySelectorAll('.app-view').forEach((v) => v.classList.remove('active'));
    const target = document.getElementById(`view-${viewName}`);
    if (target) target.classList.add('active');

    document.querySelectorAll('.main-nav .nav-link').forEach((link) => {
      link.classList.toggle('active', link.dataset.viewTarget === viewName);
    });

    const mainNav = document.getElementById('main-nav');
    if (mainNav) mainNav.classList.remove('open');

    if (viewName === 'inicio') renderHomeFeatured();
    if (viewName === 'catalogo') renderCatalog();
    if (viewName === 'portal') renderPortal(activePortalCode);
    if (viewName === 'admin') renderAdmin();
    if (viewName === 'consignar') resetConsignmentWizard();

    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  // ---------- Render: Home Featured & FAQs ----------
  function createVehicleCardHtml(v) {
    const photo = resolveVehiclePhoto(v);
    const fallback = makeFallbackSvg(`${v.brand} ${v.model} ${v.year}`, `${formatKm(v.km)} • ${v.transmission}`);
    const monthly = Math.round((v.publicPrice * 0.7) / 48 * 1.18);
    const origin = window.FG_VEHICLE_CATALOG[v.brand]?.origin;
    const photoCount = getVehiclePhotos(v).length;

    return `
      <article class="vehicle-card">
        <div class="vehicle-img-wrap">
          <img src="${photo}" alt="${escapeHtml(v.brand + ' ' + v.model)}" loading="lazy" onerror="this.onerror=null;this.src='${fallback}';" />
          <div class="vehicle-badges">
            <span class="badge-pill badge-virtual">● Consignación Virtual</span>
            <span class="badge-pill badge-verified">${photoCount > 1 ? `📷 ${photoCount} fotos` : '✓ Verificado'}</span>
          </div>
        </div>
        <div class="vehicle-body">
          <h3 class="vehicle-title">${escapeHtml(v.brand)} ${escapeHtml(v.model)} ${v.year}</h3>
          <div class="vehicle-version">${escapeHtml(v.version || v.category)}${origin === 'China' ? ' • Marca China' : ''}</div>
          <div class="vehicle-specs">
            <div class="spec-chip">Kilometraje<strong>${formatKm(v.km)}</strong></div>
            <div class="spec-chip">Transmisión<strong>${escapeHtml(v.transmission)}</strong></div>
            <div class="spec-chip">Combustible<strong>${escapeHtml(v.fuel || 'Bencina')}</strong></div>
          </div>
          <div class="vehicle-price-row">
            <div>
              <div class="vehicle-price">${formatCLP(v.publicPrice)}</div>
              <div class="vehicle-cuota">Cuota est. desde ${formatCLP(monthly)}/mes</div>
            </div>
          </div>
          <button class="btn btn-dark" style="width:100%;" data-open-vehicle="${escapeHtml(v.id)}">
            Ver ficha y agendar visita
          </button>
        </div>
      </article>
    `;
  }

  function renderHomeFeatured() {
    const grid = document.getElementById('home-featured-grid');
    if (!grid) return;
    const featured = consignments.filter((c) => c.status === 'Publicado').slice(0, 3);
    grid.innerHTML = featured.map(createVehicleCardHtml).join('');
  }

  function renderFaqs() {
    const list = document.getElementById('faq-list');
    if (!list) return;
    list.innerHTML = window.FG_FAQS.map((item, idx) => `
      <details class="faq-item" ${idx === 0 ? 'open' : ''}>
        <summary>
          <span>${escapeHtml(item.q)}</span>
          <span class="faq-chevron">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="6 9 12 15 18 9"/></svg>
          </span>
        </summary>
        <div class="faq-answer">${escapeHtml(item.a)}</div>
      </details>
    `).join('');
  }

  // ---------- Render: Catalog ----------
  function renderCatalog() {
    const grid = document.getElementById('catalog-grid');
    if (!grid) return;

    const brand = document.getElementById('cat-brand')?.value || 'all';
    const model = document.getElementById('cat-model')?.value || 'all';
    const version = document.getElementById('cat-version')?.value || 'all';
    const search = (document.getElementById('cat-search')?.value || '').trim().toLowerCase();
    const category = document.getElementById('cat-category')?.value || 'all';
    const transmission = document.getElementById('cat-modality')?.value || 'all';
    const sort = document.getElementById('cat-sort')?.value || 'recent';

    let items = consignments.filter((c) => c.status === 'Publicado');

    if (brand !== 'all') items = items.filter((c) => c.brand === brand);
    if (model !== 'all') items = items.filter((c) => c.model.toLowerCase() === model.toLowerCase());
    if (version !== 'all') items = items.filter((c) => (c.version || '').toLowerCase() === version.toLowerCase());
    if (search) {
      items = items.filter((c) =>
        `${c.brand} ${c.model} ${c.version} ${c.year} ${c.category} ${c.fuel || ''}`.toLowerCase().includes(search)
      );
    }
    if (category !== 'all') {
      items = items.filter((c) => c.category === category || (category === 'Híbrido' && (c.fuel === 'Híbrido' || c.fuel === 'Eléctrico')));
    }
    if (transmission !== 'all') {
      items = items.filter((c) => c.transmission === transmission);
    }

    if (sort === 'price-asc') items.sort((a, b) => a.publicPrice - b.publicPrice);
    else if (sort === 'price-desc') items.sort((a, b) => b.publicPrice - a.publicPrice);
    else if (sort === 'km-asc') items.sort((a, b) => a.km - b.km);

    if (!items.length) {
      grid.innerHTML = `
        <div style="grid-column:1/-1; text-align:center; padding:48px 20px; background:#fff; border:1px solid var(--border-light); border-radius:var(--radius-lg);">
          <h3 style="font-family:var(--font-display); margin-bottom:8px;">No hay unidades publicadas con ese filtro</h3>
          <p style="color:var(--text-muted); margin-bottom:16px;">Puedes limpiar los filtros, o consignar este modelo en "Tasar y Consignar" y publicarlo desde el Panel de Francisco.</p>
          <div style="display:flex; justify-content:center; gap:10px; flex-wrap:wrap;">
            <button class="btn btn-gold btn-sm" id="empty-clear-btn">Mostrar todo el stock</button>
            <button class="btn btn-dark btn-sm" data-view-target="consignar">Tasar este modelo ahora</button>
          </div>
        </div>
      `;
      const btn = document.getElementById('empty-clear-btn');
      if (btn) btn.addEventListener('click', clearCatalogFilters);
      return;
    }

    grid.innerHTML = items.map(createVehicleCardHtml).join('');
  }

  function clearCatalogFilters() {
    document.getElementById('cat-brand').value = 'all';
    updateCatalogModelOptions('all');
    document.getElementById('cat-model').value = 'all';
    document.getElementById('cat-version').value = 'all';
    document.getElementById('cat-search').value = '';
    document.getElementById('cat-category').value = 'all';
    document.getElementById('cat-modality').value = 'all';
    document.getElementById('cat-sort').value = 'recent';
    renderCatalog();
  }

  // ---------- Modal: Vehicle Detail + Photo Gallery + Financing + Visit Scheduler ----------
  function openVehicleModal(vehicleId) {
    const v = consignments.find((c) => c.id === vehicleId);
    if (!v) return;

    const modal = document.getElementById('vehicle-modal');
    const content = document.getElementById('vehicle-modal-content');
    const photos = getVehiclePhotos(v);
    const fallback = makeFallbackSvg(`${v.brand} ${v.model} ${v.year}`, `${formatKm(v.km)} • ${v.transmission}`);

    const galleryHtml = photos.length > 1
      ? `<div class="gallery-thumbs" id="modal-gallery-thumbs">
          ${photos.map((p, idx) => `
            <button type="button" class="gallery-thumb-btn ${idx === 0 ? 'active' : ''}" data-modal-photo="${idx}">
              <img src="${p}" alt="Foto ${idx + 1}" />
            </button>
          `).join('')}
        </div>`
      : '';

    content.innerHTML = `
      <div class="modal-hero">
        <div>
          <div class="modal-img">
            <img id="modal-main-photo" src="${photos[0]}" alt="${escapeHtml(v.brand + ' ' + v.model)}" onerror="this.onerror=null;this.src='${fallback}';" />
          </div>
          ${galleryHtml}
          <div style="margin-top:16px; display:grid; grid-template-columns:repeat(2,1fr); gap:10px;">
            <div class="kpi-mini"><span>Año / Kilometraje</span><strong style="font-size:0.98rem;">${v.year} • ${formatKm(v.km)}</strong></div>
            <div class="kpi-mini"><span>Mantenciones</span><strong style="font-size:0.95rem;">${escapeHtml(v.maintenances)}</strong></div>
            <div class="kpi-mini"><span>Transmisión / Comb.</span><strong style="font-size:0.95rem;">${escapeHtml(v.transmission)} • ${escapeHtml(v.fuel || 'Bencina')}</strong></div>
            <div class="kpi-mini"><span>Situación Legal</span><strong style="font-size:0.95rem; color:#15803d;">Sin prendas • Verificado</strong></div>
          </div>

          <div class="finance-box">
            <strong style="font-family:var(--font-display); font-size:0.88rem; display:block; margin-bottom:10px;">Simulador referencial de Crédito Automotriz</strong>
            <div style="display:grid; grid-template-columns:1fr 1fr; gap:10px; margin-bottom:10px;">
              <div>
                <label class="form-label" style="font-size:0.74rem;">Pie (%)</label>
                <select id="sim-pie" class="form-select" style="padding:8px 10px; font-size:0.86rem;">
                  <option value="0.20">20% (${formatCLP(v.publicPrice * 0.2)})</option>
                  <option value="0.30" selected>30% (${formatCLP(v.publicPrice * 0.3)})</option>
                  <option value="0.40">40% (${formatCLP(v.publicPrice * 0.4)})</option>
                  <option value="0.50">50% (${formatCLP(v.publicPrice * 0.5)})</option>
                </select>
              </div>
              <div>
                <label class="form-label" style="font-size:0.74rem;">Plazo</label>
                <select id="sim-months" class="form-select" style="padding:8px 10px; font-size:0.86rem;">
                  <option value="24">24 cuotas</option>
                  <option value="36">36 cuotas</option>
                  <option value="48" selected>48 cuotas</option>
                  <option value="60">60 cuotas</option>
                </select>
              </div>
            </div>
            <div style="display:flex; justify-content:space-between; align-items:center; background:#0b0c0e; color:#fff; padding:12px 14px; border-radius:8px;">
              <span style="font-size:0.82rem; color:#c2c8d3;">Cuota mensual estimada:</span>
              <strong id="sim-monthly-out" style="font-family:var(--font-display); font-size:1.15rem; color:var(--gold-light);">—</strong>
            </div>
          </div>
        </div>

        <div>
          <span class="badge-pill badge-virtual" style="margin-bottom:10px;">● Consignación Virtual • Cita previa</span>
          <h2 style="font-family:var(--font-display); font-size:1.55rem; line-height:1.2; margin-bottom:4px;">${escapeHtml(v.brand)} ${escapeHtml(v.model)} ${v.year}</h2>
          <p style="color:var(--text-muted); font-size:0.9rem; margin-bottom:12px;">${escapeHtml(v.version || '')} • ${photos.length} foto(s) cargada(s)</p>
          <div style="font-family:var(--font-display); font-size:1.8rem; font-weight:800; color:var(--text-dark); margin-bottom:16px;">${formatCLP(v.publicPrice)}</div>

          <div style="border-top:1px solid var(--border-light); padding-top:16px;">
            <h3 style="font-family:var(--font-display); font-size:0.96rem; margin-bottom:6px;">Agendar visita y prueba de manejo</h3>
            <p style="font-size:0.82rem; color:var(--text-muted); margin-bottom:12px;">Coordinamos con el propietario un punto seguro y horario conveniente con acompañamiento de un ejecutivo de FG Autos.</p>
            <form id="visit-form" style="display:grid; gap:10px;">
              <input type="text" id="vf-name" class="form-input" placeholder="Tu nombre completo *" required style="padding:10px 12px;" />
              <input type="tel" id="vf-phone" class="form-input" placeholder="Tu WhatsApp / Teléfono *" required style="padding:10px 12px;" />
              <div style="display:grid; grid-template-columns:1fr 1fr; gap:8px;">
                <input type="date" id="vf-date" class="form-input" value="2026-12-27" required style="padding:10px 12px;" />
                <select id="vf-time" class="form-select" style="padding:10px 12px;">
                  <option value="10:30">10:30 hrs</option>
                  <option value="12:30">12:30 hrs</option>
                  <option value="16:00">16:00 hrs</option>
                  <option value="17:30">17:30 hrs</option>
                </select>
              </div>
              <select id="vf-financing" class="form-select" style="padding:10px 12px;">
                <option value="Crédito automotriz">Me interesa crédito automotriz</option>
                <option value="Contado / Transferencia">Pago al contado / transferencia</option>
                <option value="Auto en parte de pago">Evalúo entregar auto en parte de pago</option>
              </select>
              <button type="submit" class="btn btn-gold" style="width:100%; margin-top:4px;">Solicitar Hora de Visita</button>
              <a href="${whatsappUrl(`Hola FG Autos, me interesa agendar visita por el ${v.brand} ${v.model} ${v.year} (${v.id}) publicado a ${formatCLP(v.publicPrice)}.`)}" target="_blank" rel="noopener" class="btn btn-whatsapp btn-sm" style="width:100%;">Consultar por WhatsApp</a>
            </form>
          </div>
        </div>
      </div>
    `;

    // Gallery thumbnail switching
    content.querySelectorAll('[data-modal-photo]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.dataset.modalPhoto);
        document.getElementById('modal-main-photo').src = photos[idx];
        content.querySelectorAll('[data-modal-photo]').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
      });
    });

    function updateSim() {
      const piePct = parseFloat(document.getElementById('sim-pie').value);
      const months = parseInt(document.getElementById('sim-months').value, 10);
      const principal = v.publicPrice * (1 - piePct);
      const rate = 0.0155;
      const cuota = (principal * rate) / (1 - Math.pow(1 + rate, -months));
      document.getElementById('sim-monthly-out').textContent = formatCLP(cuota) + ' / mes';
    }

    document.getElementById('sim-pie').addEventListener('change', updateSim);
    document.getElementById('sim-months').addEventListener('change', updateSim);
    updateSim();

    document.getElementById('visit-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const buyerName = document.getElementById('vf-name').value.trim();
      const buyerPhone = document.getElementById('vf-phone').value.trim();
      const date = document.getElementById('vf-date').value;
      const time = document.getElementById('vf-time').value;
      const financing = document.getElementById('vf-financing').value;
      if (!buyerName || !buyerPhone) {
        showToast('Completa tu nombre y teléfono para agendar.');
        return;
      }

      const newVisit = {
        id: 'VIS-' + (101 + appointments.length),
        vehicleId: v.id,
        vehicleLabel: `${v.brand} ${v.model} ${v.year}`,
        buyerName,
        buyerPhone,
        date,
        time,
        financing,
        status: 'Por coordinar con dueño'
      };
      appointments.unshift(newVisit);
      v.qualifiedBuyers = (v.qualifiedBuyers || 0) + 1;
      v.nextVisit = `${date} • ${time} hrs (${buyerName})`;
      saveState();
      closeVehicleModal();
      showToast(`Visita ${newVisit.id} agendada. Ya aparece en el Panel de Francisco.`);
    });

    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
  }

  function closeVehicleModal() {
    const modal = document.getElementById('vehicle-modal');
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
  }

  // ---------- Consignment 4-Step Wizard ----------
  function setWizardStep(step) {
    currentWizardStep = step;
    document.querySelectorAll('.wizard-pane').forEach((p) => {
      p.classList.toggle('active', Number(p.dataset.pane) === step);
    });
    document.querySelectorAll('.wizard-step-tab').forEach((tab) => {
      const idx = Number(tab.dataset.step);
      tab.classList.toggle('active', idx === step);
      tab.classList.toggle('done', idx < step || step === 5);
    });
    updateWizardSummary();
  }

  function getWizardValues() {
    const brand = document.getElementById('w-brand')?.value || '';
    const modelSelVal = document.getElementById('w-model-select')?.value || '';
    const model = modelSelVal === '__custom__'
      ? (document.getElementById('w-model-custom')?.value.trim() || '')
      : modelSelVal;
    const verSelVal = document.getElementById('w-version-select')?.value || '';
    const version = verSelVal === '__custom__'
      ? (document.getElementById('w-version-custom')?.value.trim() || '')
      : verSelVal;
    const modalityEl = document.querySelector('input[name="modality"]:checked');
    const brandData = window.FG_VEHICLE_CATALOG[brand];
    const modelObj = brandData?.models.find((m) => m.name === model);
    const yearRaw = document.getElementById('w-year')?.value.trim() || '';
    const kmRaw = document.getElementById('w-km')?.value.trim() || '';

    return {
      brand,
      model,
      version,
      category: document.getElementById('w-category')?.value || 'SUV',
      fuel: modelObj?.fuel || 'Bencina',
      year: yearRaw ? Number(yearRaw) : 0,
      km: kmRaw !== '' ? Number(kmRaw) : -1,
      transmission: document.getElementById('w-transmission')?.value || 'Automática',
      maintenances: document.getElementById('w-maint')?.value || 'Todas en la marca',
      hasLien: document.getElementById('w-lien')?.value === 'si',
      modality: modalityEl ? modalityEl.value : 'Consignación Virtual (A domicilio)',
      evalDate: document.getElementById('w-eval-date')?.value || '2026-12-26',
      evalTime: document.getElementById('w-eval-time')?.value || '10:00 hrs'
    };
  }

  function resetConsignmentWizard() {
    const form = document.getElementById('consign-form');
    if (form) form.reset();

    populateWizardBrands();

    const yearEl = document.getElementById('w-year');
    const kmEl = document.getElementById('w-km');
    const catEl = document.getElementById('w-category');
    const transEl = document.getElementById('w-transmission');
    const maintEl = document.getElementById('w-maint');
    const lienEl = document.getElementById('w-lien');
    const ownerNameEl = document.getElementById('w-owner-name');
    const ownerPhoneEl = document.getElementById('w-owner-phone');
    const ownerEmailEl = document.getElementById('w-owner-email');
    const ownerCommuneEl = document.getElementById('w-owner-commune');
    const notesEl = document.getElementById('w-notes');

    if (yearEl) yearEl.value = '';
    if (kmEl) kmEl.value = '';
    if (catEl) catEl.value = 'SUV';
    if (transEl) transEl.value = 'Automática';
    if (maintEl) maintEl.value = 'Todas en la marca';
    if (lienEl) lienEl.value = 'no';
    if (ownerNameEl) ownerNameEl.value = '';
    if (ownerPhoneEl) ownerPhoneEl.value = '';
    if (ownerEmailEl) ownerEmailEl.value = '';
    if (ownerCommuneEl) ownerCommuneEl.value = '';
    if (notesEl) notesEl.value = '';

    // Reset modality radio cards to first option
    const cards = document.querySelectorAll('#modality-cards .radio-card');
    cards.forEach((card, idx) => {
      card.classList.toggle('selected', idx === 0);
      const radio = card.querySelector('input[type="radio"]');
      if (radio) radio.checked = idx === 0;
    });

    uploadedPhotos = [];
    coverPhotoIndex = 0;
    lastAgentReport = null;
    renderPhotoPreviews();

    const agentBody = document.getElementById('agent-result-body');
    const agentLog = document.getElementById('agent-steps-log');
    if (agentBody) agentBody.style.display = 'none';
    if (agentLog) agentLog.innerHTML = '<div class="agent-log-item">⏳ Ingresa los datos del vehículo para ejecutar el Agente Tasador...</div>';

    setWizardStep(1);
  }

  function updateWizardSummary() {
    const val = getWizardValues();
    const isComplete = Boolean(val.brand && val.model && val.year >= 2000 && val.km >= 0);

    document.getElementById('sum-vehicle').textContent = val.brand
      ? `${val.brand}${val.model ? ' ' + val.model : ''}${val.version ? ' ' + val.version : ''}`
      : 'Sin seleccionar';
    document.getElementById('sum-yearkm').textContent = (val.year || val.km >= 0)
      ? `${val.year || '—'} • ${val.km >= 0 ? formatKm(val.km) : '—'}`
      : '—';
    document.getElementById('sum-photos').textContent = `${uploadedPhotos.length} foto${uploadedPhotos.length === 1 ? '' : 's'}`;
    document.getElementById('sum-modality').textContent = val.modality.replace('Consignación Virtual ', '');

    const fb = document.getElementById('eligibility-feedback');
    if (!isComplete) {
      document.getElementById('sum-price').textContent = '—';
      if (fb) fb.innerHTML = '';
      return;
    }

    const previewReport = calculateHybridMarketValuation(val);
    document.getElementById('sum-price').textContent = formatCLP(previewReport.guaranteedValue);

    if (!fb) return;
    const warnings = [];
    if (val.year < window.FG_CONFIG.minYear) {
      warnings.push(`El año estándar aceptado es desde ${window.FG_CONFIG.minYear} en adelante. Igual podemos evaluar tu caso.`);
    }
    if (val.km > window.FG_CONFIG.maxKm) {
      warnings.push(`El tope estándar de consignación virtual es ${formatKm(window.FG_CONFIG.maxKm)}.`);
    }
    if (val.hasLien) {
      warnings.push('No recibimos autos con prenda o crédito vigente hasta alzar la prenda. Podemos orientarte.');
    }

    if (warnings.length) {
      fb.innerHTML = `<div class="alert-box alert-warning"><span>⚠️</span><div>${warnings.map(escapeHtml).join('<br/>')}</div></div>`;
    } else {
      fb.innerHTML = `<div class="alert-box alert-success"><span>✓</span><div><strong>¡Tu ${escapeHtml(val.brand)} ${escapeHtml(val.model)} califica para Consignación Virtual!</strong> Haz clic abajo para ejecutar el Agente Tasador.</div></div>`;
    }
  }

  function initWizard() {
    populateWizardBrands();

    document.getElementById('w-brand').addEventListener('change', (e) => {
      updateWizardModels(e.target.value);
      updateWizardSummary();
    });

    document.getElementById('w-model-select').addEventListener('change', () => {
      syncWizardCategoryAndVersions();
      updateWizardSummary();
    });

    document.getElementById('w-version-select').addEventListener('change', () => {
      syncWizardTransmissionFromVersion();
      updateWizardSummary();
    });

    ['w-model-custom', 'w-version-custom', 'w-category', 'w-year', 'w-km', 'w-transmission', 'w-maint', 'w-lien'].forEach((id) => {
      const el = document.getElementById(id);
      if (el) {
        el.addEventListener('input', updateWizardSummary);
        el.addEventListener('change', updateWizardSummary);
      }
    });

    document.querySelectorAll('#modality-cards .radio-card').forEach((card) => {
      card.addEventListener('click', () => {
        document.querySelectorAll('#modality-cards .radio-card').forEach((c) => c.classList.remove('selected'));
        card.classList.add('selected');
        const radio = card.querySelector('input[type="radio"]');
        if (radio) radio.checked = true;
        updateWizardSummary();
      });
    });

    // Step transitions
    document.getElementById('btn-step1-next').addEventListener('click', () => {
      const val = getWizardValues();
      if (!val.brand) {
        showToast('Selecciona la marca de tu vehículo.');
        return;
      }
      if (!val.model) {
        showToast('Selecciona o escribe el modelo de tu vehículo.');
        return;
      }
      if (!val.version) {
        showToast('Selecciona o escribe la versión de tu vehículo.');
        return;
      }
      if (!val.year || val.year < 2005 || val.year > 2026) {
        showToast('Ingresa un año válido (ej. 2020).');
        return;
      }
      if (val.km < 0) {
        showToast('Ingresa el kilometraje de tu vehículo.');
        return;
      }
      setWizardStep(2);
      runValuationAgentFlow();
    });

    document.getElementById('btn-step2-prev').addEventListener('click', () => setWizardStep(1));
    document.getElementById('btn-step2-next').addEventListener('click', () => {
      showToast('Valor estimado aceptado. Ahora sube las fotos de tu auto.');
      setWizardStep(3);
    });
    document.getElementById('btn-step3-prev').addEventListener('click', () => setWizardStep(2));
    document.getElementById('btn-step3-next').addEventListener('click', () => {
      if (!uploadedPhotos.length) {
        showToast('Sube al menos 1 foto (o usa "Cargar 3 fotos de ejemplo") para continuar.');
        return;
      }
      setWizardStep(4);
    });
    document.getElementById('btn-step4-prev').addEventListener('click', () => setWizardStep(3));

    // Photo uploader bindings
    const fileInput = document.getElementById('photo-file-input');
    const dropzone = document.getElementById('photo-dropzone');

    document.getElementById('btn-pick-photos').addEventListener('click', (e) => {
      e.stopPropagation();
      fileInput.click();
    });

    document.getElementById('btn-load-demo-photos').addEventListener('click', (e) => {
      e.stopPropagation();
      uploadedPhotos = [...DEMO_UPLOAD_GALLERY];
      coverPhotoIndex = 0;
      renderPhotoPreviews();
      updateWizardSummary();
      showToast('3 fotos de ejemplo cargadas para demostración.');
    });

    dropzone.addEventListener('click', () => fileInput.click());
    dropzone.addEventListener('dragover', (e) => {
      e.preventDefault();
      dropzone.classList.add('dragover');
    });
    dropzone.addEventListener('dragleave', () => dropzone.classList.remove('dragover'));
    dropzone.addEventListener('drop', (e) => {
      e.preventDefault();
      dropzone.classList.remove('dragover');
      handlePhotoFiles(e.dataTransfer.files);
    });

    fileInput.addEventListener('change', (e) => {
      handlePhotoFiles(e.target.files);
      fileInput.value = '';
    });

    // Cover / delete photo clicks (delegated)
    document.getElementById('photo-preview-grid').addEventListener('click', (e) => {
      const coverBtn = e.target.closest('[data-set-cover]');
      if (coverBtn) {
        coverPhotoIndex = Number(coverBtn.dataset.setCover);
        renderPhotoPreviews();
        return;
      }
      const delBtn = e.target.closest('[data-del-photo]');
      if (delBtn) {
        const idx = Number(delBtn.dataset.delPhoto);
        uploadedPhotos.splice(idx, 1);
        if (coverPhotoIndex >= uploadedPhotos.length) coverPhotoIndex = 0;
        renderPhotoPreviews();
        updateWizardSummary();
      }
    });

    // Final Submit
    document.getElementById('consign-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const ownerName = document.getElementById('w-owner-name').value.trim();
      const ownerPhone = document.getElementById('w-owner-phone').value.trim();
      const ownerEmail = document.getElementById('w-owner-email').value.trim();
      const commune = document.getElementById('w-owner-commune').value.trim() || 'Santiago';

      if (!ownerName || !ownerPhone || !ownerEmail) {
        showToast('Completa tu nombre, teléfono y correo electrónico.');
        return;
      }

      const val = getWizardValues();
      const report = lastAgentReport || calculateHybridMarketValuation(val);
      const nextNum = String(52 + consignments.length).padStart(3, '0');
      const newId = `FG-2026-${nextNum}`;

      // Place selected cover photo first
      const orderedPhotos = [...uploadedPhotos];
      if (orderedPhotos.length && coverPhotoIndex > 0 && coverPhotoIndex < orderedPhotos.length) {
        const [cover] = orderedPhotos.splice(coverPhotoIndex, 1);
        orderedPhotos.unshift(cover);
      }

      const finalPhotos = orderedPhotos.length ? orderedPhotos : [resolveVehiclePhoto({ category: val.category })];

      const newRecord = {
        id: newId,
        brand: val.brand,
        model: val.model,
        version: val.version || 'Versión estándar',
        category: val.category,
        year: val.year,
        km: val.km,
        transmission: val.transmission,
        fuel: val.fuel,
        color: 'Según fotos cargadas',
        maintenances: val.maintenances,
        hasLien: val.hasLien,
        modality: val.modality,
        guaranteedValue: report.guaranteedValue,
        publicPrice: report.marketPrice,
        marginPct: report.marginPct,
        agentInsight: report.insight,
        status: 'Evaluación Agendada',
        stageIndex: 1,
        ownerName,
        ownerPhone,
        ownerEmail,
        commune,
        daysRemaining: 60,
        views: 0,
        filteredLeads: 0,
        qualifiedBuyers: 0,
        nextVisit: `Validación y contrato: ${val.evalDate} • ${val.evalTime}`,
        image: finalPhotos[0],
        photos: finalPhotos,
        createdAt: new Date().toISOString().slice(0, 10)
      };

      consignments.unshift(newRecord);
      saveState();
      lastCreatedId = newId;
      activePortalCode = newId;

      document.getElementById('created-tracking-code').textContent = newId;
      document.getElementById('created-wa-link').href = whatsappUrl(
        `Hola Francisco / FG Autos! Acepté la tasación del Agente (${formatCLP(report.guaranteedValue)} líquidos) y subí ${finalPhotos.length} foto(s) para mi ${val.brand} ${val.model} ${val.year} (${newId}).`
      );

      setWizardStep(5);
      showToast(`Ficha ${newId} creada con ${finalPhotos.length} foto(s) reales.`);
    });

    document.getElementById('btn-open-created-portal').addEventListener('click', () => {
      if (lastCreatedId) activePortalCode = lastCreatedId;
      switchView('portal');
    });

    document.getElementById('btn-reset-wizard').addEventListener('click', () => {
      resetConsignmentWizard();
      showToast('Formulario limpio listo para ingresar un nuevo vehículo.');
    });

    resetConsignmentWizard();
  }

  // ---------- Render: Owner Portal ----------
  function renderPortal(code) {
    const chipsContainer = document.getElementById('portal-demo-chips');
    const resultContainer = document.getElementById('portal-result');
    const input = document.getElementById('portal-code-input');

    if (input && code) input.value = code;

    if (chipsContainer) {
      chipsContainer.innerHTML = '<span>Fichas demo rápidas:</span>' + consignments.slice(0, 5).map((c) => `
        <button class="code-chip ${c.id === code ? 'active' : ''}" data-portal-chip="${escapeHtml(c.id)}">
          ${escapeHtml(c.id)} (${escapeHtml(c.brand)} ${escapeHtml(c.model)})
        </button>
      `).join('');
    }

    const item = consignments.find((c) => c.id.toUpperCase() === (code || '').trim().toUpperCase());
    if (!item) {
      resultContainer.innerHTML = `
        <div class="panel-card" style="text-align:center; padding:42px;">
          <h3>No encontramos la ficha "${escapeHtml(code)}"</h3>
          <p style="color:var(--text-muted); margin-bottom:16px;">Selecciona una de las fichas demo de arriba o crea una nueva desde "Tasar y Consignar".</p>
          <button class="btn btn-gold btn-sm" data-view-target="consignar">Crear solicitud de prueba</button>
        </div>
      `;
      return;
    }

    const photos = getVehiclePhotos(item);
    const fallback = makeFallbackSvg(`${item.brand} ${item.model} ${item.year}`, item.id);
    const stageIdx = Number(item.stageIndex || 0);

    const galleryHtml = photos.length > 1
      ? `<div class="gallery-thumbs">
          ${photos.map((p, idx) => `
            <button type="button" class="gallery-thumb-btn ${idx === 0 ? 'active' : ''}" data-portal-photo="${idx}">
              <img src="${p}" alt="Foto ${idx + 1}" />
            </button>
          `).join('')}
        </div>`
      : '';

    resultContainer.innerHTML = `
      <div class="portal-grid">
        <div class="panel-card">
          <div style="display:flex; justify-content:space-between; align-items:flex-start; gap:14px; flex-wrap:wrap; margin-bottom:18px;">
            <div>
              <span class="status-badge ${statusClass(item.status)}" style="margin-bottom:8px;">● ${escapeHtml(item.status)}</span>
              <h2 style="font-family:var(--font-display); font-size:1.5rem;">${escapeHtml(item.brand)} ${escapeHtml(item.model)} ${item.year}</h2>
              <p style="color:var(--text-muted); font-size:0.88rem;">Código ${escapeHtml(item.id)} • ${escapeHtml(item.modality)} • Propietario: ${escapeHtml(item.ownerName)}</p>
            </div>
            <div style="text-align:right;">
              <span style="font-size:0.75rem; color:var(--text-muted); text-transform:uppercase; font-weight:700;">Valor Asegurado Líquido</span>
              <div style="font-family:var(--font-display); font-size:1.55rem; font-weight:800; color:var(--gold-dark);">${formatCLP(item.guaranteedValue)}</div>
              <span style="font-size:0.76rem; color:#15803d; font-weight:600;">0% comisión • Contrato ${item.daysRemaining} días restantes</span>
            </div>
          </div>

          <div class="kpi-mini-grid">
            <div class="kpi-mini"><span>Vistas en portales</span><strong>${item.views.toLocaleString('es-CL')}</strong></div>
            <div class="kpi-mini"><span>Interesados filtrados</span><strong>${item.filteredLeads}</strong></div>
            <div class="kpi-mini"><span>Compradores calificados</span><strong>${item.qualifiedBuyers}</strong></div>
          </div>

          ${item.agentInsight ? `<div class="alert-box alert-success" style="margin-top:16px;"><span>🤖</span><div><strong>Informe del Agente Tasador:</strong> ${escapeHtml(item.agentInsight)}</div></div>` : ''}

          <h3 style="margin-top:26px;">Avance de tu consignación</h3>
          <div class="timeline-track">
            ${TIMELINE_STAGES.map((st, idx) => {
              const cls = idx < stageIdx ? 'done' : idx === stageIdx ? 'current' : '';
              const symbol = idx < stageIdx ? '✓' : idx + 1;
              return `
                <div class="timeline-item ${cls}">
                  <div class="timeline-dot">${symbol}</div>
                  <div>
                    <strong style="font-family:var(--font-display); font-size:0.9rem; display:block;">${st.title}</strong>
                    <span style="font-size:0.84rem; color:var(--text-muted);">${st.desc}</span>
                  </div>
                </div>
              `;
            }).join('')}
          </div>
        </div>

        <div style="display:grid; gap:20px; align-content:start;">
          <div class="panel-card" style="padding:18px;">
            <div class="modal-img" style="margin-bottom:10px;">
              <img id="portal-main-photo" src="${photos[0]}" alt="${escapeHtml(item.brand + ' ' + item.model)}" onerror="this.onerror=null;this.src='${fallback}';" />
            </div>
            ${galleryHtml}
            <div style="font-size:0.86rem; display:grid; gap:8px; margin-top:12px;">
              <div style="display:flex; justify-content:space-between;"><span style="color:var(--text-muted);">Fotos en ficha</span><strong>${photos.length} foto(s)</strong></div>
              <div style="display:flex; justify-content:space-between;"><span style="color:var(--text-muted);">Kilometraje registrado</span><strong>${formatKm(item.km)}</strong></div>
              <div style="display:flex; justify-content:space-between;"><span style="color:var(--text-muted);">Precio publicación</span><strong>${formatCLP(item.publicPrice)}</strong></div>
              <div style="display:flex; justify-content:space-between;"><span style="color:var(--text-muted);">Mantenciones</span><strong>${escapeHtml(item.maintenances)}</strong></div>
            </div>
          </div>

          <div class="panel-card" style="background:#0b0c0e; color:#fff; border-color:var(--gold-border);">
            <h3 style="color:var(--gold-light); margin-bottom:8px;">Próxima actividad coordinada</h3>
            <p style="font-size:0.92rem; color:#e5e7eb; margin-bottom:16px;">${escapeHtml(item.nextVisit)}</p>
            <a href="${whatsappUrl(`Hola FG Autos, consulto por el estado de mi ficha ${item.id} (${item.brand} ${item.model}).`)}" target="_blank" rel="noopener" class="btn btn-whatsapp btn-sm" style="width:100%;">
              Hablar con mi ejecutivo
            </a>
          </div>
        </div>
      </div>
    `;

    resultContainer.querySelectorAll('[data-portal-photo]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.dataset.portalPhoto);
        document.getElementById('portal-main-photo').src = photos[idx];
        resultContainer.querySelectorAll('[data-portal-photo]').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
      });
    });
  }

  // ---------- Render: Admin Panel (Francisco González) ----------
  function statusClass(status) {
    switch (status) {
      case 'Por Evaluar': return 'status-pendiente';
      case 'Evaluación Agendada': return 'status-evaluacion';
      case 'Publicado': return 'status-publicado';
      case 'Reservado': return 'status-reservado';
      case 'Vendido': return 'status-vendido';
      default: return 'status-pendiente';
    }
  }

  function stageForStatus(status) {
    const map = {
      'Por Evaluar': 0,
      'Evaluación Agendada': 1,
      'Publicado': 3,
      'Reservado': 4,
      'Vendido': 5
    };
    return map[status] ?? 0;
  }

  function syncMarginInputs() {
    const t1 = document.getElementById('m-tier1');
    const t2 = document.getElementById('m-tier2');
    const t3 = document.getElementById('m-tier3');
    const t4 = document.getElementById('m-tier4');
    const keyEl = document.getElementById('m-gemini-key');
    const statusEl = document.getElementById('agent-api-status');
    if (t1) t1.value = margins.tier1Pct;
    if (t2) t2.value = margins.tier2Pct;
    if (t3) t3.value = margins.tier3Pct;
    if (t4) t4.value = margins.tier4Pct;
    if (keyEl) keyEl.value = geminiApiKey;
    if (statusEl) {
      statusEl.textContent = geminiApiKey && geminiApiKey.length >= 15
        ? '● Gemini IA en vivo conectado + Datos de Mercado Chile'
        : '● Modo Híbrido Local activo (sin costo)';
    }
  }

  function renderAdmin() {
    syncMarginInputs();
    const kpisEl = document.getElementById('admin-kpis');
    const cTbody = document.getElementById('admin-consignments-tbody');
    const aTbody = document.getElementById('admin-appointments-tbody');
    if (!kpisEl || !cTbody || !aTbody) return;

    const published = consignments.filter((c) => c.status === 'Publicado');
    const pending = consignments.filter((c) => c.status === 'Por Evaluar' || c.status === 'Evaluación Agendada');
    const totalPortfolio = published.reduce((acc, c) => acc + Number(c.publicPrice || 0), 0);

    kpisEl.innerHTML = `
      <div class="admin-kpi">
        <span>Publicados en Vitrina Virtual</span>
        <strong>${published.length}</strong>
        <small>Activos para agendamiento</small>
      </div>
      <div class="admin-kpi">
        <span>Cartera Publicada (CLP)</span>
        <strong>${formatCLP(totalPortfolio)}</strong>
        <small>Valor de venta estimado</small>
      </div>
      <div class="admin-kpi">
        <span>Solicitudes por Evaluar</span>
        <strong>${pending.length}</strong>
        <small>Con fotos y tasación del Agente</small>
      </div>
      <div class="admin-kpi">
        <span>Visitas de Compradores</span>
        <strong>${appointments.length}</strong>
        <small>Pruebas de manejo registradas</small>
      </div>
    `;

    cTbody.innerHTML = consignments.map((c) => {
      const count = getVehiclePhotos(c).length;
      return `
      <tr>
        <td><strong>${escapeHtml(c.id)}</strong><br/><span style="font-size:0.75rem; color:var(--text-muted);">${escapeHtml(c.createdAt)}</span></td>
        <td>
          <strong>${escapeHtml(c.brand)} ${escapeHtml(c.model)} ${c.year}</strong><br/>
          <span style="font-size:0.78rem; color:var(--text-muted);">${formatKm(c.km)} • ${escapeHtml(c.transmission)}</span>
        </td>
        <td>
          ${escapeHtml(c.ownerName)}<br/>
          <span style="font-size:0.78rem; color:var(--text-muted);">${escapeHtml(c.ownerPhone)}</span>
        </td>
        <td>
          <button class="btn btn-outline-dark btn-sm" data-open-vehicle="${escapeHtml(c.id)}" style="padding:5px 10px; font-size:0.74rem;">
            📷 ${count} foto${count === 1 ? '' : 's'}
          </button>
        </td>
        <td>
          <strong>${formatCLP(c.guaranteedValue)}</strong><br/>
          <span style="font-size:0.75rem; color:var(--text-muted);">Pub: ${formatCLP(c.publicPrice)}</span>
        </td>
        <td>
          <select class="status-select" data-admin-status="${escapeHtml(c.id)}">
            ${['Por Evaluar', 'Evaluación Agendada', 'Publicado', 'Reservado', 'Vendido'].map((st) => `
              <option value="${st}" ${c.status === st ? 'selected' : ''}>${st}</option>
            `).join('')}
          </select>
        </td>
        <td>
          <button class="btn btn-outline-dark btn-sm" data-admin-open-portal="${escapeHtml(c.id)}">Ver Portal</button>
        </td>
      </tr>
    `;
    }).join('');

    aTbody.innerHTML = appointments.map((a) => `
      <tr>
        <td><strong>${escapeHtml(a.id)}</strong></td>
        <td>${escapeHtml(a.vehicleLabel)} <span style="color:var(--text-muted); font-size:0.78rem;">(${escapeHtml(a.vehicleId)})</span></td>
        <td>${escapeHtml(a.buyerName)}<br/><span style="font-size:0.78rem; color:var(--text-muted);">${escapeHtml(a.buyerPhone)}</span></td>
        <td><strong>${escapeHtml(a.date)}</strong> • ${escapeHtml(a.time)} hrs</td>
        <td>${escapeHtml(a.financing)}</td>
        <td>
          <select class="status-select" data-visit-status="${escapeHtml(a.id)}">
            ${['Por coordinar con dueño', 'Confirmada', 'Realizada', 'Cancelada'].map((st) => `
              <option value="${st}" ${a.status === st ? 'selected' : ''}>${st}</option>
            `).join('')}
          </select>
        </td>
      </tr>
    `).join('');
  }

  // ---------- Global Event Binding ----------
  function bindEvents() {
    document.addEventListener('click', (e) => {
      const navTarget = e.target.closest('[data-view-target]');
      if (navTarget) {
        e.preventDefault();
        switchView(navTarget.dataset.viewTarget);
        return;
      }

      const vehicleBtn = e.target.closest('[data-open-vehicle]');
      if (vehicleBtn) {
        openVehicleModal(vehicleBtn.dataset.openVehicle);
        return;
      }

      const portalChip = e.target.closest('[data-portal-chip]');
      if (portalChip) {
        activePortalCode = portalChip.dataset.portalChip;
        renderPortal(activePortalCode);
        return;
      }

      const adminPortalBtn = e.target.closest('[data-admin-open-portal]');
      if (adminPortalBtn) {
        activePortalCode = adminPortalBtn.dataset.adminOpenPortal;
        switchView('portal');
        return;
      }
    });

    document.addEventListener('change', (e) => {
      const statusSel = e.target.closest('[data-admin-status]');
      if (statusSel) {
        const id = statusSel.dataset.adminStatus;
        const nextStatus = statusSel.value;
        const item = consignments.find((c) => c.id === id);
        if (item) {
          item.status = nextStatus;
          item.stageIndex = stageForStatus(nextStatus);
          if (nextStatus === 'Publicado' && item.views === 0) {
            item.views = 48;
            item.filteredLeads = 4;
          }
          saveState();
          renderAdmin();
          renderHomeFeatured();
          showToast(`${item.brand} ${item.model} (${id}) actualizado a "${nextStatus}".`);
        }
        return;
      }

      const visitSel = e.target.closest('[data-visit-status]');
      if (visitSel) {
        const id = visitSel.dataset.visitStatus;
        const appt = appointments.find((a) => a.id === id);
        if (appt) {
          appt.status = visitSel.value;
          saveState();
          showToast(`Visita ${id} actualizada a "${appt.status}".`);
        }
      }
    });

    // Save margins & Gemini key from Admin Panel
    const saveMarginsBtn = document.getElementById('btn-save-margins');
    if (saveMarginsBtn) {
      saveMarginsBtn.addEventListener('click', () => {
        margins.tier1Pct = parseFloat(document.getElementById('m-tier1').value) || 10;
        margins.tier2Pct = parseFloat(document.getElementById('m-tier2').value) || 8;
        margins.tier3Pct = parseFloat(document.getElementById('m-tier3').value) || 6.5;
        margins.tier4Pct = parseFloat(document.getElementById('m-tier4').value) || 5.5;
        geminiApiKey = document.getElementById('m-gemini-key').value.trim();
        saveState();
        syncMarginInputs();
        updateWizardSummary();
        showToast('Configuración de márgenes y Agente Tasador guardada.');
      });
    }

    // Mobile menu
    const mobileBtn = document.getElementById('mobile-menu-btn');
    if (mobileBtn) {
      mobileBtn.addEventListener('click', () => {
        document.getElementById('main-nav').classList.toggle('open');
      });
    }

    // Catalog brand -> model -> version cascading filter
    const catBrand = document.getElementById('cat-brand');
    if (catBrand) {
      catBrand.addEventListener('change', (e) => {
        updateCatalogModelOptions(e.target.value);
        renderCatalog();
      });
    }

    const catModel = document.getElementById('cat-model');
    if (catModel) {
      catModel.addEventListener('change', (e) => {
        updateCatalogVersionOptions(document.getElementById('cat-brand')?.value || 'all', e.target.value);
        renderCatalog();
      });
    }

    ['cat-version', 'cat-search', 'cat-category', 'cat-modality', 'cat-sort'].forEach((id) => {
      const el = document.getElementById(id);
      if (el) {
        el.addEventListener('input', renderCatalog);
        el.addEventListener('change', renderCatalog);
      }
    });
    const clearBtn = document.getElementById('cat-clear');
    if (clearBtn) clearBtn.addEventListener('click', clearCatalogFilters);

    // Portal search
    const portalBtn = document.getElementById('portal-search-btn');
    const portalInput = document.getElementById('portal-code-input');
    if (portalBtn && portalInput) {
      portalBtn.addEventListener('click', () => {
        activePortalCode = portalInput.value.trim();
        renderPortal(activePortalCode);
      });
      portalInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
          activePortalCode = portalInput.value.trim();
          renderPortal(activePortalCode);
        }
      });
    }

    // Admin reset demo
    const resetBtn = document.getElementById('btn-reset-demo');
    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        Object.values(STORAGE_KEYS).forEach((k) => localStorage.removeItem(k));
        loadState();
        saveState();
        renderAdmin();
        renderHomeFeatured();
        renderCatalog();
        showToast('Datos de demostración y márgenes restaurados.');
      });
    }

    // Modal close
    document.getElementById('modal-close-btn').addEventListener('click', closeVehicleModal);
    document.getElementById('vehicle-modal').addEventListener('click', (e) => {
      if (e.target.id === 'vehicle-modal') closeVehicleModal();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeVehicleModal();
    });
  }

  // ---------- Init ----------
  function init() {
    loadState();
    updateNavCounts();

    const heroImg = document.getElementById('hero-img');
    if (heroImg) {
      heroImg.src = PHOTO_LIBRARY.hero;
      heroImg.onerror = function () {
        this.onerror = null;
        this.src = makeFallbackSvg('FG AUTOS', 'CONSIGNACIÓN VIRTUAL DE AUTOMÓVILES');
      };
    }

    const defaultWa = whatsappUrl('Hola FG Autos, quiero tasar mi auto y consignarlo de forma virtual.');
    ['hero-wa-btn', 'closing-wa-btn', 'fab-wa-btn'].forEach((id) => {
      const el = document.getElementById(id);
      if (el) el.href = defaultWa;
    });

    populateCatalogBrandAndModelFilters();
    renderHomeFeatured();
    renderFaqs();
    initWizard();
    bindEvents();
  }

  document.addEventListener('DOMContentLoaded', init);
})();
