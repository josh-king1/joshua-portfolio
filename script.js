/* =========================================================
   Joshua Akawe — Portfolio scripts (Vanilla JS, ES6+)
   ========================================================= */
(() => {
  "use strict";

  // ---------- Loader ----------
  const hideLoader = () => {
    const loader = document.querySelector(".loader");
    if (loader) setTimeout(() => loader.classList.add("hidden"), 300);
  };
  if (document.readyState === "complete") hideLoader();
  else window.addEventListener("load", hideLoader);

  // ---------- Year ----------
  const y = document.getElementById("year");
  if (y) y.textContent = new Date().getFullYear();

  // ---------- Sticky nav + scroll progress + section highlight ----------
  const nav = document.querySelector(".nav");
  const progress = document.querySelector(".scroll-progress");
  const toTop = document.querySelector(".to-top");
  const links = document.querySelectorAll(".nav-links a[href^='#']");
  const sections = [...links]
    .map((a) => document.querySelector(a.getAttribute("href")))
    .filter(Boolean);

  const onScroll = () => {
    const y = window.scrollY;
    nav?.classList.toggle("scrolled", y > 20);
    toTop?.classList.toggle("show", y > 500);

    const h = document.documentElement;
    const scrolled = (y / (h.scrollHeight - h.clientHeight)) * 100;
    if (progress) progress.style.width = scrolled + "%";

    // Active section
    const mid = y + window.innerHeight / 3;
    let currentId = null;
    for (const s of sections) {
      if (s.offsetTop <= mid) currentId = s.id;
    }
    links.forEach((a) => a.classList.toggle("active", a.getAttribute("href") === "#" + currentId));
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // ---------- Mobile nav ----------
  const hamburger = document.querySelector(".hamburger");
  const navLinks = document.querySelector(".nav-links");
  hamburger?.addEventListener("click", () => {
    hamburger.classList.toggle("open");
    navLinks.classList.toggle("open");
    const open = hamburger.classList.contains("open");
    hamburger.setAttribute("aria-expanded", String(open));
  });
  navLinks?.querySelectorAll("a").forEach((a) =>
    a.addEventListener("click", () => {
      hamburger?.classList.remove("open");
      navLinks.classList.remove("open");
    })
  );

  // ---------- Back to top ----------
  toTop?.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

  // ---------- Typing effect ----------
  const typedEl = document.querySelector(".typed");
  if (typedEl) {
    const words = ["Full Stack Developer", "AI Developer", "Cybersecurity Enthusiast", "Software Engineer"];
    let wi = 0, ci = 0, del = false;
    const tick = () => {
      const w = words[wi];
      typedEl.textContent = del ? w.slice(0, --ci) : w.slice(0, ++ci);
      let delay = del ? 45 : 90;
      if (!del && ci === w.length) { delay = 1600; del = true; }
      else if (del && ci === 0) { del = false; wi = (wi + 1) % words.length; delay = 300; }
      setTimeout(tick, delay);
    };
    tick();
  }

  // ---------- Particles ----------
  const particles = document.querySelector(".particles");
  if (particles) {
    for (let i = 0; i < 22; i++) {
      const p = document.createElement("span");
      p.className = "particle";
      p.style.left = Math.random() * 100 + "%";
      p.style.animationDuration = 8 + Math.random() * 14 + "s";
      p.style.animationDelay = -Math.random() * 20 + "s";
      p.style.opacity = String(0.15 + Math.random() * 0.35);
      p.style.width = p.style.height = 2 + Math.random() * 4 + "px";
      particles.appendChild(p);
    }
  }

  // ---------- Reveal on scroll ----------
  const revealTargets = document.querySelectorAll(".reveal");
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add("in");
          io.unobserve(e.target);
        }
      });
    },
    { threshold: 0.12 }
  );
  revealTargets.forEach((el) => io.observe(el));

  // ---------- Skill bars ----------
  const bars = document.querySelectorAll(".skill-bar-fill");
  const barIO = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          const v = e.target.getAttribute("data-value") || "0";
          e.target.style.width = v + "%";
          barIO.unobserve(e.target);
        }
      });
    },
    { threshold: 0.3 }
  );
  bars.forEach((b) => barIO.observe(b));

  // ---------- Counters ----------
  const counters = document.querySelectorAll("[data-count]");
  const cIO = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        const el = e.target;
        const target = parseInt(el.getAttribute("data-count"), 10);
        const dur = 1600;
        const start = performance.now();
        const step = (now) => {
          const t = Math.min(1, (now - start) / dur);
          const eased = 1 - Math.pow(1 - t, 3);
          el.textContent = Math.floor(target * eased).toLocaleString();
          if (t < 1) requestAnimationFrame(step);
          else el.textContent = target.toLocaleString();
        };
        requestAnimationFrame(step);
        cIO.unobserve(el);
      });
    },
    { threshold: 0.4 }
  );
  counters.forEach((c) => cIO.observe(c));

  // ---------- Project filter ----------
  const filterBtns = document.querySelectorAll(".filter-btn");
  const projectCards = document.querySelectorAll(".project-card");
  filterBtns.forEach((b) =>
    b.addEventListener("click", () => {
      filterBtns.forEach((x) => x.classList.remove("active"));
      b.classList.add("active");
      const f = b.dataset.filter;
      projectCards.forEach((c) => {
        const tags = (c.dataset.tags || "").split(",");
        const show = f === "all" || tags.includes(f);
        c.style.display = show ? "" : "none";
      });
    })
  );

  // ---------- Lightbox ----------
  const lb = document.querySelector(".lightbox");
  const lbImg = lb?.querySelector("img");
  document.querySelectorAll("[data-lightbox]").forEach((el) =>
    el.addEventListener("click", () => {
      if (!lb || !lbImg) return;
      lbImg.src = el.getAttribute("data-lightbox");
      lb.classList.add("open");
    })
  );
  lb?.addEventListener("click", (e) => {
    if (e.target === lb || e.target.closest(".lightbox-close")) lb.classList.remove("open");
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") lb?.classList.remove("open");
  });

  // ---------- Testimonials slider ----------
  const track = document.querySelector(".slides-track");
  const dots = document.querySelectorAll(".slider-dot");
  let slideIdx = 0;
  const go = (i) => {
    if (!track) return;
    slideIdx = (i + dots.length) % dots.length;
    track.style.transform = `translateX(-${slideIdx * 100}%)`;
    dots.forEach((d, j) => d.classList.toggle("active", j === slideIdx));
  };
  dots.forEach((d, i) => d.addEventListener("click", () => go(i)));
  if (track) setInterval(() => go(slideIdx + 1), 6000);

  // ---------- Ripple ----------
  document.querySelectorAll(".btn").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      const rect = btn.getBoundingClientRect();
      const r = document.createElement("span");
      const size = Math.max(rect.width, rect.height);
      r.className = "ripple";
      r.style.width = r.style.height = size + "px";
      r.style.left = e.clientX - rect.left - size / 2 + "px";
      r.style.top = e.clientY - rect.top - size / 2 + "px";
      btn.appendChild(r);
      setTimeout(() => r.remove(), 600);
    });
  });

  // ---------- Custom cursor (desktop) ----------
  if (window.matchMedia("(hover: hover) and (min-width: 901px)").matches) {
    const cur = document.createElement("div"); cur.className = "cursor";
    const dot = document.createElement("div"); dot.className = "cursor-dot";
    document.body.append(cur, dot);
    let mx = 0, my = 0, cx = 0, cy = 0;
    window.addEventListener("mousemove", (e) => {
      mx = e.clientX; my = e.clientY;
      dot.style.left = mx + "px"; dot.style.top = my + "px";
    });
    const loop = () => {
      cx += (mx - cx) * 0.18; cy += (my - cy) * 0.18;
      cur.style.left = cx + "px"; cur.style.top = cy + "px";
      requestAnimationFrame(loop);
    };
    loop();
    document.querySelectorAll("a, button, .project-card, .skill-card, .service-card").forEach((el) => {
      el.addEventListener("mouseenter", () => cur.classList.add("grow"));
      el.addEventListener("mouseleave", () => cur.classList.remove("grow"));
    });
  }

  // ---------- Contact form (FormSubmit AJAX) ----------
  const form = document.getElementById("contact-form");
  const success = document.querySelector(".form-success");
  form?.addEventListener("submit", async (e) => {
    e.preventDefault();
    const data = new FormData(form);
    try {
      const res = await fetch(form.action, { method: "POST", body: data, headers: { Accept: "application/json" } });
      if (res.ok) {
        form.reset();
        success?.classList.add("show");
        setTimeout(() => success?.classList.remove("show"), 6000);
      } else {
        alert("Something went wrong. Please email me directly at akawejoshua2020@gmail.com");
      }
    } catch {
      alert("Network error. Please email me directly at akawejoshua2020@gmail.com");
    }
  });

  // ---------- Fake contribution graph ----------
  const gh = document.querySelector(".gh-contrib");
  if (gh) {
    const shades = ["rgba(89,178,244,0.06)", "rgba(89,178,244,0.2)", "rgba(89,178,244,0.4)", "rgba(89,178,244,0.65)", "rgba(89,178,244,0.9)"];
    for (let i = 0; i < 30 * 7; i++) {
      const c = document.createElement("span");
      c.className = "gh-cell";
      c.style.background = shades[Math.floor(Math.random() * shades.length)];
      gh.appendChild(c);
    }
  }
})();
