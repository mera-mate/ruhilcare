/**
 * Home page — hero carousel, testimonials, core supports highlight, FAQ, contact form
 */
(function () {
 "use strict";

 const PHONE = "1300011500";

 /* ── Hero carousel ── */
 function initHeroCarousel() {
 const root = document.getElementById("hero-carousel");
 if (!root) return;

 const slides = root.querySelectorAll(".hero-slide");
 const content = document.getElementById("hero-content");
 const dots = root.querySelectorAll("[data-hero-dot]");
 const data = JSON.parse(root.dataset.slides || "[]");
 let current = 0;

 const renderContent = (i) => {
 const s = data[i];
 if (!content || !s) return;
 content.innerHTML = `
 <span class="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-3 py-1.5 text-[10px] sm:text-xs uppercase tracking-[0.18em] backdrop-blur">
 <span class="h-1.5 w-1.5 rounded-full bg-accent"></span> ${s.eyebrow}
 </span>
 <h1 class="mt-5 font-display text-4xl font-bold leading-[1.05] text-white sm:text-5xl md:text-6xl">
 <span class="text-white">${s.title}</span><br>
 <span class="italic text-accent">${s.titleAccent}</span>
 <span class="text-white"> ${s.titleEnd}</span>
 </h1>
 <p class="mt-5 max-w-xl text-base sm:text-lg text-white/90">${s.desc}</p>
 <div class="mt-7 flex flex-col sm:flex-row sm:flex-wrap gap-3">
 <a href="${s.ctaPrimaryHref}" class="inline-flex items-center justify-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-semibold text-accent-foreground shadow-card transition-transform hover:-translate-y-0.5">
 ${s.ctaPrimaryLabel} <i data-lucide="arrow-right" class="h-4 w-4"></i>
 </a>
 <a href="${s.ctaSecondaryHref}" class="inline-flex items-center justify-center gap-2 rounded-full border border-white/50 bg-black/30 px-6 py-3 text-sm font-medium text-white backdrop-blur hover:bg-black/45">
 ${s.ctaSecondaryLabel}
 </a>
 </div>
 <div class="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-white/85 hero-meta">
 <a href="tel:${PHONE}" class="inline-flex items-center gap-2 font-medium">
 <i data-lucide="phone" class="h-4 w-4"></i> 1300 011 500
 </a>
 <span>Cecil Park HQ</span>
 <span>Available 7 days</span>
 </div>`;
 content.classList.remove("animate-fade-up");
 void content.offsetWidth;
 content.classList.add("animate-fade-up");
 window.RuhilMain?.initIcons();
 };

 const goTo = (i) => {
 current = (i + slides.length) % slides.length;
 slides.forEach((el, idx) => {
 el.classList.toggle("is-active", idx === current);
 el.classList.toggle("opacity-100", idx === current);
 el.classList.toggle("opacity-0", idx !== current);
 el.setAttribute("aria-hidden", idx === current ? "false" : "true");
 });
 dots.forEach((d, idx) => {
 d.classList.toggle("w-10", idx === current);
 d.classList.toggle("bg-accent", idx === current);
 d.classList.toggle("w-2", idx !== current);
 d.classList.toggle("bg-white/50", idx !== current);
 });
 renderContent(current);
 };

 root.querySelector("[data-hero-prev]")?.addEventListener("click", () => goTo(current - 1));
 root.querySelector("[data-hero-next]")?.addEventListener("click", () => goTo(current + 1));
 dots.forEach((d) => d.addEventListener("click", () => goTo(Number(d.dataset.heroDot))));

 goTo(0);
 window.RuhilMain?.bindCarouselAutoplay(root, () => goTo(current + 1));
 }

 /* ── Testimonials carousel ── */
 function initTestimonials() {
 const track = document.getElementById("testimonials-track");
 const dotsRoot = document.getElementById("testimonial-dots");
 const slides = track ? track.querySelectorAll(".testimonial-slide") : [];
 if (!track || !slides.length) return;

 let current = 0;
 let perView = 1;
 const section = track.closest("section");

 const getPerView = () => (window.matchMedia("(min-width: 768px)").matches ? 2 : 1);
 const getPageCount = () => Math.ceil(slides.length / perView);

 const buildDots = () => {
 if (!dotsRoot) return;
 dotsRoot.innerHTML = "";
 const count = getPageCount();
 for (let i = 0; i < count; i++) {
 const btn = document.createElement("button");
 btn.type = "button";
 btn.className = "testimonial-nav__dot" + (i === current ? " is-active" : "");
 btn.dataset.tDot = String(i);
 btn.setAttribute("aria-label", "Go to testimonial " + (i + 1));
 btn.addEventListener("click", () => goTo(i));
 dotsRoot.appendChild(btn);
 }
 };

 const syncDots = () => {
 dotsRoot?.querySelectorAll("[data-t-dot]").forEach((d, idx) => {
 d.classList.toggle("is-active", idx === current);
 });
 };

 const goTo = (i) => {
 const pages = getPageCount();
 current = ((i % pages) + pages) % pages;
 track.style.transform = "translateX(-" + current * 100 + "%)";
 syncDots();
 };

 const onResize = () => {
 const nextPerView = getPerView();
 if (nextPerView !== perView) {
 perView = nextPerView;
 current = Math.min(current, getPageCount() - 1);
 buildDots();
 goTo(current);
 }
 };

 perView = getPerView();
 buildDots();
 goTo(0);
 window.RuhilMain?.bindCarouselAutoplay(section, () => goTo(current + 1));

 document.querySelector("[data-t-prev]")?.addEventListener("click", () => goTo(current - 1));
 document.querySelector("[data-t-next]")?.addEventListener("click", () => goTo(current + 1));

 window.addEventListener("resize", onResize, { passive: true });
 }

 /* ── Core supports highlight ── */
 function initCoreSupports() {
 const cards = document.querySelectorAll("[data-core-card]");
 if (!cards.length) return;

 const setActive = (idx) => {
 cards.forEach((card, i) => {
 const on = i === idx;
 card.classList.toggle("bg-accent", on);
 card.classList.toggle("text-accent-foreground", on);
 card.classList.toggle("bg-background", !on);
 card.querySelector("h3")?.classList.toggle("text-accent-foreground", on);
 card.querySelector("h3")?.classList.toggle("text-primary", !on);
 card.querySelector(".core-desc")?.classList.toggle("text-accent-foreground/90", on);
 card.querySelector(".core-desc")?.classList.toggle("text-foreground/65", !on);
 const link = card.querySelector(".core-link");
 if (link) {
 link.classList.toggle("bg-accent-foreground", on);
 link.classList.toggle("text-accent", on);
 link.classList.toggle("hover:bg-white", on);
 link.classList.toggle("bg-cream", !on);
 link.classList.toggle("text-primary", !on);
 link.classList.toggle("hover:bg-primary", !on);
 link.classList.toggle("hover:text-primary-foreground", !on);
 }
 });
 };

 cards.forEach((card, i) => {
 card.addEventListener("click", () => setActive(i));
 card.addEventListener("mouseenter", () => setActive(i));
 });
 setActive(1);
 }

 /* ── FAQ accordion (single open) ── */
 function initFaq() {
 const items = document.querySelectorAll(".faq-item");
 items.forEach((item) => {
 const trigger = item.querySelector(".faq-trigger");
 trigger?.addEventListener("click", () => {
 const wasOpen = item.classList.contains("is-open");
 items.forEach((i) => {
 i.classList.remove("is-open");
 i.querySelector(".faq-trigger")?.setAttribute("aria-expanded", "false");
 });
 if (!wasOpen) {
 item.classList.add("is-open");
 trigger.setAttribute("aria-expanded", "true");
 }
 });
 });
 }

 /* ── Contact form ── */
 function initContactForm() {
 const form = document.getElementById("contact-form");
 const msg = document.getElementById("contact-success");
 const submitBtn = form?.querySelector('button[type="submit"]');
 if (!form) return;

 form.addEventListener("submit", async (e) => {
 e.preventDefault();
 const fd = new FormData(form);
 const name = String(fd.get("name") || "").trim();
 const email = String(fd.get("email") || "").trim();
 const phone = String(fd.get("phone") || "").trim();
 const message = String(fd.get("message") || "").trim();

 if (!name || !email || !message) return;

 const subject = "Website contact — Ruhil Care";
 const mailtoBody = [
 `Name: ${name}`,
 `Email: ${email}`,
 `Phone: ${phone}`,
 "",
 "Message:",
 message,
 ].join("\n");

 const defaultBtnHtml = submitBtn?.innerHTML;
 if (submitBtn) {
 submitBtn.disabled = true;
 submitBtn.textContent = "Sending…";
 }

 const showSuccess = () => {
 form.reset();
 if (msg) {
 msg.classList.remove("hidden");
 setTimeout(() => msg.classList.add("hidden"), 8000);
 }
 if (submitBtn) {
 submitBtn.disabled = false;
 if (defaultBtnHtml) submitBtn.innerHTML = defaultBtnHtml;
 window.RuhilMain?.initIcons?.();
 }
 };

 const submit = window.RuhilSiteLeads?.submitLead;
 if (!submit) {
 window.location.href = window.RuhilSiteLeads?.getMailtoUrl
 ? window.RuhilSiteLeads.getMailtoUrl(subject, mailtoBody)
 : `mailto:info@ruhilcare.com.au?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(mailtoBody)}`;
 showSuccess();
 return;
 }

 try {
 await submit({
 subject,
 replyTo: email,
 fields: {
 lead_type: "Contact form",
 name,
 email,
 phone,
 message,
 },
 mailtoBody,
 });
 showSuccess();
 } catch (_) {
 if (submitBtn) {
 submitBtn.disabled = false;
 if (defaultBtnHtml) submitBtn.innerHTML = defaultBtnHtml;
 }
 alert("We couldn't send your message. Please call 1300 011 500 or email " + (window.RuhilSiteLeads?.getLeadsEmail?.() || "info@ruhilcare.com.au") + ".");
 }
 });
 }

 document.addEventListener("DOMContentLoaded", () => {
 initHeroCarousel();
 initTestimonials();
 initCoreSupports();
 initFaq();
 initContactForm();
 });
})();
