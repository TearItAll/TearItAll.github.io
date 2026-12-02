// ===== 語言切換 =====
const LANG_KEY = "portfolio-lang";

function getSavedLang() {
  try { return localStorage.getItem(LANG_KEY); } catch (e) { return null; }
}

function applyLang(lang) {
  const dict = translations[lang] || translations.en;
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const text = dict[el.dataset.i18n];
    if (text !== undefined) el.textContent = text;
  });
  document.documentElement.lang = lang === "zh" ? "zh-Hant" : "en";
  document.querySelectorAll(".lang-toggle [data-lang]").forEach((s) => {
    s.classList.toggle("active", s.dataset.lang === lang);
  });
  try { localStorage.setItem(LANG_KEY, lang); } catch (e) { /* 無痕模式時忽略 */ }
}

let currentLang = getSavedLang() === "zh" ? "zh" : "en"; // 預設英文
applyLang(currentLang);

document.getElementById("langToggle").addEventListener("click", () => {
  currentLang = currentLang === "en" ? "zh" : "en";
  applyLang(currentLang);
});

// ===== 手機版選單 =====
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
  const open = navLinks.classList.toggle("open");
  menuToggle.classList.toggle("open", open);
  menuToggle.setAttribute("aria-expanded", open);
});

navLinks.querySelectorAll("a").forEach((a) =>
  a.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuToggle.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  })
);

// ===== 捲動時導覽列加底線 =====
const nav = document.getElementById("nav");
window.addEventListener("scroll", () => {
  nav.classList.toggle("scrolled", window.scrollY > 10);
});

// ===== 區塊淡入 =====
const revealEls = document.querySelectorAll(".section-title, .about-grid, .card, .skill-group, .contact-links");
if ("IntersectionObserver" in window) {
  revealEls.forEach((el) => el.classList.add("reveal"));
  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealEls.forEach((el) => io.observe(el));
}

// ===== 頁尾年份 =====
document.getElementById("year").textContent = new Date().getFullYear();
