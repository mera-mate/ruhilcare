/**
 * Ruhil Care — shared vanilla JS (nav, a11y, scroll reveal, icons)
 */
(function () {
 "use strict";

 const STORAGE_KEY = "ruhil-a11y";
 const DEFAULT_A11Y = {
 fontScale: 1,
 spacing: 0,
 lineHeight: 0,
 toggles: {
 dyslexia: false,
 adhd: false,
 grayscale: false,
 dark: false,
 invert: false,
 links: false,
 bigCursor: false,
 stopMotion: false,
 hideImages: false,
 },
 reading: false,
 };

 function initIcons() {
 if (typeof lucide !== "undefined") lucide.createIcons();
 }

 /* ── Mobile nav ── */
 function setMobileNavOpen(open) {
 const toggle = document.getElementById("nav-toggle");
 const panel = document.getElementById("mobile-nav");
 const backdrop = document.getElementById("mobile-nav-backdrop");
 const header = document.getElementById("site-header");
 if (!toggle || !panel) return;

 panel.classList.toggle("hidden", !open);
 backdrop?.classList.toggle("hidden", !open);
 header?.classList.toggle("is-nav-open", open);
 toggle.setAttribute("aria-expanded", String(open));
 backdrop?.setAttribute("aria-hidden", String(!open));
 document.body.classList.toggle("nav-open", open);

 const icon = toggle.querySelector("[data-lucide]");
 if (icon) {
 icon.setAttribute("data-lucide", open ? "x" : "menu");
 initIcons();
 }
 }

 function initMobileNav() {
 const toggle = document.getElementById("nav-toggle");
 const panel = document.getElementById("mobile-nav");
 const backdrop = document.getElementById("mobile-nav-backdrop");
 if (!toggle || !panel) return;

 toggle.setAttribute("aria-controls", "mobile-nav");

 toggle.addEventListener("click", () => {
 const open = panel.classList.contains("hidden");
 setMobileNavOpen(open);
 });

 backdrop?.addEventListener("click", () => setMobileNavOpen(false));

 panel.querySelectorAll("a[href]").forEach((link) => {
 link.addEventListener("click", () => setMobileNavOpen(false));
 });

 document.addEventListener("keydown", (e) => {
 if (e.key === "Escape" && !panel.classList.contains("hidden")) {
 setMobileNavOpen(false);
 toggle.focus();
 }
 });

 panel.querySelectorAll("[data-mobile-dropdown-toggle]").forEach((btn) => {
 btn.addEventListener("click", () => {
 const key = btn.dataset.mobileDropdownToggle;
 const sub = document.getElementById(`mobile-sub-${key}`);
 if (!sub) return;
 const open = sub.classList.toggle("hidden") === false;
 btn.setAttribute("aria-expanded", String(open));
 btn.querySelector(".nav-chevron")?.classList.toggle("rotate-180", open);
 });
 });
 }

 /* ── Desktop dropdowns ── */
 function initDesktopDropdowns() {
 document.querySelectorAll("[data-nav-dropdown]").forEach((wrap) => {
 const key = wrap.dataset.navDropdown;
 const menu = wrap.querySelector(".nav-dropdown");
 const btn = wrap.querySelector("[data-dropdown-trigger]");
 if (!menu || !btn) return;

 let closeTimer;
 const open = () => {
 clearTimeout(closeTimer);
 document.querySelectorAll(".nav-dropdown.is-open").forEach((m) => {
 if (m !== menu) m.classList.remove("is-open");
 });
 menu.classList.add("is-open");
 btn.setAttribute("aria-expanded", "true");
 btn.querySelector(".nav-chevron")?.classList.add("rotate-180");
 };
 const scheduleClose = () => {
 closeTimer = setTimeout(() => {
 menu.classList.remove("is-open");
 btn.setAttribute("aria-expanded", "false");
 btn.querySelector(".nav-chevron")?.classList.remove("rotate-180");
 }, 120);
 };

 wrap.addEventListener("mouseenter", open);
 wrap.addEventListener("mouseleave", scheduleClose);
 btn.addEventListener("click", (e) => {
 e.preventDefault();
 menu.classList.contains("is-open") ? scheduleClose() : open();
 });
 });
 }

 /* ── Accessibility widget ── */
 function applyA11yState(state) {
 const root = document.documentElement;
 root.style.setProperty("--a11y-font-scale", String(state.fontScale));
 root.style.setProperty("--a11y-letter-spacing", `${state.spacing * 0.05}em`);
 root.style.setProperty("--a11y-line-height", String(1.4 + state.lineHeight * 0.25));

 const map = {
 dyslexia: "a11y-dyslexia",
 adhd: "a11y-adhd",
 grayscale: "a11y-grayscale",
 dark: "a11y-dark",
 invert: "a11y-invert",
 links: "a11y-links",
 bigCursor: "a11y-big-cursor",
 stopMotion: "a11y-stop-motion",
 hideImages: "a11y-hide-images",
 };
 Object.entries(map).forEach(([k, cls]) => {
 root.classList.toggle(cls, !!state.toggles[k]);
 });
 root.classList.toggle("a11y-active", state.fontScale !== 1 || state.spacing > 0 || state.lineHeight > 0);
 }

 function initA11yWidget() {
 const openBtn = document.getElementById("a11y-open");
 const dialog = document.getElementById("a11y-dialog");
 if (!openBtn || !dialog) return;

 let state = structuredClone(DEFAULT_A11Y);
 try {
 const raw = localStorage.getItem(STORAGE_KEY);
 if (raw) state = { ...DEFAULT_A11Y, ...JSON.parse(raw), toggles: { ...DEFAULT_A11Y.toggles, ...JSON.parse(raw).toggles } };
 } catch (_) {}

 const persist = () => {
 applyA11yState(state);
 try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch (_) {}
 dialog.querySelectorAll("[data-a11y-btn]").forEach((btn) => {
 const key = btn.dataset.a11yBtn;
 if (key === "bigger") btn.setAttribute("aria-pressed", String(state.fontScale > 1));
 else if (key === "smaller") btn.setAttribute("aria-pressed", String(state.fontScale < 1));
 else if (key === "spacing") btn.setAttribute("aria-pressed", String(state.spacing > 0));
 else if (key === "lineHeight") btn.setAttribute("aria-pressed", String(state.lineHeight > 0));
 else if (key === "readAloud") btn.setAttribute("aria-pressed", String(state.reading));
 else if (state.toggles[key] !== undefined) btn.setAttribute("aria-pressed", String(state.toggles[key]));
 });
 };

 const close = () => {
 dialog.classList.add("hidden");
 dialog.setAttribute("aria-hidden", "true");
 };
 const show = () => {
 dialog.classList.remove("hidden");
 dialog.setAttribute("aria-hidden", "false");
 };

 openBtn.addEventListener("click", show);
 dialog.querySelector("[data-a11y-close]")?.addEventListener("click", close);
 dialog.querySelector(".a11y-backdrop")?.addEventListener("click", close);
 dialog.querySelector("[data-a11y-reset]")?.addEventListener("click", () => {
 window.speechSynthesis?.cancel();
 state = structuredClone(DEFAULT_A11Y);
 persist();
 });

 dialog.querySelectorAll("[data-a11y-btn]").forEach((btn) => {
 btn.addEventListener("click", () => {
 const key = btn.dataset.a11yBtn;
 if (key === "bigger") state.fontScale = Math.min(1.6, +(state.fontScale + 0.1).toFixed(2));
 else if (key === "smaller") state.fontScale = Math.max(0.85, +(state.fontScale - 0.1).toFixed(2));
 else if (key === "spacing") state.spacing = (state.spacing + 1) % 4;
 else if (key === "lineHeight") state.lineHeight = (state.lineHeight + 1) % 4;
 else if (key === "readAloud") {
 if (state.reading) {
 window.speechSynthesis.cancel();
 state.reading = false;
 } else if ("speechSynthesis" in window) {
 const text = (document.querySelector("main")?.innerText || document.body.innerText).slice(0, 4000);
 const u = new SpeechSynthesisUtterance(text);
 u.onend = () => { state.reading = false; persist(); };
 window.speechSynthesis.cancel();
 window.speechSynthesis.speak(u);
 state.reading = true;
 }
 } else if (state.toggles[key] !== undefined) state.toggles[key] = !state.toggles[key];
 persist();
 });
 });

 document.addEventListener("keydown", (e) => {
 if (e.ctrlKey && e.key === "F2") { e.preventDefault(); dialog.classList.contains("hidden") ? show() : close(); }
 if (e.key === "Escape" && !dialog.classList.contains("hidden")) close();
 });

 persist();
 }

 /* ── Scroll reveal ── */
 function initScrollReveal() {
 if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
 if (document.documentElement.classList.contains("a11y-stop-motion")) return;

 const SELECTOR = "section, h2, h3, figure, article, .card-3d, .reveal-target, form, blockquote";
 const SKIP = new Set(["HEADER", "FOOTER", "NAV", "BUTTON", "A", "INPUT", "TEXTAREA", "LABEL"]);

 const observer = new IntersectionObserver(
 (entries) => {
 entries.forEach((entry) => {
 if (entry.isIntersecting) {
 entry.target.classList.add("reveal-in");
 observer.unobserve(entry.target);
 }
 });
 },
 { threshold: 0.08, rootMargin: "0px 0px -40px 0px" }
 );

 const scan = () => {
 const main = document.querySelector("main") || document.body;
 let idx = 0;
 main.querySelectorAll(SELECTOR).forEach((el) => {
 if (el.dataset.revealReady) return;
 if (SKIP.has(el.tagName)) return;
 if (el.closest("header, footer, nav, [data-no-reveal]")) return;
 if (el.getBoundingClientRect().height < 8) return;
 el.dataset.revealReady = "1";
 el.classList.add("reveal-init");
 const delay = Math.min((idx % 6) * 60, 320);
 if (delay) el.style.setProperty("--reveal-delay", `${delay}ms`);
 idx++;
 observer.observe(el);
 });
 };

 scan();
 document.querySelector("main")?.classList.add("page-transition-in");
 }

 function initFooterYear() {
 const el = document.getElementById("footer-year");
 if (el) el.textContent = String(new Date().getFullYear());
 }

 function initBackToTop() {
 const btn = document.getElementById("back-to-top");
 if (!btn) return;
 const toggle = () => btn.classList.toggle("is-visible", window.scrollY > 400);
 window.addEventListener("scroll", toggle, { passive: true });
 toggle();
 btn.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
 }

 function initJumpNavSpy() {
 const nav = document.querySelector(".services-jump-nav");
 if (!nav) return;

 const links = [...nav.querySelectorAll('a[href^="#"]')].filter((a) => {
 const id = a.getAttribute("href")?.slice(1);
 return id && document.getElementById(id);
 });
 if (!links.length) return;

 const sections = links.map((link) => ({
 link,
 el: document.getElementById(link.getAttribute("href").slice(1)),
 }));

 const setActive = (link) => {
 links.forEach((l) => l.classList.toggle("is-active", l === link));
 };

 const pickActive = () => {
 const offset = (document.getElementById("site-header")?.getBoundingClientRect().height || 80) + 96;
 let current = sections[0]?.link;
 for (const { link, el } of sections) {
 if (el.getBoundingClientRect().top - offset <= 0) current = link;
 }
 if (current) setActive(current);
 };

 links.forEach((link) => {
 link.addEventListener("click", () => setActive(link));
 });

 window.addEventListener("scroll", pickActive, { passive: true });
 pickActive();
 }

 function initAnchorNavigation() {
 const getHeaderOffset = () => {
 const header = document.getElementById("site-header");
 return header ? Math.ceil(header.getBoundingClientRect().height) + 8 : 92;
 };

 const scrollToHash = (hash, behavior) => {
 if (!hash || hash === "#") return false;
 const el = document.querySelector(hash);
 if (!el) return false;
 const top = el.getBoundingClientRect().top + window.scrollY - getHeaderOffset();
 window.scrollTo({ top: Math.max(0, top), behavior: behavior || "smooth" });
 return true;
 };

 if (window.location.hash) {
 window.setTimeout(() => scrollToHash(window.location.hash, "auto"), 50);
 }

 document.addEventListener("click", (e) => {
 const link = e.target.closest('a[href^="#"]');
 if (!link) return;
 const hash = link.getAttribute("href");
 if (!hash || hash === "#") return;
 if (!document.querySelector(hash)) return;
 e.preventDefault();
 history.pushState(null, "", hash);
 scrollToHash(hash);
 });
 }

 document.addEventListener("DOMContentLoaded", () => {
 window.RuhilSiteHeader?.renderSiteHeader();
 window.RuhilSiteFooter?.renderSiteFooter();
 window.RuhilSiteWidgets?.renderSiteWidgets();
 window.RuhilSiteLeads?.initNewsletterForms();
 initIcons();
 initMobileNav();
 initDesktopDropdowns();
 initA11yWidget();
 initScrollReveal();
 initFooterYear();
 initBackToTop();
 initJumpNavSpy();
 initAnchorNavigation();
 window.RuhilSiteSeo?.initSeo();
 });

 window.RuhilMain = {
 initIcons,
 initScrollReveal,
 CAROUSEL_AUTOPLAY_MS: 6000,
 shouldCarouselAutoplay,
 bindCarouselAutoplay,
 };
})();

function shouldCarouselAutoplay() {
 return (
 !window.matchMedia("(prefers-reduced-motion: reduce)").matches &&
 !document.documentElement.classList.contains("a11y-stop-motion")
 );
}

function bindCarouselAutoplay(root, tick, intervalMs) {
 var ms = intervalMs || 6000;
 if (!shouldCarouselAutoplay() || typeof tick !== "function") {
 return { stop: function () {}, start: function () {} };
 }
 var timer;
 var start = function () {
 clearInterval(timer);
 timer = setInterval(tick, ms);
 };
 var stop = function () {
 clearInterval(timer);
 };
 if (root) {
 root.addEventListener("mouseenter", stop);
 root.addEventListener("mouseleave", start);
 root.addEventListener("focusin", stop);
 root.addEventListener("focusout", start);
 }
 document.addEventListener("visibilitychange", function () {
 if (document.hidden) stop();
 else if (root && !root.matches(":hover")) start();
 });
 start();
 return { stop: stop, start: start };
}
