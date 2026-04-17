/* ============================================================
   Sabor do Chef — Interações e Animações
   ============================================================ */

document.addEventListener("DOMContentLoaded", () => {
  /* ----- Loader ----- */
  const loader = document.getElementById("loader");
  window.addEventListener("load", () => {
    setTimeout(() => {
      loader.classList.add("hide");
      document.body.classList.add("loaded");
    }, 600);
  });
  // fallback
  setTimeout(() => {
    loader.classList.add("hide");
    document.body.classList.add("loaded");
  }, 1800);

  /* ----- Header scroll ----- */
  const header = document.getElementById("header");
  const onScroll = () => {
    if (window.scrollY > 40) header.classList.add("scrolled");
    else header.classList.remove("scrolled");
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ----- Hamburger ----- */
  const hamburger = document.getElementById("hamburger");
  const nav = document.getElementById("nav");
  hamburger.addEventListener("click", () => {
    hamburger.classList.toggle("open");
    nav.classList.toggle("open");
  });
  nav.querySelectorAll("a").forEach(a =>
    a.addEventListener("click", () => {
      hamburger.classList.remove("open");
      nav.classList.remove("open");
    })
  );

  /* ----- Cursor glow ----- */
  const glow = document.getElementById("cursorGlow");
  if (glow) {
    let mouseX = 0, mouseY = 0, curX = 0, curY = 0;
    document.addEventListener("mousemove", e => {
      mouseX = e.clientX; mouseY = e.clientY;
    });
    const animateGlow = () => {
      curX += (mouseX - curX) * 0.1;
      curY += (mouseY - curY) * 0.1;
      glow.style.transform = `translate(${curX}px, ${curY}px) translate(-50%, -50%)`;
      requestAnimationFrame(animateGlow);
    };
    animateGlow();
  }

  /* ----- Scroll reveal ----- */
  const revealEls = document.querySelectorAll(".reveal, .reveal-up");
  const io = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          io.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -60px 0px" }
  );
  revealEls.forEach(el => io.observe(el));

  /* ----- Stagger reveal for menu and gallery ----- */
  document.querySelectorAll(".menu-grid .dish, .gallery-grid .g-item, .features li").forEach((el, i) => {
    el.style.transitionDelay = `${i * 0.08}s`;
  });

  /* ----- Parallax hero background ----- */
  const heroBg = document.querySelector(".hero-bg");
  if (heroBg) {
    window.addEventListener("scroll", () => {
      const y = window.scrollY;
      if (y < window.innerHeight) {
        heroBg.style.transform = `scale(1.1) translateY(${y * 0.3}px)`;
      }
    }, { passive: true });
  }

  /* ----- Menu tabs filter ----- */
  const tabs = document.querySelectorAll(".tab");
  const dishes = document.querySelectorAll(".dish");
  tabs.forEach(tab => {
    tab.addEventListener("click", () => {
      tabs.forEach(t => t.classList.remove("active"));
      tab.classList.add("active");
      const cat = tab.dataset.cat;
      dishes.forEach(d => {
        if (cat === "todos" || d.dataset.cat === cat) {
          d.classList.remove("hidden");
        } else {
          d.classList.add("hidden");
        }
      });
    });
  });

  /* ----- Year ----- */
  document.getElementById("year").textContent = new Date().getFullYear();

  /* ----- Smooth anchor offset (compensating header) ----- */
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener("click", e => {
      const id = link.getAttribute("href");
      if (id.length > 1) {
        const target = document.querySelector(id);
        if (target) {
          e.preventDefault();
          const top = target.getBoundingClientRect().top + window.scrollY - 70;
          window.scrollTo({ top, behavior: "smooth" });
        }
      }
    });
  });
});
