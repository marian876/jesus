// Estado y almacenamiento local
const STORAGE_KEYS = {
  USERS: "minijesus_users",
  SESSION: "minijesus_session",
  REFLECTIONS: "minijesus_reflections"
};

let currentUser = null;
let selectedEventId = null;

// Inicialización
document.addEventListener("DOMContentLoaded", () => {
  seedInitialData();
  bindAuthEvents();
  bindNavigationEvents();
  bindReflectionEvents();
  bindGroupEvents();

  const savedSession = localStorage.getItem(STORAGE_KEYS.SESSION);
  if (savedSession) {
    currentUser = JSON.parse(savedSession);
    enterApp();
  }
});

function seedInitialData() {
  if (!localStorage.getItem(STORAGE_KEYS.REFLECTIONS)) {
    localStorage.setItem(
      STORAGE_KEYS.REFLECTIONS,
      JSON.stringify(INITIAL_GROUP_REFLECTIONS)
    );
  }
  if (!localStorage.getItem(STORAGE_KEYS.USERS)) {
    localStorage.setItem(
      STORAGE_KEYS.USERS,
      JSON.stringify([
        {
          id: "user-demo",
          code: "JESUS-2026-001",
          name: "Invitado",
          email: "demo@jesus.app",
          password: "1234",
          groupCode: "GRUPO-FE-2026"
        }
      ])
    );
  }
}

function getUsers() {
  return JSON.parse(localStorage.getItem(STORAGE_KEYS.USERS) || "[]");
}

function saveUsers(users) {
  localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(users));
}

function getReflections() {
  return JSON.parse(localStorage.getItem(STORAGE_KEYS.REFLECTIONS) || "[]");
}

function saveReflections(list) {
  localStorage.setItem(STORAGE_KEYS.REFLECTIONS, JSON.stringify(list));
}

// --- Autenticación con Código de Mini Jesús ---
function bindAuthEvents() {
  const tabs = document.querySelectorAll(".auth-tab");
  const regForm = document.getElementById("register-form");
  const loginForm = document.getElementById("login-form");

  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      tabs.forEach((t) => t.classList.remove("active"));
      tab.classList.add("active");
      const mode = tab.dataset.tab;
      regForm.hidden = mode !== "register";
      loginForm.hidden = mode !== "login";
    });
  });

  regForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const code = document.getElementById("reg-code").value.trim().toUpperCase();
    const name = document.getElementById("reg-name").value.trim();
    const email = document.getElementById("reg-email").value.trim().toLowerCase();
    const password = document.getElementById("reg-password").value;
    const errorEl = document.getElementById("register-error");

    errorEl.hidden = true;

    if (!VALID_MINI_JESUS_CODES.includes(code)) {
      errorEl.textContent =
        "Código no válido. Verifica tu código de acceso (ej: JESUS-2026-001).";
      errorEl.hidden = false;
      return;
    }

    const users = getUsers();
    if (users.some((u) => u.email === email)) {
      errorEl.textContent = "Este correo ya está registrado. Inicia sesión.";
      errorEl.hidden = false;
      return;
    }

    const newUser = {
      id: "user-" + Date.now(),
      code,
      name,
      email,
      password,
      groupCode: "GRUPO-FE-2026"
    };

    users.push(newUser);
    saveUsers(users);
    currentUser = newUser;
    localStorage.setItem(STORAGE_KEYS.SESSION, JSON.stringify(newUser));
    enterApp();
  });

  loginForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const email = document.getElementById("login-email").value.trim().toLowerCase();
    const password = document.getElementById("login-password").value;
    const errorEl = document.getElementById("login-error");

    errorEl.hidden = true;
    const users = getUsers();
    const found = users.find((u) => u.email === email && u.password === password);

    if (!found) {
      errorEl.textContent =
        "Correo o contraseña incorrectos. Si es tu primera vez, ve a la pestaña 'Activar Código' para crear tu cuenta.";
      errorEl.hidden = false;
      return;
    }

    currentUser = found;
    localStorage.setItem(STORAGE_KEYS.SESSION, JSON.stringify(found));
    enterApp();
  });

  document.getElementById("logout-btn").addEventListener("click", () => {
    localStorage.removeItem(STORAGE_KEYS.SESSION);
    currentUser = null;
    document.getElementById("main-shell").hidden = true;
    document.getElementById("auth-screen").hidden = false;
  });
}

function enterApp() {
  document.getElementById("auth-screen").hidden = true;
  document.getElementById("main-shell").hidden = false;
  document.getElementById("user-greeting").textContent = `Hola, ${currentUser.name}`;
  document.getElementById("user-code-badge").textContent = currentUser.code;
  document.getElementById("current-group-name").textContent = currentUser.groupCode;

  renderTimeline();
  switchView("timeline");
}

// --- Navegación ---
function bindNavigationEvents() {
  document.querySelectorAll(".nav-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      switchView(btn.dataset.view);
    });
  });

  document.getElementById("back-to-timeline").addEventListener("click", () => {
    switchView("timeline");
  });
}

function switchView(viewName) {
  document.querySelectorAll(".view-section").forEach((sec) => {
    sec.hidden = true;
  });

  document.querySelectorAll(".nav-btn").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.view === viewName);
  });

  if (viewName === "timeline") {
    document.getElementById("view-timeline").hidden = false;
    renderTimeline();
  } else if (viewName === "map") {
    document.getElementById("view-map").hidden = false;
    renderMap();
  } else if (viewName === "detail") {
    document.getElementById("view-detail").hidden = false;
  } else if (viewName === "journal") {
    document.getElementById("view-journal").hidden = false;
    renderMyJournal();
  } else if (viewName === "community") {
    document.getElementById("view-community").hidden = false;
    renderCommunityFeed();
  }
}

// --- Recorrido Histórico ---
function renderTimeline() {
  const grid = document.getElementById("timeline-grid");
  const reflections = getReflections();

  grid.innerHTML = HISTORICAL_EVENTS.map((ev) => {
    const count = reflections.filter(
      (r) => r.eventId === ev.id && (r.authorEmail === currentUser.email || r.visibility === "group")
    ).length;

    return `
      <article class="event-card" data-id="${ev.id}">
        <div>
          <div class="event-era">${ev.era}</div>
          <h3>${ev.title}</h3>
          <p>${ev.summary}</p>
        </div>
        <div class="event-meta">
          <span>📖 ${ev.reference}</span>
          <span>${count} ${count === 1 ? "reflexión" : "reflexiones"} →</span>
        </div>
      </article>
    `;
  }).join("");

  grid.querySelectorAll(".event-card").forEach((card) => {
    card.addEventListener("click", () => openEventDetail(card.dataset.id));
  });
}

function openEventDetail(eventId) {
  selectedEventId = eventId;
  const ev = HISTORICAL_EVENTS.find((item) => item.id === eventId);
  if (!ev) return;

  const detailCard = document.getElementById("event-detail-card");
  detailCard.innerHTML = `
    <div class="event-era">${ev.era}</div>
    <h2>${ev.title}</h2>
    <span class="detail-ref">📖 ${ev.reference}</span>

    <div class="detail-section">
      <h4>Contexto Histórico</h4>
      <p>${ev.context}</p>
    </div>

    <div class="detail-section">
      <h4>Enseñanza Principal</h4>
      <p>${ev.teaching}</p>
    </div>

    <blockquote class="teaching-quote">${ev.quote}</blockquote>
  `;

  renderEventReflections();
  switchView("detail");
}

// --- Reflexiones (Privadas y en Grupo) ---
function bindReflectionEvents() {
  const form = document.getElementById("reflection-form");
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const textEl = document.getElementById("reflection-text");
    const text = textEl.value.trim();
    if (!text || !selectedEventId) return;

    const visibility = form.querySelector('input[name="visibility"]:checked').value;
    const reflections = getReflections();

    reflections.unshift({
      id: "ref-" + Date.now(),
      eventId: selectedEventId,
      author: currentUser.name,
      authorEmail: currentUser.email,
      groupCode: currentUser.groupCode,
      visibility,
      text,
      createdAt: new Date().toISOString()
    });

    saveReflections(reflections);
    textEl.value = "";
    renderEventReflections();
  });
}

function renderEventReflections() {
  const listEl = document.getElementById("event-reflections-list");
  const reflections = getReflections().filter(
    (r) =>
      r.eventId === selectedEventId &&
      (r.authorEmail === currentUser.email ||
        (r.visibility === "group" && r.groupCode === currentUser.groupCode))
  );

  if (reflections.length === 0) {
    listEl.innerHTML = `<div class="empty-state">Aún no hay reflexiones para este evento. ¡Sé el primero en escribir!</div>`;
    return;
  }

  listEl.innerHTML = reflections.map(renderReflectionCard).join("");
}

function renderMyJournal() {
  const listEl = document.getElementById("my-journal-list");
  const mine = getReflections().filter((r) => r.authorEmail === currentUser.email);

  if (mine.length === 0) {
    listEl.innerHTML = `<div class="empty-state">Todavía no has guardado reflexiones. Explora el Recorrido Histórico para comenzar.</div>`;
    return;
  }

  listEl.innerHTML = mine.map((r) => renderReflectionCard(r, true)).join("");
}

function renderCommunityFeed() {
  const listEl = document.getElementById("community-feed");
  const shared = getReflections().filter(
    (r) => r.visibility === "group" && r.groupCode === currentUser.groupCode
  );

  if (shared.length === 0) {
    listEl.innerHTML = `<div class="empty-state">No hay reflexiones compartidas en el grupo <strong>${currentUser.groupCode}</strong> aún.</div>`;
    return;
  }

  listEl.innerHTML = shared.map((r) => renderReflectionCard(r, true)).join("");
}

function renderReflectionCard(r, showEventTitle = false) {
  const ev = HISTORICAL_EVENTS.find((e) => e.id === r.eventId);
  const dateStr = new Date(r.createdAt).toLocaleDateString("es-ES", {
    day: "numeric",
    month: "short",
    year: "numeric"
  });

  const badge =
    r.visibility === "private"
      ? `<span class="reflection-badge badge-private">🔒 Privada</span>`
      : `<span class="reflection-badge badge-group">🤝 Grupo · ${r.groupCode}</span>`;

  return `
    <div class="reflection-item">
      <div class="reflection-header">
        <span><strong>${r.author}</strong> · ${dateStr}</span>
        ${badge}
      </div>
      ${showEventTitle && ev ? `<p style="font-size:0.82rem;color:var(--terracotta);font-weight:600;margin-bottom:0.35rem;">✦ ${ev.title}</p>` : ""}
      <p>${escapeHtml(r.text)}</p>
    </div>
  `;
}

// --- Grupos ---
function bindGroupEvents() {
  const form = document.getElementById("group-join-form");
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const input = document.getElementById("group-code-input");
    const newGroup = input.value.trim().toUpperCase();
    if (!newGroup) return;

    currentUser.groupCode = newGroup;
    localStorage.setItem(STORAGE_KEYS.SESSION, JSON.stringify(currentUser));

    const users = getUsers().map((u) =>
      u.email === currentUser.email ? { ...u, groupCode: newGroup } : u
    );
    saveUsers(users);

    document.getElementById("current-group-name").textContent = newGroup;
    input.value = "";
    renderCommunityFeed();
  });
}

function escapeHtml(str) {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

// --- Mapa de Tierra Santa ---
let selectedMapId = "capernaum";

function renderMap() {
  const pinsLayer = document.getElementById("map-pins-layer");
  if (!pinsLayer) return;

  pinsLayer.innerHTML = MAP_LOCATIONS.map((loc) => {
    const isActive = loc.id === selectedMapId;
    return `
      <g class="map-pin ${isActive ? "active" : ""}" data-loc="${loc.id}">
        <circle class="pin-dot" cx="${loc.x}" cy="${loc.y}" r="${isActive ? 10 : 7.5}"></circle>
        <text class="pin-label" x="${loc.x + 12}" y="${loc.y + 4}">${loc.name}</text>
      </g>
    `;
  }).join("");

  pinsLayer.querySelectorAll(".map-pin").forEach((pin) => {
    pin.addEventListener("click", () => {
      selectedMapId = pin.dataset.loc;
      renderMap();
    });
  });

  renderMapDetail(selectedMapId);
}

function renderMapDetail(locId) {
  const panel = document.getElementById("map-detail-panel");
  const loc = MAP_LOCATIONS.find((l) => l.id === locId);
  if (!panel || !loc) return;

  const relatedButtons = loc.relatedEventIds
    .map((evId) => HISTORICAL_EVENTS.find((e) => e.id === evId))
    .filter(Boolean)
    .map(
      (ev) =>
        `<button type="button" class="btn btn-secondary btn-sm map-event-link" data-ev="${ev.id}">📖 ${ev.title}</button>`
    )
    .join("");

  panel.innerHTML = `
    <div class="event-era">${loc.region}</div>
    <h3>${loc.name}</h3>

    <div class="detail-section">
      <h4>Milagros y Hechos según los Evangelios</h4>
      <ul class="map-miracles-list">
        ${loc.miracles.map((m) => `<li>${m}</li>`).join("")}
      </ul>
    </div>

    <div class="detail-section">
      <h4>Palabras de Jesús en este lugar</h4>
      <blockquote class="teaching-quote" style="margin-top:0.5rem;">${loc.sayings}</blockquote>
    </div>

    ${
      relatedButtons
        ? `<div class="detail-section">
            <h4>Lecturas relacionadas en el Recorrido</h4>
            <div class="map-related-links">${relatedButtons}</div>
          </div>`
        : ""
    }
  `;

  panel.querySelectorAll(".map-event-link").forEach((btn) => {
    btn.addEventListener("click", () => openEventDetail(btn.dataset.ev));
  });
}
