/* ============================================================
   SR INDUSTRIES — GSAP ANIMATIONS & CSS 3D TILT EFFECTS
============================================================ */
(function () {
  "use strict";

  const prefersReduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const isTouch = window.matchMedia("(pointer: coarse)").matches;

  // Interactive CSS 3D card tilt on desktop
  if (!prefersReduce && !isTouch) {
    document.addEventListener("mousemove", (e) => {
      const card = e.target.closest(".tilt-card");
      if (!card) return;
      const rect = card.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      card.style.transform = `perspective(900px) rotateX(${(-y * 7).toFixed(2)}deg) rotateY(${(x * 7).toFixed(2)}deg) translateY(-6px)`;
    });

    document.addEventListener(
      "mouseleave",
      (e) => {
        if (e.target && e.target.classList && e.target.classList.contains("tilt-card")) {
          e.target.style.transform = "";
        }
      },
      true
    );

    document.querySelectorAll(".tilt-card").forEach((card) => {
      card.addEventListener("mouseleave", () => {
        card.style.transform = "";
      });
    });
  }

  if (prefersReduce || typeof gsap === "undefined") {
    document.querySelectorAll("[data-animate]").forEach((el) => {
      el.classList.add("in-view");
    });
    return;
  }

  document.documentElement.classList.add("js-animated");
  if (typeof ScrollTrigger !== "undefined") {
    gsap.registerPlugin(ScrollTrigger);
  }

  // Hero text entrance
  const heroItems = document.querySelectorAll(".hero-slide.active > *");
  if (heroItems.length) {
    gsap.from(heroItems, {
      y: 28,
      opacity: 0,
      duration: 0.85,
      stagger: 0.12,
      ease: "power3.out",
      clearProps: "transform,opacity",
    });
  }

  // Section & element reveals
  document.querySelectorAll("[data-animate]").forEach((el) => {
    if (typeof ScrollTrigger !== "undefined") {
      gsap.fromTo(
        el,
        { y: 28, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.75,
          ease: "power3.out",
          clearProps: "transform",
          scrollTrigger: {
            trigger: el,
            start: "top 88%",
            once: true,
          },
        }
      );
    } else {
      el.classList.add("in-view");
    }
  });

  // Staggered grids
  if (typeof ScrollTrigger !== "undefined") {
    document.querySelectorAll("[data-stagger]").forEach((parent) => {
      if (!parent.children.length) return;
      gsap.from(parent.children, {
        y: 28,
        opacity: 0,
        duration: 0.65,
        stagger: 0.08,
        ease: "power2.out",
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: parent,
          start: "top 88%",
          once: true,
        },
      });
    });

    // Subtle parallax visuals
    document.querySelectorAll("[data-parallax]").forEach((el) => {
      gsap.to(el, {
        y: -36,
        ease: "none",
        scrollTrigger: {
          trigger: el,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      });
    });
  }
})();
