/* ==========================================================================
   Dharma Media — Site Behaviour
   ========================================================================== */

const ICONS = {
  film: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M7 4v16M17 4v16M3 9h4M3 15h4M17 9h4M17 15h4"/></svg>',
  bolt: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M13 2 4 14h6l-1 8 9-12h-6l1-8Z"/></svg>',
  sparkles: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v4M12 17v4M3 12h4M17 12h4M5.6 5.6l2.8 2.8M15.6 15.6l2.8 2.8M18.4 5.6l-2.8 2.8M8.4 15.6l-2.8 2.8"/><circle cx="12" cy="12" r="2.5"/></svg>',
  layers: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="m12 2 9 5-9 5-9-5 9-5Z"/><path d="m3 12 9 5 9-5M3 17l9 5 9-5"/></svg>',
  grid: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/></svg>',
  shield: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2 4 5v6c0 5 3.4 9 8 11 4.6-2 8-6 8-11V5l-8-3Z"/></svg>',
  youtube: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="5" width="20" height="14" rx="4"/><path d="m10 9 5 3-5 3V9Z" fill="currentColor" stroke="none"/></svg>',
  megaphone: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 11v2a2 2 0 0 0 2 2h1l3 6h2l-1-6h4l6 4V5l-6 4H6a2 2 0 0 0-2 2Z"/></svg>',
  whatsapp: '<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M12.04 2c-5.5 0-10 4.5-10 10 0 1.77.46 3.45 1.27 4.9L2 22l5.25-1.38A9.94 9.94 0 0 0 12.04 22c5.5 0 10-4.5 10-10s-4.5-10-10-10Zm5.86 14.2c-.24.68-1.4 1.32-1.94 1.4-.5.08-1.13.11-1.83-.12-.42-.13-.96-.32-1.65-.62-2.9-1.25-4.8-4.16-4.94-4.35-.14-.19-1.18-1.57-1.18-3s.75-2.13 1.02-2.42c.26-.3.58-.37.77-.37h.55c.18 0 .42-.02.65.5.24.55.8 1.9.87 2.04.07.14.12.3.02.49-.09.19-.14.3-.28.46-.14.16-.29.35-.42.47-.14.14-.28.29-.12.57.16.28.7 1.16 1.51 1.88 1.04.93 1.92 1.22 2.2 1.36.28.14.44.12.6-.07.16-.19.68-.79.87-1.06.18-.28.37-.23.61-.14.25.09 1.58.75 1.85.88.28.14.46.2.53.32.07.12.07.68-.17 1.36Z"/></svg>',
  instagram: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/></svg>',
  linkedin: '<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M4.98 3.5C3.34 3.5 2 4.84 2 6.48c0 1.63 1.34 2.98 2.98 2.98s2.98-1.35 2.98-2.98C7.96 4.84 6.62 3.5 4.98 3.5ZM2.4 21.5h5.16V8.98H2.4V21.5ZM9.98 8.98v12.52h5.13v-6.2c0-1.64.31-3.23 2.34-3.23 2 0 2.03 1.87 2.03 3.34v6.09H24.6v-6.86c0-4.46-2.38-6.53-5.56-6.53-2.56 0-3.71 1.41-4.35 2.4V8.98H9.98Z"/></svg>',
  mail: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="4" width="20" height="16" rx="3"/><path d="m3 6 9 6 9-6"/></svg>',
  phone: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.9v3a2 2 0 0 1-2.2 2A19.8 19.8 0 0 1 3.1 5.2 2 2 0 0 1 5.1 3h3a2 2 0 0 1 2 1.7c.1.9.3 1.8.6 2.7a2 2 0 0 1-.5 2.1L9 10.7a16 16 0 0 0 6 6l1.2-1.2a2 2 0 0 1 2.1-.5c.9.3 1.8.5 2.7.6a2 2 0 0 1 1.7 2Z"/></svg>',
  pin: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s7-6.2 7-12a7 7 0 1 0-14 0c0 5.8 7 12 7 12Z"/><circle cx="12" cy="10" r="2.5"/></svg>',
  arrowRight: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
  arrowLeft: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 12H5M11 6l-6 6 6 6"/></svg>',
  close: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m6 6 12 12M18 6 6 18"/></svg>',
  play: '<svg width="26" height="26" viewBox="0 0 24 24" fill="white"><path d="m8 5 12 7-12 7V5Z"/></svg>',
  playMini: '<svg width="16" height="16" viewBox="0 0 24 24" fill="white"><path d="m8 5 12 7-12 7V5Z"/></svg>',
  check: '<svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m5 13 4 4L19 7"/></svg>'
};

function icon(name) { return ICONS[name] || ""; }

/* -------------------------------------------------------------------------
   Navigation
   ------------------------------------------------------------------------- */

function initNav() {
  const nav = document.querySelector(".nav");
  if (!nav) return;
  const onScroll = () => {
    if (window.scrollY > 20) nav.classList.add("scrolled");
    else nav.classList.remove("scrolled");
  };
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  const toggle = document.querySelector(".nav-toggle");
  const mobileMenu = document.querySelector(".mobile-menu");
  if (toggle && mobileMenu) {
    toggle.addEventListener("click", () => {
      mobileMenu.classList.toggle("open");
      toggle.classList.toggle("active");
    });
    mobileMenu.querySelectorAll("a").forEach(a => {
      a.addEventListener("click", () => {
        mobileMenu.classList.remove("open");
        toggle.classList.remove("active");
      });
    });
  }
}

/* -------------------------------------------------------------------------
   Scroll reveal
   ------------------------------------------------------------------------- */

function initReveal() {
  const items = document.querySelectorAll(".reveal, .reveal-scale, .stagger");
  if (!("IntersectionObserver" in window)) {
    items.forEach(el => el.classList.add("in-view"));
    return;
  }
  const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("in-view");
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15, rootMargin: "0px 0px -60px 0px" });
  items.forEach(el => io.observe(el));

  document.querySelectorAll(".stagger").forEach(group => {
    Array.from(group.children).forEach((child, i) => child.style.setProperty("--i", i));
  });
}

/* -------------------------------------------------------------------------
   Animated counters
   ------------------------------------------------------------------------- */

function initCounters() {
  const els = document.querySelectorAll("[data-count]");
  if (!els.length) return;
  const animate = (el) => {
    const target = parseFloat(el.getAttribute("data-count"));
    const suffix = el.getAttribute("data-suffix") || "";
    const dur = 1600;
    const start = performance.now();
    const step = (now) => {
      const p = Math.min((now - start) / dur, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.round(target * eased) + suffix;
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };
  const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animate(entry.target);
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });
  els.forEach(el => io.observe(el));
}

/* -------------------------------------------------------------------------
   Renderers
   ------------------------------------------------------------------------- */

function renderClientLogos(containerId) {
  const el = document.getElementById(containerId);
  if (!el || typeof CLIENT_LOGOS === "undefined") return;
  el.innerHTML = CLIENT_LOGOS.map(name => `
    <div class="client-logo">
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="m12 2 9 5-9 5-9-5 9-5Z"/><path d="M3 12l9 5 9-5"/></svg>
      ${name}
    </div>`).join("");
}

function projectCardHTML(p) {
  return `
  <a class="project-card reveal" href="portfolio/case-study.html?slug=${p.slug}" data-category="${p.category}" style="--i:0">
    <div class="thumb" style="background:${GRADIENTS[p.category] || 'linear-gradient(135deg,#222,#000)'}"></div>
    <div class="shade"></div>
    <div class="play-mini">${icon('playMini')}</div>
    <div class="info">
      <span class="cat-tag">${p.category}</span>
      <h3>${p.title}</h3>
      <p>${p.client}</p>
    </div>
  </a>`;
}

function renderFeaturedProjects(containerId) {
  const el = document.getElementById(containerId);
  if (!el) return;
  const featured = PROJECTS.filter(p => p.featured).slice(0, 4);
  el.innerHTML = featured.map(projectCardHTML).join("");
}

function renderPortfolioGrid(containerId, filterBarId) {
  const el = document.getElementById(containerId);
  if (!el) return;
  el.innerHTML = PROJECTS.map(projectCardHTML).join("");

  const filterBar = document.getElementById(filterBarId);
  if (filterBar) {
    const cats = ["All", ...CATEGORIES];
    filterBar.innerHTML = cats.map((c, i) => `<button class="filter-btn ${i === 0 ? 'active' : ''}" data-filter="${c}">${c}</button>`).join("");
    filterBar.querySelectorAll(".filter-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        filterBar.querySelectorAll(".filter-btn").forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
        const f = btn.getAttribute("data-filter");
        el.querySelectorAll(".project-card").forEach(card => {
          const match = f === "All" || card.getAttribute("data-category") === f;
          card.classList.toggle("hidden", !match);
        });
      });
    });
  }
  initReveal();
}

function renderServices(containerId) {
  const el = document.getElementById(containerId);
  if (!el) return;
  el.innerHTML = SERVICES.map((s, i) => `
    <div class="service-card reveal" style="transition-delay:${(i % 4) * 70}ms">
      <div class="service-icon">${icon(s.icon)}</div>
      <h3>${s.title}</h3>
      <p>${s.desc}</p>
      <ul>${s.points.map(pt => `<li>${pt}</li>`).join("")}</ul>
    </div>`).join("");
}

function renderProcessSteps(containerId) {
  const el = document.getElementById(containerId);
  if (!el) return;
  el.innerHTML = PROCESS_STEPS.map((s, i) => `
    <div class="process-step reveal" style="transition-delay:${i * 90}ms">
      <div class="num-circle">${String(i + 1).padStart(2, "0")}</div>
      <h4>${s.title}</h4>
      <p>${s.desc}</p>
    </div>`).join("");
}

function renderStack(containerId) {
  const el = document.getElementById(containerId);
  if (!el) return;
  el.innerHTML = SOFTWARE_STACK.map(s => `
    <div class="stack-item reveal">
      <div class="stack-icon">${s.icon}</div>
      <span>${s.name}</span>
    </div>`).join("");
}

let testimonialIndex = 0;
function renderTestimonials(trackId, controlsId) {
  const track = document.getElementById(trackId);
  if (!track) return;
  track.innerHTML = TESTIMONIALS.map(t => `
    <div class="testimonial-card">
      <div class="stars">★★★★★</div>
      <p class="quote">"${t.quote}"</p>
      <div class="testimonial-person">
        <div class="avatar-ring" style="background:${t.color}">${t.initials}</div>
        <div>
          <div class="name">${t.name}</div>
          <div class="role">${t.role}</div>
        </div>
      </div>
    </div>`).join("");

  const controls = controlsId ? document.getElementById(controlsId) : null;
  if (controls) {
    controls.innerHTML = `<button class="slider-arrow" id="tPrev">${icon('arrowLeft')}</button><button class="slider-arrow" id="tNext">${icon('arrowRight')}</button>`;
    const perView = () => window.innerWidth <= 860 ? 1 : 3;
    const move = (dir) => {
      const max = TESTIMONIALS.length - perView();
      testimonialIndex = Math.max(0, Math.min(max, testimonialIndex + dir));
      const pct = (100 / perView()) * testimonialIndex;
      track.style.transform = `translateX(-${pct}%)`;
    };
    document.getElementById("tPrev").addEventListener("click", () => move(-1));
    document.getElementById("tNext").addEventListener("click", () => move(1));
  }
}

function renderFAQ(containerId) {
  const el = document.getElementById(containerId);
  if (!el) return;
  el.innerHTML = FAQS.map((f, i) => `
    <div class="faq-item reveal" data-i="${i}">
      <div class="faq-q"><span>${f.q}</span><span class="plus"></span></div>
      <div class="faq-a"><div class="faq-a-inner">${f.a}</div></div>
    </div>`).join("");

  el.querySelectorAll(".faq-item").forEach(item => {
    const q = item.querySelector(".faq-q");
    const a = item.querySelector(".faq-a");
    q.addEventListener("click", () => {
      const isOpen = item.classList.contains("open");
      el.querySelectorAll(".faq-item.open").forEach(open => {
        open.classList.remove("open");
        open.querySelector(".faq-a").style.maxHeight = null;
      });
      if (!isOpen) {
        item.classList.add("open");
        a.style.maxHeight = a.scrollHeight + "px";
      }
    });
  });
}

function renderStats(containerId) {
  const el = document.getElementById(containerId);
  if (!el) return;
  el.innerHTML = STATS.map(s => `
    <div>
      <div class="stat-num" data-count="${s.num}" data-suffix="${s.suffix}">0${s.suffix}</div>
      <div class="stat-label">${s.label}</div>
    </div>`).join("");
  initCounters();
}

/* -------------------------------------------------------------------------
   Lightbox
   ------------------------------------------------------------------------- */

function openLightbox(embedUrl) {
  let lb = document.getElementById("videoLightbox");
  if (!lb) {
    lb = document.createElement("div");
    lb.className = "lightbox";
    lb.id = "videoLightbox";
    lb.innerHTML = `<div class="lightbox-inner"><button class="lightbox-close" id="lbClose">${icon('close')}</button><div id="lbContent"></div></div>`;
    document.body.appendChild(lb);
    lb.addEventListener("click", (e) => { if (e.target === lb) closeLightbox(); });
    document.getElementById("lbClose").addEventListener("click", closeLightbox);
  }
  const content = document.getElementById("lbContent");
  if (embedUrl) {
    content.innerHTML = `<iframe src="${embedUrl}" allow="autoplay; fullscreen; picture-in-picture" allowfullscreen></iframe>`;
  } else {
    content.innerHTML = `
      <div style="width:100%;height:100%;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:16px;background:linear-gradient(135deg,#1a2440,#0a0a0c);color:#fff;text-align:center;padding:20px;">
        <div class="btn-play" style="pointer-events:none;">${icon('play')}</div>
        <p style="max-width:420px;font-size:14.5px;color:rgba(255,255,255,0.7);margin:0;">Video showcase placeholder — connect a Vimeo/YouTube embed URL here to play the real project video.</p>
      </div>`;
  }
  lb.classList.add("open");
  document.body.style.overflow = "hidden";
}

function closeLightbox() {
  const lb = document.getElementById("videoLightbox");
  if (!lb) return;
  lb.classList.remove("open");
  document.body.style.overflow = "";
  setTimeout(() => { document.getElementById("lbContent").innerHTML = ""; }, 400);
}

function initLightboxTriggers() {
  document.querySelectorAll("[data-lightbox]").forEach(trigger => {
    trigger.addEventListener("click", (e) => {
      e.preventDefault();
      openLightbox(trigger.getAttribute("data-lightbox"));
    });
  });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeLightbox(); });
}

/* -------------------------------------------------------------------------
   Before / After slider
   ------------------------------------------------------------------------- */

function initBeforeAfter() {
  document.querySelectorAll(".before-after").forEach(el => {
    const before = el.querySelector(".ba-before");
    const handle = el.querySelector(".ba-handle");
    let dragging = false;

    const setPos = (clientX) => {
      const rect = el.getBoundingClientRect();
      let pct = ((clientX - rect.left) / rect.width) * 100;
      pct = Math.max(0, Math.min(100, pct));
      before.style.clipPath = `inset(0 ${100 - pct}% 0 0)`;
      handle.style.left = pct + "%";
    };

    el.addEventListener("mousedown", (e) => { dragging = true; setPos(e.clientX); });
    window.addEventListener("mousemove", (e) => { if (dragging) setPos(e.clientX); });
    window.addEventListener("mouseup", () => dragging = false);
    el.addEventListener("touchstart", (e) => { dragging = true; setPos(e.touches[0].clientX); }, { passive: true });
    el.addEventListener("touchmove", (e) => { if (dragging) setPos(e.touches[0].clientX); }, { passive: true });
    window.addEventListener("touchend", () => dragging = false);
  });
}

/* -------------------------------------------------------------------------
   Contact form
   ------------------------------------------------------------------------- */

function initContactForm() {
  const form = document.getElementById("contactForm");
  if (!form) return;
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    form.style.display = "none";
    document.getElementById("formSuccess").classList.add("show");
  });
}

/* -------------------------------------------------------------------------
   Boot
   ------------------------------------------------------------------------- */

document.addEventListener("DOMContentLoaded", () => {
  initNav();
  initLightboxTriggers();
  initBeforeAfter();
  initContactForm();
  initReveal();
});
