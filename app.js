// Estado y almacenamiento local
const STORAGE_KEYS = {
  USERS: "minijesus_users",
  SESSION: "minijesus_session",
  REFLECTIONS: "minijesus_reflections",
  STARS: "minijesus_stars"
};

let currentUser = null;
let selectedEventId = null;
let selectedMapId = "belen";
let isSpeaking = false;

// Inicialización
document.addEventListener("DOMContentLoaded", () => {
  seedInitialData();
  bindAuthEvents();
  bindNavigationEvents();
  bindStoryControls();
  bindReflectionEvents();
  bindGroupEvents();

  const savedSession = localStorage.getItem(STORAGE_KEYS.SESSION);
  if (savedSession) {
    try {
      currentUser = JSON.parse(savedSession);
      enterApp();
    } catch {
      localStorage.removeItem(STORAGE_KEYS.SESSION);
    }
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
  if (!localStorage.getItem(STORAGE_KEYS.STARS)) {
    localStorage.setItem(STORAGE_KEYS.STARS, JSON.stringify({}));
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

function getUserStars() {
  if (!currentUser) return [];
  const all = JSON.parse(localStorage.getItem(STORAGE_KEYS.STARS) || "{}");
  return all[currentUser.email] || [];
}

function toggleUserStar(eventId) {
  if (!currentUser) return false;
  const all = JSON.parse(localStorage.getItem(STORAGE_KEYS.STARS) || "{}");
  const current = new Set(all[currentUser.email] || []);
  let earned;
  if (current.has(eventId)) {
    current.delete(eventId);
    earned = false;
  } else {
    current.add(eventId);
    earned = true;
  }
  all[currentUser.email] = Array.from(current);
  localStorage.setItem(STORAGE_KEYS.STARS, JSON.stringify(all));
  return earned;
}

// --- Autenticación ---
function bindAuthEvents() {
  const tabs = document.querySelectorAll(".auth-tab");
  const regForm = document.getElementById("register-form");
  const loginForm = document.getElementById("login-form");

  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      tabs.forEach((t) => {
        t.classList.remove("active");
        t.setAttribute("aria-selected", "false");
      });
      tab.classList.add("active");
      tab.setAttribute("aria-selected", "true");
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
        "Uy, ese código no coincide. Revisa tu librito (prueba: JESUS-2026-001).";
      errorEl.hidden = false;
      return;
    }

    const users = getUsers();
    if (users.some((u) => u.email === email)) {
      errorEl.textContent = "Ese correo ya está registrado. Toca en 'Entrar'.";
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
        "Correo o contraseña incorrectos. Si es tu primera vez, ve a 'Activar Código'.";
      errorEl.hidden = false;
      return;
    }

    currentUser = found;
    localStorage.setItem(STORAGE_KEYS.SESSION, JSON.stringify(found));
    enterApp();
  });

  document.getElementById("logout-btn").addEventListener("click", () => {
    stopSpeech();
    localStorage.removeItem(STORAGE_KEYS.SESSION);
    currentUser = null;
    document.getElementById("main-shell").hidden = true;
    document.getElementById("auth-screen").hidden = false;
  });
}

function enterApp() {
  document.getElementById("auth-screen").hidden = true;
  document.getElementById("main-shell").hidden = false;
  document.getElementById("user-greeting").textContent = `¡Hola, ${currentUser.name}!`;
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
  stopSpeech();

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
    window.scrollTo({ top: 0, behavior: "smooth" });
  } else if (viewName === "journal") {
    document.getElementById("view-journal").hidden = false;
    renderMyJournal();
  } else if (viewName === "community") {
    document.getElementById("view-community").hidden = false;
    renderCommunityFeed();
  }
}

// --- Controles de Cuento (Estrellita, Voz, Anterior/Siguiente) ---
function bindStoryControls() {
  const starBtn = document.getElementById("star-story-btn");
  const readBtn = document.getElementById("read-aloud-btn");
  const prevBtn = document.getElementById("prev-story-btn");
  const nextBtn = document.getElementById("next-story-btn");

  starBtn.addEventListener("click", () => {
    if (!selectedEventId) return;
    const earned = toggleUserStar(selectedEventId);
    updateStarButton(earned);
    updateStarsProgress();
  });

  readBtn.addEventListener("click", () => {
    if (!selectedEventId) return;
    if (isSpeaking) {
      stopSpeech();
      return;
    }
    const ev = HISTORICAL_EVENTS.find((item) => item.id === selectedEventId);
    if (!ev) return;
    speakStory(ev);
  });

  prevBtn.addEventListener("click", () => {
    const idx = HISTORICAL_EVENTS.findIndex((e) => e.id === selectedEventId);
    if (idx > 0) openEventDetail(HISTORICAL_EVENTS[idx - 1].id);
  });

  nextBtn.addEventListener("click", () => {
    const idx = HISTORICAL_EVENTS.findIndex((e) => e.id === selectedEventId);
    if (idx >= 0 && idx < HISTORICAL_EVENTS.length - 1) {
      openEventDetail(HISTORICAL_EVENTS[idx + 1].id);
    }
  });
}

function updateStarButton(earned) {
  const starBtn = document.getElementById("star-story-btn");
  if (!starBtn) return;
  if (earned) {
    starBtn.textContent = "⭐ ¡Estrellita ganada!";
    starBtn.classList.add("earned");
  } else {
    starBtn.textContent = "☆ ¡Ganar mi estrellita!";
    starBtn.classList.remove("earned");
  }
}

function updateStarsProgress() {
  const countEl = document.getElementById("stars-count");
  const totalEl = document.getElementById("stars-total");
  const fillEl = document.getElementById("stars-bar-fill");
  const stars = getUserStars();
  const total = HISTORICAL_EVENTS.length;

  if (countEl) countEl.textContent = String(stars.length);
  if (totalEl) totalEl.textContent = String(total);
  if (fillEl) fillEl.style.width = `${Math.round((stars.length / total) * 100)}%`;
}

function speakStory(ev) {
  if (!("speechSynthesis" in window)) {
    alert("Tu navegador no tiene lectura en voz alta disponible.");
    return;
  }
  stopSpeech();
  const text = `${ev.title}. ${ev.context} Lo que Jesús nos enseña: ${ev.teaching} ${ev.prayer || ""}`;
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = "es-ES";
  utterance.rate = 0.9;
  utterance.pitch = 1.05;

  const readBtn = document.getElementById("read-aloud-btn");
  isSpeaking = true;
  if (readBtn) {
    readBtn.textContent = "⏹️ Pausar lectura";
    readBtn.classList.add("speaking");
  }

  utterance.onend = () => stopSpeech();
  utterance.onerror = () => stopSpeech();
  window.speechSynthesis.speak(utterance);
}

function stopSpeech() {
  if ("speechSynthesis" in window) {
    window.speechSynthesis.cancel();
  }
  isSpeaking = false;
  const readBtn = document.getElementById("read-aloud-btn");
  if (readBtn) {
    readBtn.textContent = "🔊 Leer en voz alta";
    readBtn.classList.remove("speaking");
  }
}

// --- Recorrido Ilustrado ---
function renderTimeline() {
  const grid = document.getElementById("timeline-grid");
  const moreSection = document.getElementById("more-stories-section");
  const moreGrid = document.getElementById("more-stories-grid");
  const reflections = getReflections();
  const stars = getUserStars();
  updateStarsProgress();

  const illustrated = HISTORICAL_EVENTS.filter((ev) => Boolean(ev.image));
  const textOnly = HISTORICAL_EVENTS.filter((ev) => !ev.image);

  grid.innerHTML = illustrated
    .map((ev) => {
      const count = reflections.filter(
        (r) =>
          r.eventId === ev.id &&
          (r.authorEmail === currentUser.email || r.visibility === "group")
      ).length;
      const hasStar = stars.includes(ev.id);

      return `
        <article class="event-card theme-${ev.color || "gold"}" data-id="${ev.id}">
          <div class="event-card-art">
            <img src="${ev.image}" alt="${escapeHtml(ev.imageAlt)}" loading="lazy" />
            <span class="event-card-emoji" aria-hidden="true">${ev.emoji || "✨"}</span>
            <span class="event-card-star ${hasStar ? "earned" : ""}" aria-label="${hasStar ? "Historia leída" : "Por leer"}">
              ${hasStar ? "⭐ Leída" : "☆ Leer"}
            </span>
          </div>
          <div class="event-card-body">
            <div>
              <span class="event-era">${ev.era}</span>
              <h3>${ev.title}</h3>
              <p>${ev.summary}</p>
            </div>
            <div class="event-meta">
              <span>📖 ${ev.reference}</span>
              <span>${count} ${count === 1 ? "nota" : "notas"} →</span>
            </div>
          </div>
        </article>
      `;
    })
    .join("");

  grid.querySelectorAll(".event-card").forEach((card) => {
    card.addEventListener("click", () => openEventDetail(card.dataset.id));
  });

  if (moreSection && moreGrid) {
    moreSection.hidden = textOnly.length === 0;
    moreGrid.innerHTML = textOnly
      .map((ev) => {
        const count = reflections.filter(
          (r) =>
            r.eventId === ev.id &&
            (r.authorEmail === currentUser.email || r.visibility === "group")
        ).length;
        const hasStar = stars.includes(ev.id);

        return `
          <article class="mini-story-card theme-${ev.color || "gold"}" data-id="${ev.id}">
            <div class="mini-story-top">
              <span class="mini-story-emoji" aria-hidden="true">${ev.emoji || "✨"}</span>
              <span class="event-card-star mini-star ${hasStar ? "earned" : ""}">
                ${hasStar ? "⭐ Leída" : "☆ Leer"}
              </span>
            </div>
            <span class="event-era">${ev.era}</span>
            <h4>${ev.title}</h4>
            <p>${ev.summary}</p>
            <div class="event-meta">
              <span>📖 ${ev.reference}</span>
              <span>${count} ${count === 1 ? "nota" : "notas"} →</span>
            </div>
          </article>
        `;
      })
      .join("");

    moreGrid.querySelectorAll(".mini-story-card").forEach((card) => {
      card.addEventListener("click", () => openEventDetail(card.dataset.id));
    });
  }
}

function openEventDetail(eventId) {
  selectedEventId = eventId;
  const idx = HISTORICAL_EVENTS.findIndex((item) => item.id === eventId);
  if (idx === -1) return;
  const ev = HISTORICAL_EVENTS[idx];
  const stars = getUserStars();

  const detailCard = document.getElementById("event-detail-card");
  detailCard.innerHTML = `
    ${
      ev.image
        ? `<div class="detail-illustration-wrap">
            <img src="${ev.image}" alt="${escapeHtml(ev.imageAlt)}" class="detail-illustration" />
          </div>`
        : `<div class="detail-ribbon theme-${ev.color || "gold"}">
            <span class="detail-ribbon-emoji" aria-hidden="true">${ev.emoji || "✨"}</span>
            <p>Cuentito bíblico para leer con mamá</p>
          </div>`
    }
    <div class="detail-body theme-${ev.color || "gold"}">
      <div class="detail-header-row">
        <span class="event-era">${ev.emoji || "✨"} ${ev.era}</span>
        <span class="detail-ref">📖 ${ev.reference}</span>
      </div>
      <h2>${ev.title}</h2>

      <p class="story-text">${ev.context}</p>

      <blockquote class="teaching-quote">${ev.quote}</blockquote>

      <div class="story-cards-grid">
        <div class="story-mini-card card-teaching">
          <h4>💛 Lo que Jesús nos enseña</h4>
          <p>${ev.teaching}</p>
        </div>
        ${
          ev.momQuestion
            ? `<div class="story-mini-card card-mom">
                <h4>💬 Para charlar con mamá</h4>
                <p>${ev.momQuestion}</p>
              </div>`
            : ""
        }
      </div>

      ${
        ev.prayer
          ? `<div class="story-mini-card card-prayer">
              🙏 ${ev.prayer}
            </div>`
          : ""
      }
    </div>
  `;

  updateStarButton(stars.includes(ev.id));

  const prevBtn = document.getElementById("prev-story-btn");
  const nextBtn = document.getElementById("next-story-btn");
  prevBtn.disabled = idx === 0;
  prevBtn.style.opacity = idx === 0 ? "0.45" : "1";
  nextBtn.disabled = idx === HISTORICAL_EVENTS.length - 1;
  nextBtn.style.opacity = idx === HISTORICAL_EVENTS.length - 1 ? "0.45" : "1";

  renderEventReflections();
  switchView("detail");
}

// --- Nuestro Cuadernito (Privado y Familia) ---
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
    listEl.innerHTML = `<div class="empty-state">Todavía no hay notitas para este cuento. ¡Pueden escribir la primera juntitas!</div>`;
    return;
  }

  listEl.innerHTML = reflections.map((r) => renderReflectionCard(r, false)).join("");
}

function renderMyJournal() {
  const listEl = document.getElementById("my-journal-list");
  const mine = getReflections().filter((r) => r.authorEmail === currentUser.email);

  if (mine.length === 0) {
    listEl.innerHTML = `<div class="empty-state">Tu cuadernito todavía está vacío. ¡Lee una historia con mamá y anota lo que más le gustó!</div>`;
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
    listEl.innerHTML = `<div class="empty-state">Aún no hay notitas compartidas en <strong>${escapeHtml(currentUser.groupCode)}</strong>.</div>`;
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
      ? `<span class="reflection-badge badge-private">🔒 Solo nosotras</span>`
      : `<span class="reflection-badge badge-group">👨‍👩‍👧 ${escapeHtml(r.groupCode)}</span>`;

  return `
    <div class="reflection-item">
      <div class="reflection-header">
        <span><strong>${escapeHtml(r.author)}</strong> · ${dateStr}</span>
        ${badge}
      </div>
      ${showEventTitle && ev ? `<p style="font-size:0.88rem;color:#b55438;font-weight:800;margin-bottom:0.35rem;">${ev.emoji || "✨"} ${ev.title}</p>` : ""}
      <p>${escapeHtml(r.text)}</p>
    </div>
  `;
}

// --- Grupos Familiares ---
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
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

// --- El Mapita de Jesús ---
function renderMap() {
  const pinsLayer = document.getElementById("map-pins-layer");
  if (!pinsLayer) return;

  pinsLayer.innerHTML = MAP_LOCATIONS.map((loc) => {
    const isActive = loc.id === selectedMapId;
    const lx = loc.labelX != null ? loc.labelX : loc.x + 18;
    const ly = loc.labelY != null ? loc.labelY : loc.y + 4;
    const anchor = loc.labelAnchor || "start";
    return `
      <g class="map-pin ${isActive ? "active" : ""}" data-loc="${loc.id}">
        <circle class="pin-ring" cx="${loc.x}" cy="${loc.y}" r="22"></circle>
        <circle class="pin-dot" cx="${loc.x}" cy="${loc.y}" r="14"></circle>
        <text x="${loc.x}" y="${loc.y + 5}" text-anchor="middle" font-size="14" pointer-events="none">${loc.emoji || "⭐"}</text>
        <text class="pin-label" x="${lx}" y="${ly}" text-anchor="${anchor}">${loc.name}</text>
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
        `<button type="button" class="btn btn-primary btn-sm map-event-link" data-ev="${ev.id}">${ev.emoji || "📖"} ${ev.title}</button>`
    )
    .join("");

  panel.innerHTML = `
    <span class="event-era">${loc.emoji || "✨"} ${loc.region}</span>
    <h3>${loc.name}</h3>

    <div class="detail-section">
      <h4>✨ ¿Qué pasó aquí en la Biblia?</h4>
      <ul class="map-miracles-list">
        ${loc.miracles.map((m) => `<li>${m}</li>`).join("")}
      </ul>
    </div>

    <div class="detail-section">
      <h4>💛 Palabras de Jesús en este lugar</h4>
      <blockquote class="teaching-quote" style="margin-top:0.5rem;">${loc.sayings}</blockquote>
    </div>

    ${
      relatedButtons
        ? `<div class="detail-section">
            <h4>📖 ¡Lee los cuentos de este lugar!</h4>
            <div class="map-related-links">${relatedButtons}</div>
          </div>`
        : ""
    }
  `;

  panel.querySelectorAll(".map-event-link").forEach((btn) => {
    btn.addEventListener("click", () => openEventDetail(btn.dataset.ev));
  });
}
