/**
 * main.js  —  网站核心交互逻辑
 * ================================
 * 1. 语言切换 (i18n)
 * 2. 导航栏滚动效果
 * 3. 移动端菜单
 * 4. 滚动动画 (Intersection Observer)
 * 5. 子课题 Tab 切换
 * 6. BibTeX 复制
 * 7. 视频弹窗
 * 8. 粒子动画背景
 */

/* =====================================================
   STATE
   ===================================================== */
let currentLang = "zh";

/* =====================================================
   DOM READY
   ===================================================== */
document.addEventListener("DOMContentLoaded", () => {
  applyLanguage(currentLang);
  initNavbar();
  initMobileMenu();
  initScrollAnimations();
  initSubprojectTabs();
  initBibtex();
  initParticles();
  initSmoothScroll();
  initBackToTop();
});

/* =====================================================
   1. LANGUAGE SWITCH
   ===================================================== */
function toggleLanguage() {
  currentLang = currentLang === "zh" ? "en" : "zh";
  applyLanguage(currentLang);
}

function applyLanguage(lang) {
  const t = translations[lang];
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (t[key] !== undefined) {
      if (el.tagName === "INPUT" || el.tagName === "TEXTAREA") {
        el.placeholder = t[key];
      } else {
        el.innerHTML = t[key];
      }
    }
  });
  document.documentElement.lang = lang === "zh" ? "zh-CN" : "en";
}

/* =====================================================
   2. NAVBAR SCROLL EFFECT
   ===================================================== */
function initNavbar() {
  const nav = document.getElementById("navbar");
  let lastScroll = 0;
  window.addEventListener("scroll", () => {
    const st = window.pageYOffset;
    if (st > 80) {
      nav.classList.add("scrolled");
    } else {
      nav.classList.remove("scrolled");
    }
    // 向下滚动时隐藏导航栏（移动端友好）
    if (st > lastScroll && st > 400) {
      nav.classList.add("nav-hidden");
    } else {
      nav.classList.remove("nav-hidden");
    }
    lastScroll = st;
  });
}

/* =====================================================
   3. MOBILE MENU
   ===================================================== */
function initMobileMenu() {
  const toggle = document.getElementById("menu-toggle");
  const menu = document.getElementById("nav-links");
  if (!toggle) return;
  toggle.addEventListener("click", () => {
    menu.classList.toggle("active");
    toggle.classList.toggle("active");
  });
  // 点击链接后关闭菜单
  menu.querySelectorAll("a").forEach((a) => {
    a.addEventListener("click", () => {
      menu.classList.remove("active");
      toggle.classList.remove("active");
    });
  });
}

/* =====================================================
   4. SCROLL ANIMATIONS (Intersection Observer)
   ===================================================== */
function initScrollAnimations() {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
        }
      });
    },
    { threshold: 0.1, rootMargin: "0px 0px -50px 0px" }
  );
  document.querySelectorAll(".animate-on-scroll").forEach((el) => {
    observer.observe(el);
  });
}

/* =====================================================
   5. SUBPROJECT TABS
   ===================================================== */
function initSubprojectTabs() {
  const tabs = document.querySelectorAll(".sub-tab");
  const panels = document.querySelectorAll(".sub-panel");
  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      tabs.forEach((t) => t.classList.remove("active"));
      panels.forEach((p) => p.classList.remove("active"));
      tab.classList.add("active");
      const target = tab.getAttribute("data-target");
      document.getElementById(target).classList.add("active");
    });
  });
}

/* =====================================================
   6. BIBTEX COPY
   ===================================================== */
function initBibtex() {
  const btn = document.getElementById("copy-bibtex");
  if (!btn) return;
  btn.addEventListener("click", () => {
    const code = document.getElementById("bibtex-code");
    navigator.clipboard.writeText(code.innerText).then(() => {
      btn.textContent = "✓ Copied!";
      setTimeout(() => {
        btn.textContent = "Copy";
      }, 2000);
    });
  });
}

/* =====================================================
   7. SMOOTH SCROLL
   ===================================================== */
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach((a) => {
    a.addEventListener("click", (e) => {
      e.preventDefault();
      const target = document.querySelector(a.getAttribute("href"));
      if (target) {
        const offset = 80; // navbar height
        const top =
          target.getBoundingClientRect().top + window.pageYOffset - offset;
        window.scrollTo({ top, behavior: "smooth" });
      }
    });
  });
}

/* =====================================================
   8. BACK TO TOP
   ===================================================== */
function initBackToTop() {
  const btn = document.getElementById("back-to-top");
  if (!btn) return;
  window.addEventListener("scroll", () => {
    if (window.pageYOffset > 600) {
      btn.classList.add("show");
    } else {
      btn.classList.remove("show");
    }
  });
  btn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

/* =====================================================
   9. PARTICLE BACKGROUND (Canvas)
   ===================================================== */
function initParticles() {
  const canvas = document.getElementById("particle-canvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  let w, h, particles;

  function resize() {
    w = canvas.width = canvas.parentElement.offsetWidth;
    h = canvas.height = canvas.parentElement.offsetHeight;
  }

  function createParticles() {
    particles = [];
    const count = Math.floor((w * h) / 12000);
    for (let i = 0; i < count; i++) {
      particles.push({
        x: Math.random() * w,
        y: Math.random() * h,
        r: Math.random() * 1.5 + 0.5,
        dx: (Math.random() - 0.5) * 0.5,
        dy: (Math.random() - 0.5) * 0.5,
        opacity: Math.random() * 0.5 + 0.2,
      });
    }
  }

  function draw() {
    ctx.clearRect(0, 0, w, h);
    particles.forEach((p) => {
      p.x += p.dx;
      p.y += p.dy;
      if (p.x < 0) p.x = w;
      if (p.x > w) p.x = 0;
      if (p.y < 0) p.y = h;
      if (p.y > h) p.y = 0;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(99, 179, 237, ${p.opacity})`;
      ctx.fill();
    });
    // Draw connections
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 120) {
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.strokeStyle = `rgba(99, 179, 237, ${0.15 * (1 - dist / 120)})`;
          ctx.lineWidth = 0.5;
          ctx.stroke();
        }
      }
    }
    requestAnimationFrame(draw);
  }

  resize();
  createParticles();
  draw();
  window.addEventListener("resize", () => {
    resize();
    createParticles();
  });
}
