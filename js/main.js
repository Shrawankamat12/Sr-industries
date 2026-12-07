/* ============================================================
   SR INDUSTRIES — GLOBAL UI & CONFIG HYDRATION CONTROLLER
============================================================ */
(function () {
  "use strict";

  // ---------- LOADING SCREEN (fast, non-blocking) ----------
  function hideLoader() {
    const loader = document.getElementById("loader");
    if (!loader) return;
    loader.classList.add("hide");
    setTimeout(() => {
      if (loader.parentNode) loader.remove();
    }, 500);
  }

  if (document.readyState === "complete") {
    setTimeout(hideLoader, 200);
  } else {
    window.addEventListener("load", () => setTimeout(hideLoader, 220));
    setTimeout(hideLoader, 1600); // Safety cap so slow CDNs never block view
  }

  // ---------- HYDRATE CENTRAL COMPANY CONFIG ----------
  const cfg = window.COMPANY_CONFIG || {};

  document.querySelectorAll("[data-company-name]").forEach((el) => {
    el.textContent = cfg.name || "SR INDUSTRIES";
  });

  document.querySelectorAll("[data-company-address]").forEach((el) => {
    el.textContent = cfg.address || "";
  });

  document.querySelectorAll("[data-company-email]").forEach((el) => {
    const email = cfg.email || "";
    const isPlaceholder = email.startsWith("ADD_");
    const target = el.querySelector("span") || el;
    target.textContent = isPlaceholder ? "Email Enquiry" : email;
    if (el.tagName === "A") {
      el.href = isPlaceholder ? "contact.html" : `mailto:${email}`;
    }
  });

  document.querySelectorAll("[data-company-phone]").forEach((el) => {
    const phone = cfg.phone || "";
    const isPlaceholder = phone.startsWith("ADD_");
    const target = el.querySelector("span") || el;
    target.textContent = isPlaceholder ? "Call Us" : phone;
    if (el.tagName === "A") {
      el.href = isPlaceholder ? "contact.html" : `tel:${phone.replace(/[^\d+]/g, "")}`;
    }
  });

  document.querySelectorAll("[data-wa-link]").forEach((el) => {
    const msg =
      el.dataset.waMsg ||
      `Hello ${cfg.name || "SR INDUSTRIES"}, I would like to enquire about your lithium battery products.`;
    el.href =
      typeof window.getWhatsAppUrl === "function"
        ? window.getWhatsAppUrl(msg)
        : `https://wa.me/?text=${encodeURIComponent(msg)}`;
  });

  document.querySelectorAll("[data-map-embed]").forEach((iframe) => {
    if (cfg.mapEmbedUrl) iframe.src = cfg.mapEmbedUrl;
  });

  document.querySelectorAll("[data-social]").forEach((el) => {
    const net = el.dataset.social;
    if (cfg.social && cfg.social[net]) el.href = cfg.social[net];
  });

  // ---------- LUCIDE ICONS ----------
  if (window.lucide && typeof window.lucide.createIcons === "function") {
    window.lucide.createIcons();
  }

  // ---------- NAVBAR SCROLL & DROPDOWNS ----------
  const nav = document.querySelector(".navbar");
  if (nav) {
    const updateNav = () => nav.classList.toggle("scrolled", window.scrollY > 36);
    updateNav();
    window.addEventListener("scroll", updateNav, { passive: true });
  }

  const toggle = document.querySelector(".nav-toggle");
  const menu = document.querySelector(".nav-menu");
  if (toggle && menu) {
    toggle.addEventListener("click", () => {
      const open = menu.classList.toggle("open");
      toggle.classList.toggle("active", open);
      toggle.setAttribute("aria-expanded", String(open));
      document.body.classList.toggle("nav-open", open);
    });

    menu.querySelectorAll("a:not(.dropdown-toggle)").forEach((link) => {
      link.addEventListener("click", () => {
        toggle.classList.remove("active");
        toggle.setAttribute("aria-expanded", "false");
        menu.classList.remove("open");
        document.body.classList.remove("nav-open");
      });
    });
  }

  document.querySelectorAll(".has-dropdown > .nav-link").forEach((trigger) => {
    trigger.addEventListener("click", (e) => {
      if (window.innerWidth <= 1080) {
        e.preventDefault();
        trigger.closest(".has-dropdown").classList.toggle("open");
      }
    });
  });

  // ---------- QUICK SEARCH MODAL ----------
  const searchOverlay = document.getElementById("search-overlay");
  const searchOpenBtns = document.querySelectorAll("[data-open-search]");
  const searchCloseBtn = document.getElementById("search-close");
  const searchInput = document.getElementById("global-search-input");
  const searchResults = document.getElementById("global-search-results");

  function renderGlobalSearch(query) {
    if (!searchResults || !window.PRODUCTS) return;
    const q = (query || "").trim().toLowerCase();
    const matches = window.PRODUCTS.filter(
      (p) =>
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.voltage.toLowerCase().includes(q) ||
        p.chemistry.toLowerCase().includes(q)
    ).slice(0, 6);

    if (!matches.length) {
      searchResults.innerHTML =
        '<p style="color:var(--muted);padding:10px">No matching products found. <a href="custom-solutions.html" style="color:var(--electric);font-weight:600">Request Custom Battery</a></p>';
      return;
    }

    searchResults.innerHTML = matches
      .map(
        (p) => `
      <a class="search-result-item" href="product-details.html?id=${encodeURIComponent(p.id)}">
        <div>
          <strong style="color:var(--dark-navy);display:block;font-size:0.95rem">${p.name}</strong>
          <span style="color:var(--muted);font-size:0.8rem">${p.category} · ${p.voltage} · ${p.capacity}</span>
        </div>
        <span style="color:var(--electric);font-weight:600;font-size:0.84rem">View →</span>
      </a>`
      )
      .join("");
  }

  if (searchOverlay) {
    searchOpenBtns.forEach((btn) =>
      btn.addEventListener("click", () => {
        searchOverlay.classList.add("open");
        document.body.classList.add("modal-open");
        renderGlobalSearch(searchInput ? searchInput.value : "");
        if (searchInput) setTimeout(() => searchInput.focus(), 60);
      })
    );

    const closeSearch = () => {
      searchOverlay.classList.remove("open");
      document.body.classList.remove("modal-open");
    };

    if (searchCloseBtn) searchCloseBtn.addEventListener("click", closeSearch);
    searchOverlay.addEventListener("click", (e) => {
      if (e.target === searchOverlay) closeSearch();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && searchOverlay.classList.contains("open")) closeSearch();
    });

    if (searchInput) {
      searchInput.addEventListener("input", () => renderGlobalSearch(searchInput.value));
      searchInput.addEventListener("keydown", (e) => {
        if (e.key === "Enter" && searchInput.value.trim()) {
          window.location.href = `products.html?search=${encodeURIComponent(searchInput.value.trim())}`;
        }
      });
    }
  }

  // ---------- HERO SLIDER (3 SLIDES) ----------
  const slides = document.querySelectorAll(".hero-slide");
  const dots = document.querySelectorAll(".slider-dot");
  const heroArts = document.querySelectorAll(".hero-banner-art");
  const prevBtn = document.getElementById("hero-prev");
  const nextBtn = document.getElementById("hero-next");
  if (slides.length) {
    let activeSlide = 0;
    const prefersReduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let timer = null;

    function goToSlide(idx) {
      activeSlide = (idx + slides.length) % slides.length;
      slides.forEach((s, i) => s.classList.toggle("active", i === activeSlide));
      dots.forEach((d, i) => d.classList.toggle("active", i === activeSlide));
      heroArts.forEach((a, i) => a.classList.toggle("active", i === activeSlide));
      if (typeof window.setHero3DSlide === "function") {
        window.setHero3DSlide(activeSlide);
      }
    }

    dots.forEach((dot, i) => dot.addEventListener("click", () => goToSlide(i)));
    if (prevBtn) prevBtn.addEventListener("click", () => goToSlide(activeSlide - 1));
    if (nextBtn) nextBtn.addEventListener("click", () => goToSlide(activeSlide + 1));

    if (!prefersReduce) {
      timer = setInterval(() => goToSlide(activeSlide + 1), 6500);
      const heroEl = document.querySelector(".hero-banner");
      if (heroEl) {
        heroEl.addEventListener("mouseenter", () => clearInterval(timer));
        heroEl.addEventListener("mouseleave", () => {
          clearInterval(timer);
          timer = setInterval(() => goToSlide(activeSlide + 1), 6500);
        });
      }
    }
  }

  // ---------- SCROLL PROGRESS & BACK TO TOP ----------
  const progress = document.querySelector(".scroll-progress");
  const backToTop = document.querySelector(".back-to-top");
  window.addEventListener(
    "scroll",
    () => {
      if (progress) {
        const h = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        progress.style.width = (h > 0 ? (window.scrollY / h) * 100 : 0).toFixed(2) + "%";
      }
      if (backToTop) {
        backToTop.classList.toggle("visible", window.scrollY > 380);
      }
    },
    { passive: true }
  );

  if (backToTop) {
    backToTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
  }

  // ---------- FAQ ACCORDION ----------
  document.querySelectorAll(".faq-item").forEach((item) => {
    const head = item.querySelector(".faq-question");
    if (!head) return;
    head.addEventListener("click", () => {
      const isOpen = item.classList.contains("active");
      const list = item.closest(".faq-list");
      if (list) {
        list.querySelectorAll(".faq-item").forEach((other) => {
          other.classList.remove("active");
          const btn = other.querySelector(".faq-question");
          if (btn) btn.setAttribute("aria-expanded", "false");
        });
      }
      if (!isOpen) {
        item.classList.add("active");
        head.setAttribute("aria-expanded", "true");
      }
    });
  });

  // ---------- GALLERY LIGHTBOX ----------
  const lightbox = document.querySelector(".lightbox");
  if (lightbox) {
    const lbImg = lightbox.querySelector("img");
    const lbCap = lightbox.querySelector(".lightbox-caption");
    const closeLb = () => lightbox.classList.remove("open");

    document.addEventListener("click", (e) => {
      const trigger = e.target.closest("[data-lightbox]");
      if (trigger) {
        if (lbImg) lbImg.src = trigger.dataset.lightbox;
        if (lbCap) lbCap.textContent = trigger.dataset.caption || "";
        lightbox.classList.add("open");
      } else if (e.target === lightbox || e.target.closest(".lightbox-close")) {
        closeLb();
      }
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && lightbox.classList.contains("open")) closeLb();
    });
  }

  // ---------- FOOTER YEAR ----------
  document.querySelectorAll("[data-year]").forEach((el) => {
    el.textContent = new Date().getFullYear();
  });
})();
