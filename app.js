/* Orden geográfico por cercanía (Cerro Pan de Azúcar → Centro → Sector este) */
const SITES = {
  M01: {
    id: "M01",
    title: "Castillo San Antonio de la Eminencia",
    alt: "Fortaleza en estrella de cuatro puntas sobre el cerro Pan de Azúcar",
    img: "assets/img/m01-castillo.jpg",
    credit: "Pendiente de asignar archivo con licencia libre en assets/img/",
    mode: "accordion",
    coords: [10.4539, -64.1794],
    ficha: {
      tipologia: "Fortaleza defensiva militar (Cerro Pan de Azúcar)",
      hitos: "1659–1686 · Planta de estrella de 4 puntas · Control geopolítico del puerto",
      fuente: "Guion multimedia de Cumaná (Castillo San Antonio)"
    },
    summary: "Fortaleza defensiva levantada entre 1659 y 1686 sobre el cerro Pan de Azúcar, clave para el control geopolítico del puerto de Cumaná.",
    curiosities: [
      "Su planta de estrella de cuatro puntas ampliaba los campos de tiro cruzados y reducía los ángulos muertos frente a piratas y corsarios.",
      "El emplazamiento en altura permitía dominar visualmente la bahía y proteger el acceso marítimo."
    ],
    blocks: [
      {
        label: "Los Cañones y Piratas",
        text: "Emplazado en altura para dominar la bahía, el sistema de troneras y baterías permitía vigilar rutas marítimas y disuadir incursiones de piratas y corsarios."
      },
      {
        label: "La Forma de Estrella",
        text: "Su planta de estrella de cuatro puntas responde a la ingeniería militar defensiva: amplía los campos de tiro cruzados y reduce los ángulos muertos frente al asedio."
      }
    ],
    pin: { x: 20, y: 68, label: "1" }
  },
  M02: {
    id: "M02",
    title: "Catedral Metropolitana del Sagrado Corazón de Jesús",
    alt: "Fachada neoclásica de la Catedral Metropolitana de Cumaná",
    img: "assets/img/m02-catedral",
    credit: "Iglesia Catedral de Cumaná, Venezuela.jpg — Nixón (CC BY-SA 3.0, Wikimedia Commons)",
    mode: "accordion",
    coords: [10.4586, -64.1722],
    ficha: {
      tipologia: "Arquitectura religiosa neoclásica (Centro cívico)",
      hitos: "Origen colonial (siglo XVI) · Sismo de 1929 · Reconstrucción neoclásica",
      fuente: "Guion multimedia de Cumaná (Catedral Metropolitana)"
    },
    summary: "Epicentro religioso del casco central con origen colonial (siglo XVI), marcado por el sismo de 1929 y su reconstrucción neoclásica.",
    curiosities: [
      "El terremoto de 1929 actuó como punto de inflexión urbano y constructivo, obligando a replantear la estabilidad del templo.",
      "La fachada ordena la lectura visual de la plaza central y conecta la memoria sísmica con la vida cívica de Cumaná."
    ],
    blocks: [
      {
        label: "La Fachada",
        text: "Vinculada al desarrollo urbano de Cumaná desde el siglo XVI, su portada ordena la lectura visual de la plaza central y resume el vínculo histórico entre la ciudad y su templo principal."
      },
      {
        label: "El Terremoto",
        text: "El sismo de 1929 afectó severamente la estructura previa de la Catedral, convirtiéndose en el punto de inflexión que exigió replantear su estabilidad y reconstrucción."
      },
      {
        label: "La Reconstrucción",
        text: "La reedificación consolidó una expresión neoclásica sobria y simétrica, pensada para resistir mejor el entorno sísmico y conservar el valor simbólico del monumento para la identidad cumanesa."
      }
    ],
    pin: { x: 42, y: 50, label: "2" }
  },
  M03: {
    id: "M03",
    title: "Basílica de Santa Inés",
    alt: "Interior y detalles de la Basílica de Santa Inés en Cumaná",
    img: "assets/img/m03-altar.jpg",
    credit: "Pendiente de asignar archivo con licencia libre en assets/img/",
    mode: "carousel",
    coords: [10.4614, -64.1708],
    ficha: {
      tipologia: "Arquitectura barroco-colonial (Eje centro-norte)",
      hitos: "Campana histórica de 1780 · Arcos y naves · Altar mayor",
      fuente: "Guion multimedia de Cumaná (Basílica de Santa Inés)"
    },
    summary: "Uno de los templos más antiguos del entorno cumanés, reconocido por su arquitectura barroco-colonial, su campana de 1780 y su peso en la vida comunitaria.",
    curiosities: [
      "La campana original asociada a 1780 funciona como testimonio material de la memoria sonora y ceremonial del templo.",
      "El recorrido se organiza en tres láminas: La Campana (1780), Los Arcos y El Altar."
    ],
    slides: [
      {
        title: "La Campana (1780)",
        text: "La campana original asociada a 1780 funciona como testimonio material de la memoria sonora y ceremonial de la Basílica dentro del casco histórico."
      },
      {
        title: "Los Arcos",
        text: "Los arcos y vanos interiores articulan el tránsito entre naves y refuerzan la sobriedad del lenguaje barroco-colonial adaptado a la región."
      },
      {
        title: "El Altar",
        text: "El altar mayor concentra el sentido devocional del recinto y permite comprender cómo la organización eclesiástica estructuró la vida social de Cumaná."
      }
    ],
    pin: { x: 56, y: 36, label: "3" }
  },
  M04: {
    id: "M04",
    title: "Casa Natal de Antonio José de Sucre",
    alt: "Casona colonial asociada a Antonio José de Sucre en Cumaná",
    img: "assets/img/m04-sucre.jpg",
    credit: "Pendiente de asignar archivo con licencia libre en assets/img/",
    mode: "carousel",
    coords: [10.4578, -64.1695],
    ficha: {
      tipologia: "Patrimonio biográfico y cívico (Trama urbana central)",
      hitos: "1795 (Nacimiento) · 1824 (Ayacucho) · 1830 (Cierre de trayectoria)",
      fuente: "Guion multimedia de Cumaná (Casa Natal de Sucre)"
    },
    summary: "Casona de tradición colonial vinculada al nacimiento, formación y proyección continental del Gran Mariscal de Ayacucho.",
    curiosities: [
      "La cronología del módulo enlaza tres hitos: 1795 en Cumaná, 1824 en Ayacucho y 1830 como cierre de su trayectoria pública."
    ],
    slides: [
      {
        title: "1795 · Nacimiento en Cumaná",
        text: "Nacimiento de Antonio José de Sucre en Cumaná, en el seno de una familia vinculada a la historia local y a la arquitectura doméstica del período colonial tardío."
      },
      {
        title: "1824 · Batalla de Ayacucho",
        text: "Consolidación militar en la Batalla de Ayacucho, hito decisivo para sellar la independencia suramericana y proyectar su liderazgo estratégico."
      },
      {
        title: "1830 · Legado continental",
        text: "Cierre de su trayectoria pública y permanencia de su legado ético, político y militar como referente cívico de Cumaná y del continente."
      }
    ],
    pin: { x: 67, y: 58, label: "4" }
  },
  M05: {
    id: "M05",
    title: "Casa Museo Andrés Eloy Blanco",
    alt: "Casa Museo Andrés Eloy Blanco en el casco histórico de Cumaná",
    img: "assets/img/m05-andres-eloy.jpg",
    credit: "Pendiente de asignar archivo con licencia libre en assets/img/",
    mode: "accordion",
    coords: [10.4596, -64.1667],
    ficha: {
      tipologia: "Espacio cultural y casa patrimonial (Sector este)",
      hitos: "Casona natal (1896) · Píntame angelitos negros · A un año de tu luz",
      fuente: "Guion multimedia de Cumaná (Casa Museo Andrés Eloy Blanco)"
    },
    summary: "Espacio cultural ligado a la casona natal (1896) y al legado literario, jurídico y cívico del Poeta del Pueblo.",
    curiosities: [
      "El módulo integra lectura poética con declamación manual y subtítulos para conservar el sentido social e íntimo de su obra."
    ],
    works: [
      {
        title: "Píntame angelitos negros",
        context: "Poesía de sensibilidad social y humanismo; aborda la dignidad, la memoria familiar y la inclusión en el imaginario cotidiano.",
        lines: [
          "Subtítulo 1: El poema interpela una representación artística excluyente.",
          "Subtítulo 2: Reivindica el afecto y la igualdad sin distinciones."
        ]
      },
      {
        title: "A un año de tu luz",
        context: "Lirismo íntimo centrado en el duelo, la permanencia afectiva y la serenidad de la palabra poética.",
        lines: [
          "Subtítulo 1: La ausencia se transforma en presencia luminosa.",
          "Subtítulo 2: Cierre reflexivo que une memoria personal y hondura estética."
        ]
      }
    ],
    pin: { x: 82, y: 32, label: "5" }
  }
};

const EXAM = [
  { m: "M01", q: "1. ¿Qué forma geométrica tiene el Castillo San Antonio?", opts: ["Estrella de 4 puntas", "Cilindro simple", "Pirámide escalonada"], ans: 0, exp: "Su planta estrellada de 4 puntas es clave en su defensa." },
  { m: "M01", q: "2. ¿Contra qué amenazas se diseñó la fortaleza?", opts: ["Piratas y corsarios", "Torrentes glaciares", "Trenes blindados"], ans: 0, exp: "Protegía el puerto frente a piratas y corsarios." },
  { m: "M02", q: "3. ¿Qué suceso impulsó la reconstrucción de la Catedral?", opts: ["El sismo de 1929", "La firma de 1811", "Una crecida fluvial"], ans: 0, exp: "La Catedral fue reconstruida tras el terremoto de 1929." },
  { m: "M02", q: "4. ¿Qué estilo predomina en su reconstrucción actual?", opts: ["Neoclásico", "Gótico", "Brutalista"], ans: 0, exp: "Su etapa actual responde a criterios neoclásicos." },
  { m: "M03", q: "5. ¿Qué año se asocia a la campana histórica de Santa Inés?", opts: ["1780", "1500", "1990"], ans: 0, exp: "La campana original data de 1780." },
  { m: "M03", q: "6. ¿Qué ámbito destaca principalmente en la Basílica de Santa Inés?", opts: ["Histórico y religioso", "Portuario industrial", "Astronómico"], ans: 0, exp: "La Basílica de Santa Inés representa el patrimonio religioso colonial." },
  { m: "M04", q: "7. ¿En qué año nació Antonio José de Sucre?", opts: ["1795", "1810", "1840"], ans: 0, exp: "Sucre nació en Cumaná en 1795." },
  { m: "M04", q: "8. ¿Cuál es el orden cronológico correcto de los hitos de Sucre?", opts: ["1795 → 1824 → 1830", "1824 → 1795 → 1830", "1830 → 1824 → 1795"], ans: 0, exp: "Primero nace en 1795, luego Ayacucho en 1824 y cierra en 1830." },
  { m: "M05", q: "9. ¿En qué año se ubica la casona natal de Andrés Eloy Blanco?", opts: ["1896", "1600", "1975"], ans: 0, exp: "La casona natal se vincula con 1896." },
  { m: "M05", q: "10. ¿Qué recurso acompaña las obras en la Casa Museo Andrés Eloy Blanco?", opts: ["Audio manual y subtítulos", "Reproducción automática", "Sin transcripción"], ans: 0, exp: "El guion exige audio manual sin autoplay y subtítulos." }
];

const NAV_LABELS = {
  M00: "Mapa de Cumaná",
  M01: "Castillo San Antonio",
  M02: "Catedral Metropolitana",
  M03: "Basílica de Santa Inés",
  M04: "Casa Natal de Sucre",
  M05: "Casa Museo Andrés Eloy Blanco",
  M06: "Evaluación"
};

/* Cierre NO va en el menú superior: aparece como ventana modal al finalizar la evaluación */
const MODULES = ["M00", "M01", "M02", "M03", "M04", "M05", "M06"];
const ROUTE_ORDER = ["M01", "M02", "M03", "M04", "M05"];

const state = {
  current: "M00",
  layer: "ensenanza",
  scale: 1,
  contrast: false,
  slideIdx: 0,
  curiosityIdx: 0,
  answers: Array(EXAM.length).fill(null),
  score: 0,
  errors: []
};

let cumanaMapInstance = null;

const app = document.getElementById("app");
const nav = document.getElementById("nav");
const modal = document.getElementById("result-modal");
const topAudioBtn = document.getElementById("top-audio");
const topTranscriptBtn = document.getElementById("top-transcript");
const topTranscriptBox = document.getElementById("top-transcript-box");

function getCurrentNarrationText() {
  if (state.current === "M00") {
    return "Bienvenido a las Rutas Históricas de Cumaná. El mapa sigue el orden de cercanía: Castillo San Antonio, Catedral Metropolitana, Basílica de Santa Inés, Casa Natal de Sucre y Casa Museo Andrés Eloy Blanco.";
  }
  if (state.current === "M06") {
    return "Mini evaluación de 10 preguntas sobre los 5 sitios históricos de Cumaná.";
  }
  const s = SITES[state.current];
  return s ? `${s.title}. ${s.summary}` : "Rutas Históricas de Cumaná.";
}

function syncTopTranscriptBox() {
  if (!topTranscriptBox) return;
  topTranscriptBox.innerHTML = `<strong>Transcripción:</strong> ${getCurrentNarrationText()}`;
}

function speakManual(text, targetId) {
  if (targetId === "top-transcript-box") {
    syncTopTranscriptBox();
    if (topTranscriptBox) topTranscriptBox.hidden = false;
    if (topTranscriptBtn) topTranscriptBtn.setAttribute("aria-expanded", "true");
  } else {
    const box = document.getElementById(targetId);
    if (box) box.classList.add("open");
  }
  if ("speechSynthesis" in window) {
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = "es-VE";
    window.speechSynthesis.speak(u);
  }
}

function renderNav() {
  if (!nav) return;
  nav.innerHTML = "";
  MODULES.forEach((id) => {
    const b = document.createElement("button");
    b.type = "button";
    b.textContent = NAV_LABELS[id] || id;
    b.setAttribute("aria-label", NAV_LABELS[id] || id);
    b.setAttribute("aria-current", state.current === id ? "page" : "false");
    b.onclick = () => go(id);
    nav.appendChild(b);
  });
}

function go(id) {
  if ("speechSynthesis" in window) window.speechSynthesis.cancel();
  closeResultModal();
  state.current = id;
  state.layer = "ensenanza";
  state.slideIdx = 0;
  state.curiosityIdx = 0;
  renderNav();
  render();
  syncTopTranscriptBox();
  if (app) app.focus();
}

function setLayer(layer) {
  state.layer = layer;
  render();
}

function audioBlock(id, text) {
  return `
    <div class="carousel-controls">
      <button type="button" class="btn-primary" onclick="speakManual(${JSON.stringify(text)}, 'tr-${id}')">Audio manual (sin autoplay)</button>
      <button type="button" class="btn-ghost" onclick="document.getElementById('tr-${id}').classList.toggle('open')">Transcripción</button>
    </div>
    <div class="transcript" id="tr-${id}"><strong>Transcripción:</strong> ${text}</div>
  `;
}

function fallbackSvgMarkup(label, alt) {
  return `
    <svg id="zoom-svg" role="img" aria-label="${alt}" viewBox="0 0 800 280">
      <rect class="map-bg" width="800" height="280" />
      <rect class="zoom-rect" x="90" y="50" width="620" height="180" rx="14" opacity="0.92" />
      <text class="zoom-text" x="400" y="148" text-anchor="middle" font-size="24" font-family="Helvetica Neue, Helvetica, Arial, sans-serif">${label}</text>
    </svg>
  `;
}

function handleMediaError(imgEl, baseSrc, safeLabel, safeAlt) {
  const step = Number(imgEl.dataset.fallbackExt || 0);
  const exts = [".jpg", ".jpeg", ".png", ".webp"];
  if (step < exts.length && !baseSrc.includes(".")) {
    imgEl.dataset.fallbackExt = String(step + 1);
    imgEl.src = baseSrc + exts[step];
  } else {
    imgEl.parentElement.innerHTML = fallbackSvgMarkup(safeLabel, safeAlt);
  }
}

function initCumanaMap() {
  const mapEl = document.getElementById("cumana-map");
  if (!mapEl) return;

  if (typeof L === "undefined") {
    mapEl.innerHTML = `<div style="padding:24px">No se pudo cargar la librería local del mapa. Usa los botones de arriba o inicia el recorrido desde el botón principal.</div>`;
    return;
  }

  if (cumanaMapInstance) {
    cumanaMapInstance.remove();
    cumanaMapInstance = null;
  }

  const orderedSites = ROUTE_ORDER.map((id) => SITES[id]);
  const latlngs = orderedSites.map((s) => s.coords);

  const map = L.map(mapEl, { scrollWheelZoom: false }).setView([10.4582, -64.1725], 15);
  cumanaMapInstance = map;

  const tileLayer = L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
    maxZoom: 19,
    attribution: "&copy; OpenStreetMap contributors"
  });

  let tileErrors = 0;
  tileLayer.on("tileerror", () => {
    tileErrors++;
    if (tileErrors >= 4 && !document.getElementById("offline-tile-msg")) {
      const note = document.createElement("p");
      note.id = "offline-tile-msg";
      note.className = "offline-map-note";
      note.textContent = "Sin conexión para descargar calles del mapa; los marcadores y el recorrido por módulos siguen activos.";
      mapEl.parentElement.appendChild(note);
    }
  });

  tileLayer.addTo(map);

  L.polyline(latlngs, {
    color: "#545c4e",
    weight: 4,
    dashArray: "10 8"
  }).addTo(map);

  orderedSites.forEach((s) => {
    const icon = L.divIcon({
      className: "",
      html: `<button type="button" class="leaflet-pin" aria-label="${s.title}">${s.pin.label}</button>`,
      iconSize: [38, 38],
      iconAnchor: [19, 19]
    });

    const marker = L.marker(s.coords, { icon }).addTo(map);
    marker.on("click", () => {
      map.panTo(s.coords, { animate: true });
      showPin(s.id);
    });
  });

  map.fitBounds(L.latLngBounds(latlngs).pad(0.18));
}

function renderM00() {
  app.innerHTML = `
    <div class="tessera-view">
      <section class="band band--hero">
        <div class="band-inner band-inner--narrow">
          <p class="sheet-kicker">Exploración libre</p>
          <h1>Rutas Históricas de Cumaná</h1>
          <p class="lead">Recorrido por cercanía: Castillo San Antonio (1) → Catedral Metropolitana (2) → Basílica de Santa Inés (3) → Casa Natal de Sucre (4) → Casa Museo Andrés Eloy Blanco (5).</p>
          <button type="button" class="btn-primary" onclick="go('M01')">Seguir recorrido</button>
        </div>
      </section>

      <section class="band band--ivory">
        <div class="band-inner">
          <div id="cumana-map" class="leaflet-map-box" role="region" aria-label="Mapa interactivo del casco histórico de Cumaná"></div>
          <div id="pin-detail" class="curiosity-inline" style="margin-top:20px">Selecciona un marcador (1 a 5) en el mapa para ver su vista previa, un dato curioso y saltar directo al módulo.</div>
        </div>
      </section>
    </div>
  `;

  initCumanaMap();
}

function showPin(id) {
  const s = SITES[id];
  const tip = s.curiosities && s.curiosities.length ? `<p class="meta"><strong>Dato curioso:</strong> ${s.curiosities[0]}</p>` : "";
  const safeLabel = JSON.stringify(s.title);
  const safeAlt = JSON.stringify(s.alt);
  const safeImg = JSON.stringify(s.img);
  document.getElementById("pin-detail").innerHTML = `
    <strong>${s.title}</strong>
    <img src="${s.img}" alt="${s.alt}" data-fallback-ext="0" style="width:100%;max-height:220px;object-fit:cover;border-radius:10px;margin:10px 0;display:block" onerror='handleMediaError(this, ${safeImg}, ${safeLabel}, ${safeAlt})' />
    <p class="meta">${s.ficha.hitos}</p>
    <p>${s.summary}</p>
    ${tip}
    <button type="button" class="btn-primary" onclick="go('${id}')">Ir a ${NAV_LABELS[id]}</button>
  `;
}

function renderTeachingContent(id, s) {
  if (s.mode === "carousel" && s.slides) {
    const cur = s.slides[state.slideIdx];
    return `
      <div class="carousel-stage">
        <p class="sheet-kicker">Carrusel · Lámina ${state.slideIdx + 1} de ${s.slides.length}</p>
        <h3>${cur.title}</h3>
        <p>${cur.text}</p>
        <div class="carousel-controls" style="margin-top:14px">
          <button type="button" class="btn-ghost" onclick="state.slideIdx=(state.slideIdx+${s.slides.length - 1})%${s.slides.length};render()">← Anterior</button>
          <button type="button" class="btn-ghost" onclick="state.slideIdx=(state.slideIdx+1)%${s.slides.length};render()">Siguiente →</button>
        </div>
      </div>
    `;
  }

  if (s.blocks) {
    return `
      <div class="accordion-group">
        ${s.blocks.map((b, i) => `
          <details class="accordion-item" ${i === 0 ? "open" : ""}>
            <summary>${b.label}</summary>
            <div class="accordion-panel">${b.text}</div>
          </details>
        `).join("")}
      </div>
    `;
  }

  if (s.works) {
    return `
      <div class="accordion-group">
        ${s.works.map((w, i) => `
          <details class="accordion-item" ${i === 0 ? "open" : ""}>
            <summary>${w.title}</summary>
            <div class="accordion-panel">
              <p>${w.context}</p>
              <div class="carousel-controls" style="margin-top:10px">
                <button type="button" class="btn-ghost" onclick="speakManual(${JSON.stringify(w.lines.join(" "))}, 'sub-${id}-${i}')">Declamar extracto (manual)</button>
              </div>
              <div class="subtitles" id="sub-${id}-${i}">${w.lines.join(" · ")}</div>
            </div>
          </details>
        `).join("")}
      </div>
    `;
  }

  return "";
}

function renderSite(id) {
  const s = SITES[id];
  let bodyLayer = "";

  if (state.layer === "ficha") {
    bodyLayer = `
      <div class="facts-inline">
        <div><strong>Tipología</strong>${s.ficha.tipologia}</div>
        <div><strong>Hitos</strong>${s.ficha.hitos}</div>
        <div><strong>Fuente</strong>${s.ficha.fuente}</div>
      </div>
    `;
  } else if (state.layer === "curiosidad") {
    const list = s.curiosities || [];
    const idx = list.length ? state.curiosityIdx % list.length : 0;
    bodyLayer = `
      <div class="curiosity-inline">
        <header>
          <span class="curiosity-tag">Dato curioso</span>
          ${list.length > 1 ? `<button type="button" class="btn-ghost" onclick="state.curiosityIdx=(state.curiosityIdx+1)%${list.length};render()">Siguiente (${idx + 1}/${list.length})</button>` : ""}
        </header>
        <p>${list[idx] || ""}</p>
      </div>
    `;
  } else {
    bodyLayer = renderTeachingContent(id, s);
  }

  const routeIdx = ROUTE_ORDER.indexOf(id);
  const prevId = routeIdx > 0 ? ROUTE_ORDER[routeIdx - 1] : "M00";
  const prevLabel = prevId === "M00" ? "Regresar al mapa" : `Regresar (${NAV_LABELS[prevId]})`;
  const nextId = routeIdx >= 0 && routeIdx < ROUTE_ORDER.length - 1 ? ROUTE_ORDER[routeIdx + 1] : "M06";
  const nextLabel = nextId === "M06" ? "Seguir a Evaluación" : `Seguir recorrido (${NAV_LABELS[nextId]})`;

  const safeLabel = JSON.stringify(s.title);
  const safeAlt = JSON.stringify(s.alt);
  const safeImg = JSON.stringify(s.img);
  const selEnsenanza = state.layer === "ensenanza" ? "true" : "false";
  const selFicha = state.layer === "ficha" ? "true" : "false";
  const selCurio = state.layer === "curiosidad" ? "true" : "false";

  app.innerHTML = `
    <div class="tessera-view">
      <section class="band band--hero">
        <div class="band-inner band-inner--narrow">
          <p class="sheet-kicker">Parada formativa</p>
          <h1>${s.title}</h1>
          <p class="lead">${s.summary}</p>
        </div>
      </section>

      <section class="band band--ivory">
        <div class="band-inner split-band">
          <div>
            <div class="layer-tabs" role="tablist" aria-label="Capas de información">
              <button type="button" role="tab" aria-selected="${selEnsenanza}" onclick="setLayer('ensenanza')">${s.mode === "carousel" ? "Carrusel" : "Acordeón"}</button>
              <button type="button" role="tab" aria-selected="${selFicha}" onclick="setLayer('ficha')">Ficha</button>
              <button type="button" role="tab" aria-selected="${selCurio}" onclick="setLayer('curiosidad')">Dato curioso</button>
            </div>
            ${bodyLayer}
          </div>

          <figure class="media-figure">
            <div class="zoom-wrap">
              <img id="zoom-media" src="${s.img}" alt="${s.alt}" data-fallback-ext="0" onerror='handleMediaError(this, ${safeImg}, ${safeLabel}, ${safeAlt})' />
            </div>
            <figcaption class="media-caption">
              <span>${s.credit}</span>
              <button type="button" class="btn-ghost" onclick="(document.getElementById('zoom-media') || document.getElementById('zoom-svg')).classList.toggle('zoomed')">Lupa / Zoom</button>
            </figcaption>
          </figure>
        </div>
      </section>

      <section class="band band--alt">
        <div class="band-inner band-inner--narrow footer-nav">
          <button type="button" class="btn-ghost" onclick="go('${prevId}')">${prevLabel}</button>
          <button type="button" class="btn-primary" onclick="go('${nextId}')">${nextLabel}</button>
        </div>
      </section>
    </div>
  `;
}

function renderM06() {
  const items = EXAM.map((item, qIdx) => {
    const picked = state.answers[qIdx];
    let fb = "";
    if (picked !== null) {
      fb = picked === item.ans
        ? `<div class="ok">¡Lo hiciste bien!</div>`
        : `<div class="err">¡Incorrecto! ${item.exp}</div> <button type="button" class="btn-ghost" style="margin-top:8px" onclick="go('${item.m}')">Repasar ${NAV_LABELS[item.m]}</button>`;
    }
    return `
      <div class="exam-item">
        <strong>${item.q}</strong>
        ${item.opts.map((o, oIdx) => `<button type="button" class="option-btn" onclick="answerExam(${qIdx}, ${oIdx})">${o}</button>`).join("")}
        <div style="margin-top:8px">${fb}</div>
      </div>
    `;
  }).join("");

  app.innerHTML = `
    <div class="tessera-view">
      <section class="band band--hero">
        <div class="band-inner band-inner--narrow">
          <p class="sheet-kicker">Evaluación sumativa (0 a 10)</p>
          <h1>Mini Evaluación</h1>
          <p class="lead">Síntesis de los cinco monumentos por cercanía: Castillo San Antonio (estrella de 4 puntas), Catedral Metropolitana (1929), Basílica de Santa Inés (1780), Casa Natal de Sucre (1795–1830) y Casa Museo Andrés Eloy Blanco (1896).</p>
        </div>
      </section>

      <section class="band band--ivory">
        <div class="band-inner band-inner--narrow">
          ${items}
          <div class="footer-nav" style="margin-top:28px">
            <button type="button" class="btn-ghost" onclick="go('M05')">Regresar (Casa Museo Andrés Eloy Blanco)</button>
            <button type="button" class="btn-primary" onclick="finishExam()">Ver calificación final</button>
          </div>
        </div>
      </section>
    </div>
  `;
}

function answerExam(qIdx, oIdx) {
  state.answers[qIdx] = oIdx;
  renderM06();
}

function openResultModal() {
  if (!modal) return;
  const scoreEl = document.getElementById("modal-score");
  const closingEl = document.getElementById("modal-closing-text");
  const actionsEl = document.getElementById("modal-actions");
  const creditsEl = document.getElementById("modal-credits-list");
  const audioEl = document.getElementById("modal-audio");

  if (scoreEl) scoreEl.innerHTML = `Calificación obtenida: <strong>${state.score} / 10</strong>.`;
  if (closingEl) {
    closingEl.textContent = "Recorrer estos espacios en Cumaná permite conectar la memoria arquitectónica, cívica y poética de la ciudad con el presente.";
  }

  const errorLabels = state.errors.map((m) => NAV_LABELS[m] || m);
  const repasoBtn = state.score < 10 && state.errors.length
    ? `<button type="button" class="btn-primary" onclick="go('${state.errors[0]}')">Repasar errores (${errorLabels.join(", ")})</button>`
    : "";

  if (actionsEl) {
    actionsEl.innerHTML = `
      <button type="button" class="btn-ghost" onclick="resetApp()">Reiniciar</button>
      ${repasoBtn}
      <button type="button" class="btn-ghost" onclick="go('M00')">Regresar al mapa</button>
      <button type="button" class="btn-ghost" onclick="closeResultModal()">Cerrar ventana</button>
    `;
  }

  if (creditsEl) {
    creditsEl.innerHTML = Object.values(SITES)
      .map((s) => `<li><strong>${NAV_LABELS[s.id]}:</strong> ${s.credit}</li>`)
      .join("");
  }

  if (audioEl) {
    audioEl.innerHTML = audioBlock("MODAL", `Felicitaciones por completar el recorrido con una calificación de ${state.score} sobre 10.`);
  }

  modal.hidden = false;
}

function closeResultModal() {
  if (modal) modal.hidden = true;
}

function finishExam() {
  let ok = 0;
  const errs = [];
  EXAM.forEach((item, i) => {
    if (state.answers[i] === item.ans) ok++;
    else errs.push(item.m);
  });
  state.score = ok;
  state.errors = [...new Set(errs)];
  openResultModal();
  launchConfetti();
}

function resetApp() {
  state.answers = Array(EXAM.length).fill(null);
  state.score = 0;
  state.errors = [];
  go("M00");
}

function render() {
  if (!app) return;
  if (state.current === "M00") renderM00();
  else if (state.current === "M06") renderM06();
  else renderSite(state.current);
}

function launchConfetti() {
  const canvas = document.getElementById("confetti-canvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  const colors = ["#b88b72", "#d5b9a7", "#f7e8dc", "#a4a89b", "#8b907e", "#545c4e"];
  const pieces = Array.from({ length: 90 }, () => ({
    x: Math.random() * canvas.width,
    y: Math.random() * -canvas.height,
    r: 4 + Math.random() * 6,
    vy: 2 + Math.random() * 4,
    c: colors[Math.floor(Math.random() * colors.length)]
  }));
  let frames = 0;
  function tick() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    pieces.forEach((p) => {
      p.y += p.vy;
      ctx.fillStyle = p.c;
      ctx.fillRect(p.x, p.y, p.r, p.r * 0.6);
    });
    if (++frames < 140) requestAnimationFrame(tick);
    else ctx.clearRect(0, 0, canvas.width, canvas.height);
  }
  tick();
}

if (modal) {
  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeResultModal();
  });
}

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && modal && !modal.hidden) closeResultModal();
});

const incBtn = document.getElementById("inc");
const decBtn = document.getElementById("dec");
const contrastBtn = document.getElementById("contrast");

if (incBtn) {
  incBtn.onclick = () => {
    state.scale = Math.min(1.4, +(state.scale + 0.1).toFixed(1));
    document.documentElement.style.setProperty("--scale", state.scale);
  };
}
if (decBtn) {
  decBtn.onclick = () => {
    state.scale = Math.max(0.9, +(state.scale - 0.1).toFixed(1));
    document.documentElement.style.setProperty("--scale", state.scale);
  };
}
if (contrastBtn) {
  contrastBtn.onclick = (e) => {
    state.contrast = !state.contrast;
    document.body.dataset.contrast = state.contrast ? "high" : "normal";
    e.currentTarget.setAttribute("aria-pressed", String(state.contrast));
  };
}
if (topAudioBtn) {
  topAudioBtn.onclick = () => {
    speakManual(getCurrentNarrationText(), "top-transcript-box");
  };
}
if (topTranscriptBtn && topTranscriptBox) {
  topTranscriptBtn.onclick = () => {
    const nextOpen = topTranscriptBox.hidden;
    syncTopTranscriptBox();
    topTranscriptBox.hidden = !nextOpen;
    topTranscriptBtn.setAttribute("aria-expanded", String(nextOpen));
  };
}

renderNav();
render();
syncTopTranscriptBox();