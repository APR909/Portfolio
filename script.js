// =========================================================
// TRANSLATIONS
// =========================================================
const translations = {
  es: {
    "skip": "Saltar al contenido",
    "brand.home": "AP, inicio",
    "nav.label": "Principal",
    "nav.open": "Abrir menú",
    "nav.close": "Cerrar menú",
    "lang.toggle": "ES / EN, cambiar idioma",

    "nav.about": "Sobre mí",
    "nav.skills": "Habilidades",
    "nav.journey": "Trayectoria",
    "nav.projects": "Proyectos",
    "nav.contact": "Contacto",

    "hero.eyebrow": "// técnico de redes · desarrollador de videojuegos",
    "hero.tagline": "Siempre aprendiendo, con esfuerzo y compañerismo. Entre routers, redes de fibra y motores de videojuego.",
    "hero.cta_projects": "Ver proyectos",
    "hero.cta_contact": "Hablemos",
    "hero.cta_cv": "Descargar CV",
    "hero.status": "disponible para nuevas oportunidades",
    "hero.meta_location_label": "ubicación",
    "hero.meta_location_value": "Granada, España",
    "hero.meta_uptime_label": "en activo desde",
    "hero.meta_lang_label": "idiomas",
    "hero.meta_lang_value": "Español (nativo) · Inglés (C1)",

    "about.eyebrow": "// sobre mí",
    "about.title": "De redes a mundos virtuales",
    "about.body": "Técnico de sistemas y redes con formación adicional en desarrollo de videojuegos 3D. Me muevo con la misma soltura supervisando una red nacional de fibra que programando un proyecto en Unity o Unreal Engine. Honestidad, compañerismo y ganas de seguir aprendiendo, siempre. La misma disciplina que exige mantener una red sin caídas es la que aplico depurando un juego hasta que no falle.",
    "about.gh_label": "// actividad en GitHub",
    "about.gh_fallback": "No se ha podido cargar el gráfico de GitHub ahora mismo.",

    "skills.eyebrow": "// habilidades",
    "skills.title": "Lo que sé manejar",
    "skills.g1.title": "Redes & sistemas",
    "skills.g2.title": "Programación & web",
    "skills.g3.title": "Desarrollo de videojuegos",
    "skills.g3.item1": "Generalista 3D",
    "skills.g3.item2": "Edición de vídeo y audio",
    "skills.g4.title": "Ciberseguridad",
    "skills.g4.item1": "Red Team (nivel básico)",

    "journey.eyebrow": "// trayectoria",
    "journey.title": "Formación y experiencia",
    "journey.education_title": "Formación académica",
    "journey.experience_title": "Experiencia laboral",

    "journey.edu1.title": "3D, Juegos y Entornos Interactivos",
    "journey.edu1.sub": "Grado Superior (FP II)",
    "journey.edu1.desc": "Generalista 3D. Desarrollo de videojuegos en Unity y Unreal Engine. Montaje y edición de vídeo.",

    "journey.edu2.title": "Administración de Sistemas Informáticos en Red",
    "journey.edu2.sub": "Grado Superior (FP II)",
    "journey.edu2.desc": "Gestión de servidores Windows y Linux. Redes Cisco. Programación web y SQL.",

    "journey.edu3.title": "Desarrollo de Videojuegos con Unreal Engine 5",
    "journey.edu3.sub": "Curso · Impartido por la EOI",
    "journey.edu3.desc": "Formación generalista en Unreal Engine 5 y desarrollo individual de proyectos.",

    "journey.present_start": "2025",
    "journey.present": "actualidad",

    "journey.job1.title": "Técnico de Supervisión de Redes N1",
    "journey.job1.desc": "Supervisión de la red nacional de fibra y coaxial, resolución de incidencias, gestión de alarmas en equipos Nokia y Huawei, coordinación con técnicos de campo.",

    "journey.job2.title": "Prácticas en Unity",
    "journey.job2.org": "Fundación MEDAC",
    "journey.job2.desc": "Programación de una sala virtual de conferencias en C#, disposición de assets y configuración de sonido del proyecto.",

    "journey.job3.title": "Técnico y Soporte Informático",
    "journey.job3.desc": "Configuración de redes y telecomunicaciones, atención al cliente, instalación de redes locales y optimización de sistemas.",

    "journey.certs_title": "Otras certificaciones",
    "journey.cert1": "Desarrollo de aplicaciones web multiplataforma (AulaMentor)",
    "journey.cert2": "CompTIA Pentest+ (preparación)",
    "journey.cert3": "Curso de Ciberseguridad (OpenWebinars)",

    "projects.eyebrow": "// proyectos",
    "projects.title": "Cosas que estoy construyendo",
    "projects.lead": "Mi vuelta a la programación por gusto, fuera del trabajo. Esta sección crecerá con el tiempo.",
    "projects.status_progress": "en desarrollo",
    "projects.status_planned": "planeado",

    "projects.p1.title": "Infernal 8 Ball",
    "projects.p1.desc": "Un juego de billar para echar partidas en el tiempo libre, con salas multijugador y una tabla de puntuaciones para llevar la cuenta de quién manda.",
    "projects.p1.tag1": "Física 2D",
    "projects.p1.tag2": "Marcador online",
    "projects.p1.link": "Probar prototipo →",

    "projects.p2.title": "Visualizador y editor de música",
    "projects.p2.desc": "Una aplicación para visualizar audio en tiempo real y experimentar con edición de sonido. Proyecto personal para aprender procesamiento de audio desde cero.",
    "projects.p2.tag1": "Procesamiento de audio",
    "projects.p2.link": "Probar prototipo →",

    "projects.p3.title": "Vía Lab",
    "projects.p3.desc": "Mapa ferroviario de España: vías de OpenStreetMap, posiciones recientes de Renfe, limitaciones de Adif e itinerarios programados de las últimas 24 horas.",
    "projects.p3.tag1": "Datos abiertos",
    "projects.p3.link": "Abrir la app →",
    "projects.p3.shot1": "Vía Lab: mapa ferroviario de España",
    "projects.p3.shot2": "Vía Lab: vista de Madrid",
    "projects.p3.shot3": "Vía Lab: itinerarios programados",
    "projects.p3.shot4": "Vía Lab: detalle de un viaje",

    "projects.p4.title": "Onda Libre",
    "projects.p4.desc": "Radio en directo con estética neón: emisoras españolas, favoritas, filtros por zona y un reproductor que funciona entero en el navegador.",
    "projects.p4.tag1": "PWA",
    "projects.p4.link": "Abrir la app →",
    "projects.p4.shot1": "Onda Libre: pantalla de inicio",
    "projects.p4.shot2": "Onda Libre: catálogo de emisoras",
    "projects.p4.shot3": "Onda Libre: reproductor en directo",
    "projects.p4.shot4": "Onda Libre: emisoras de Granada",
    "projects.p4.shot5": "Onda Libre: tema claro",

    "projects.p5.title": "Editor de Vídeo",
    "projects.p5.desc": "Un editor de vídeo que funciona entero en el navegador: importa varios clips, recórtalos, añade rótulos de texto y filtros de color, y exporta un vídeo nuevo — nada se sube a ningún servidor.",
    "projects.p5.tag1": "Edición multiclip",
    "projects.p5.link": "Probar prototipo →",

    "contact.eyebrow": "// contacto",
    "contact.title": "Hablemos",
    "contact.lead": "¿Tienes una oportunidad, un proyecto o simplemente quieres saludar? Escríbeme.",
    "contact.location": "Granada, España",

    "footer.line": "construido con HTML, CSS y JS"
  },

  en: {
    "skip": "Skip to content",
    "brand.home": "AP, home",
    "nav.label": "Primary",
    "nav.open": "Open menu",
    "nav.close": "Close menu",
    "lang.toggle": "ES / EN, switch language",

    "nav.about": "About",
    "nav.skills": "Skills",
    "nav.journey": "Journey",
    "nav.projects": "Projects",
    "nav.contact": "Contact",

    "hero.eyebrow": "// network technician · game developer",
    "hero.tagline": "Always learning, with effort and camaraderie. Somewhere between fiber networks and game engines.",
    "hero.cta_projects": "View projects",
    "hero.cta_contact": "Let's talk",
    "hero.cta_cv": "Download CV",
    "hero.status": "open to new opportunities",
    "hero.meta_location_label": "location",
    "hero.meta_location_value": "Granada, Spain",
    "hero.meta_uptime_label": "active since",
    "hero.meta_lang_label": "languages",
    "hero.meta_lang_value": "Spanish (native) · English (C1)",

    "about.eyebrow": "// about me",
    "about.title": "From networks to virtual worlds",
    "about.body": "Systems and network technician with additional training in 3D game development. I move just as comfortably supervising a national fiber network as I do building a project in Unity or Unreal Engine. Honesty, camaraderie, and a constant drive to keep learning. The same discipline it takes to keep a network from going down is what I bring to debugging a game until it doesn't break.",
    "about.gh_label": "// GitHub activity",
    "about.gh_fallback": "Couldn't load the GitHub chart right now.",

    "skills.eyebrow": "// skills",
    "skills.title": "What I work with",
    "skills.g1.title": "Networking & systems",
    "skills.g2.title": "Programming & web",
    "skills.g3.title": "Game development",
    "skills.g3.item1": "3D generalist",
    "skills.g3.item2": "Video & audio editing",
    "skills.g4.title": "Cybersecurity",
    "skills.g4.item1": "Red Team (basic level)",

    "journey.eyebrow": "// journey",
    "journey.title": "Education & experience",
    "journey.education_title": "Education",
    "journey.experience_title": "Work experience",

    "journey.edu1.title": "3D, Games & Interactive Environments",
    "journey.edu1.sub": "Higher Vocational Diploma (FP II)",
    "journey.edu1.desc": "3D generalist. Game development in Unity and Unreal Engine. Video editing and post-production.",

    "journey.edu2.title": "Network Systems Administration",
    "journey.edu2.sub": "Higher Vocational Diploma (FP II)",
    "journey.edu2.desc": "Managing Windows and Linux servers. Cisco networking. Web programming and SQL.",

    "journey.edu3.title": "Game Development with Unreal Engine 5",
    "journey.edu3.sub": "Course · Taught by EOI",
    "journey.edu3.desc": "General training in Unreal Engine 5 and independent project development.",

    "journey.present_start": "2025",
    "journey.present": "present",

    "journey.job1.title": "Network Supervision Technician N1",
    "journey.job1.desc": "Supervising Vodafone's national fiber and coaxial network, resolving incidents, clearing alarms on Nokia and Huawei equipment, and coordinating with field technicians.",

    "journey.job2.title": "Unity Internship",
    "journey.job2.org": "MEDAC Foundation",
    "journey.job2.desc": "Built a virtual conference room in C#, handled asset placement, and configured the project's sound design.",

    "journey.job3.title": "IT Support Technician",
    "journey.job3.desc": "Configuring networks and telecommunications, customer service, local network installations, and system optimization.",

    "journey.certs_title": "Other certifications",
    "journey.cert1": "Multiplatform web app development (AulaMentor)",
    "journey.cert2": "CompTIA Pentest+ (preparation)",
    "journey.cert3": "Cybersecurity course (OpenWebinars)",

    "projects.eyebrow": "// projects",
    "projects.title": "Things I'm building",
    "projects.lead": "My way back into programming for fun, outside of work. This section will grow over time.",
    "projects.status_progress": "in progress",
    "projects.status_planned": "planned",

    "projects.p1.title": "Infernal 8 Ball",
    "projects.p1.desc": "A pool game for spare-time matches, with multiplayer rooms and a scoreboard to keep track of who's winning.",
    "projects.p1.tag1": "2D physics",
    "projects.p1.tag2": "Online scoreboard",
    "projects.p1.link": "Try the prototype →",

    "projects.p2.title": "Music visualizer & editor",
    "projects.p2.desc": "An app to visualize audio in real time and experiment with sound editing. A personal project to learn audio processing from scratch.",
    "projects.p2.tag1": "Audio processing",
    "projects.p2.link": "Try the prototype →",

    "projects.p3.title": "Vía Lab",
    "projects.p3.desc": "A railway map of Spain: OpenStreetMap tracks, recent Renfe positions, Adif speed restrictions, and scheduled itineraries from the last 24 hours.",
    "projects.p3.tag1": "Open data",
    "projects.p3.link": "Open the app →",
    "projects.p3.shot1": "Vía Lab: railway map of Spain",
    "projects.p3.shot2": "Vía Lab: Madrid view",
    "projects.p3.shot3": "Vía Lab: scheduled itineraries",
    "projects.p3.shot4": "Vía Lab: trip detail",

    "projects.p4.title": "Onda Libre",
    "projects.p4.desc": "Live radio with a neon look: Spanish stations, favourites, regional filters, and a player that runs entirely in the browser.",
    "projects.p4.tag1": "PWA",
    "projects.p4.link": "Open the app →",
    "projects.p4.shot1": "Onda Libre: home screen",
    "projects.p4.shot2": "Onda Libre: station catalogue",
    "projects.p4.shot3": "Onda Libre: live player",
    "projects.p4.shot4": "Onda Libre: Granada stations",
    "projects.p4.shot5": "Onda Libre: light theme",

    "projects.p5.title": "Video Editor",
    "projects.p5.desc": "A video editor that runs entirely in the browser: import multiple clips, trim them, add text overlays and color filters, and export a new video — nothing gets uploaded to any server.",
    "projects.p5.tag1": "Multi-clip editing",
    "projects.p5.link": "Try the prototype →",

    "contact.eyebrow": "// contact",
    "contact.title": "Let's talk",
    "contact.lead": "Got an opportunity, a project, or just want to say hi? Reach out.",
    "contact.location": "Granada, Spain",

    "footer.line": "built with HTML, CSS & JS"
  }
};

// =========================================================
// LANGUAGE TOGGLE
// =========================================================
function applyLang(lang) {
  document.documentElement.lang = lang;
  document.body.dataset.lang = lang;

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (translations[lang] && translations[lang][key]) {
      el.textContent = translations[lang][key];
    }
  });

  document.querySelectorAll("[data-i18n-aria-label]").forEach((el) => {
    const key = el.getAttribute("data-i18n-aria-label");
    if (translations[lang] && translations[lang][key]) {
      el.setAttribute("aria-label", translations[lang][key]);
    }
  });

  document.querySelectorAll("[data-i18n-alt]").forEach((el) => {
    const key = el.getAttribute("data-i18n-alt");
    if (translations[lang] && translations[lang][key]) {
      el.setAttribute("alt", translations[lang][key]);
    }
  });

  document.querySelectorAll("[data-lang-opt]").forEach((el) => {
    el.classList.toggle("active", el.getAttribute("data-lang-opt") === lang);
  });

  document.title = lang === "es"
    ? "Alejandro Provencio — Redes & Desarrollo"
    : "Alejandro Provencio — Networks & Development";
}

const langToggle = document.getElementById("lang-toggle");
langToggle.addEventListener("click", () => {
  const next = document.body.dataset.lang === "es" ? "en" : "es";
  applyLang(next);
  applyContrastLabel();
  applyBurgerLabel();
});

applyLang(document.body.dataset.lang || "es");

// =========================================================
// HIGH-CONTRAST MODE
// =========================================================
const contrastToggle = document.getElementById("contrast-toggle");
const contrastLabels = {
  es: { on: "Desactivar alto contraste", off: "Activar alto contraste" },
  en: { on: "Turn off high contrast", off: "Turn on high contrast" }
};

function applyContrastLabel() {
  const lang = document.body.dataset.lang || "es";
  const isHigh = document.body.dataset.contrast === "high";
  contrastToggle.setAttribute("aria-label", isHigh ? contrastLabels[lang].on : contrastLabels[lang].off);
  contrastToggle.setAttribute("aria-pressed", isHigh ? "true" : "false");
  contrastToggle.classList.toggle("active", isHigh);
}

function setContrast(mode) {
  document.body.dataset.contrast = mode;
  applyContrastLabel();
  try { localStorage.setItem("contrast", mode); } catch (e) {}
}

contrastToggle.addEventListener("click", () => {
  const next = document.body.dataset.contrast === "high" ? "normal" : "high";
  setContrast(next);
});

let savedContrast = "normal";
try { savedContrast = localStorage.getItem("contrast") || "normal"; } catch (e) {}
setContrast(savedContrast);

// =========================================================
// MODO CLARO
// =========================================================
const themeToggle = document.getElementById("theme-toggle");
const themeLabels = {
  es: { on: "Cambiar a modo oscuro", off: "Cambiar a modo claro" },
  en: { on: "Switch to dark mode", off: "Switch to light mode" }
};

function applyTheme(theme) {
  document.body.dataset.theme = theme;
  const lang = document.body.dataset.lang || "es";
  const isLight = theme === "light";
  themeToggle.setAttribute("aria-pressed", isLight ? "true" : "false");
  themeToggle.setAttribute("aria-label", isLight ? themeLabels[lang].on : themeLabels[lang].off);
  try { localStorage.setItem("theme", theme); } catch (e) {}
}

themeToggle.addEventListener("click", () => {
  const next = document.body.dataset.theme === "light" ? "dark" : "light";
  applyTheme(next);
});

let savedTheme = "dark";
try { savedTheme = localStorage.getItem("theme") || "dark"; } catch (e) {}
applyTheme(savedTheme);

// =========================================================
// MOBILE NAV
// =========================================================
const burger = document.getElementById("nav-burger");
const mainNav = document.getElementById("main-nav");
const mobileNavQuery = window.matchMedia("(max-width: 720px)");

function applyBurgerLabel() {
  const lang = document.body.dataset.lang || "es";
  const isOpen = burger.getAttribute("aria-expanded") === "true";
  const labels = translations[lang] || translations.es;
  burger.setAttribute("aria-label", isOpen ? labels["nav.close"] : labels["nav.open"]);
}

function setNavOpen(isOpen) {
  mainNav.classList.toggle("is-open", isOpen);
  burger.setAttribute("aria-expanded", isOpen ? "true" : "false");
  applyBurgerLabel();
  if (mobileNavQuery.matches) {
    mainNav.toggleAttribute("inert", !isOpen);
  } else {
    mainNav.removeAttribute("inert");
  }
}

burger.addEventListener("click", () => {
  setNavOpen(!mainNav.classList.contains("is-open"));
});

mainNav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => setNavOpen(false));
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && mainNav.classList.contains("is-open")) {
    setNavOpen(false);
    burger.focus();
  }
});

document.addEventListener("click", (event) => {
  if (!mainNav.classList.contains("is-open")) return;
  if (mainNav.contains(event.target) || burger.contains(event.target)) return;
  setNavOpen(false);
});

function syncNavInert() {
  if (mobileNavQuery.matches) {
    mainNav.toggleAttribute("inert", !mainNav.classList.contains("is-open"));
  } else {
    mainNav.removeAttribute("inert");
    if (mainNav.classList.contains("is-open")) setNavOpen(false);
  }
}

mobileNavQuery.addEventListener("change", syncNavInert);
syncNavInert();

// =========================================================
// SCROLL REVEAL
// =========================================================
const revealTargets = document.querySelectorAll(
  ".section, .project-card, .timeline-item"
);

if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  revealTargets.forEach((el) => el.classList.add("reveal"));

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

  revealTargets.forEach((el) => observer.observe(el));
}

// =========================================================
// PROJECT PREVIEW PAN
// =========================================================
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

document.querySelectorAll(".project-card-preview").forEach((card) => {
  const preview = card.querySelector(".project-preview");
  const track = card.querySelector(".project-preview-track");
  const shotCount = track ? track.children.length : 0;
  if (!preview || !track || shotCount < 2) return;

  let index = 0;
  let timer = null;

  function showShot(nextIndex) {
    index = nextIndex;
    const frame = preview.clientHeight || 220;
    track.style.transform = "translateY(" + (-index * frame) + "px)";
  }

  function stopPan() {
    if (timer) {
      clearInterval(timer);
      timer = null;
    }
    track.style.transition = "none";
    showShot(0);
    track.offsetHeight;
    track.style.transition = "";
  }

  function startPan(event) {
    // Let users browse screenshots on hover or focus even with reduced motion.
    // CSS removes the sliding transition in that case.
    const interactive = event && (event.type === "mouseenter" || event.type === "focusin");
    if ((reduceMotion.matches && !interactive) || timer) return;
    timer = setInterval(() => {
      showShot((index + 1) % shotCount);
    }, 1500);
  }

  card.addEventListener("mouseenter", startPan);
  card.addEventListener("mouseleave", stopPan);
  card.addEventListener("focusin", startPan);
  card.addEventListener("focusout", (event) => {
    if (!card.contains(event.relatedTarget) && !card.matches(":hover")) stopPan();
  });

  if (window.matchMedia("(hover: none)").matches) {
    const panObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) startPan();
        else stopPan();
      });
    }, { threshold: 0.45 });
    panObserver.observe(card);
  }
});

// =========================================================
// FOOTER YEAR
// =========================================================
document.getElementById("year").textContent = new Date().getFullYear();
