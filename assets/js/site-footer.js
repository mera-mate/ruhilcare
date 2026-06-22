/**
 * Ruhil Care — shared site footer (injected on every page)
 */
(function () {
 "use strict";

 const EXPLORE_LINKS = [
 { id: "home", label: "Home", file: "index.html" },
 { id: "about", label: "About Us", file: "about.html" },
 { id: "services", label: "Services", file: "services.html" },
 { id: "core-supports", label: "Core Supports", file: "core-supports.html" },
 { id: "ndis", label: "NDIS", file: "ndis.html" },
 { id: "blog", label: "Blog", file: "blog.html" },
 { id: "feedback", label: "Feedback", file: "feedback.html" },
 { id: "careers", label: "Careers", file: "careers.html" },
 { id: "register-interest", label: "Register Interest", file: "register-interest.html" },
 ];

 function getFooterContext() {
 const path = (window.location.pathname || "").replace(/\\/g, "/").toLowerCase();
 let file = path.split("/").pop() || "index.html";
 if (!file || !file.includes(".")) file = "index.html";

 let depth = 0;
 if (/\/pages\/(services|blog)\//.test(path)) depth = 2;
 else if (path.includes("/pages/")) depth = 1;

 const root = depth === 2 ? "../../" : depth === 1 ? "../" : "";
 const pages = depth === 2 ? "../" : depth === 1 ? "" : "pages/";

 return {
 file,
 assets: `${root}assets/`,
 home: `${root}index.html`,
 page: (name) => `${pages}${name}`,
 };
 }

 function renderExploreLinks(ctx) {
 return EXPLORE_LINKS.map(({ id, label, file }) => {
 const href = file === "index.html" ? ctx.home : ctx.page(file);
 const isActive = ctx.file === file || (ctx.file === "" && file === "index.html");
 const cls = isActive ? "text-accent" : "hover:text-accent";
 return `<li><a href="${href}" class="${cls}">${label}</a></li>`;
 }).join("\n ");
 }

 function renderSiteFooter() {
 const mount = document.getElementById("site-footer");
 if (!mount) return;

 const ctx = getFooterContext();

 mount.className = "site-footer bg-primary text-primary-foreground";
 mount.innerHTML = `
 <div class="container-prose py-12 sm:py-14 md:py-16">
 <div class="site-footer__grid">
 <div class="site-footer__brand">
 <a href="${ctx.home}" class="inline-flex items-center rounded-lg bg-white p-2">
 <img src="${ctx.assets}images/ruhil-logo.png" alt="Ruhil Care" class="h-14 w-auto object-contain sm:h-16 md:h-20">
 </a>
 <p class="mt-5 max-w-md text-sm leading-relaxed text-primary-foreground/80 sm:mt-6">
 Ruhil Care started with the vision of a space that is safe and accessible for people with special needs — so they have choice and control over the supports in their life.
 </p>
 <div class="mt-5 inline-flex items-center gap-3 rounded-2xl bg-white p-3 sm:mt-6 sm:gap-4">
 <img src="${ctx.assets}images/ndis-registered-provider.webp" alt="NDIS Registered Provider" class="h-14 w-auto object-contain sm:h-16">
 <span class="pr-1 text-xs font-semibold uppercase tracking-widest text-primary sm:pr-2">Registered<br>NDIS Provider</span>
 </div>
 </div>
 <div>
 <div class="text-xs uppercase tracking-widest text-primary-foreground/60">Explore</div>
 <ul class="mt-4 space-y-2 text-sm">
 ${renderExploreLinks(ctx)}
 </ul>
 </div>
 <div>
 <div class="text-xs uppercase tracking-widest text-primary-foreground/60">Contact</div>
 <ul class="mt-4 space-y-3 text-sm">
 <li class="flex gap-2"><i data-lucide="phone" class="mt-0.5 h-4 w-4 shrink-0 text-accent"></i> <a href="tel:1300011500" class="hover:text-accent">1300 011 500</a></li>
 <li class="flex gap-2"><i data-lucide="mail" class="mt-0.5 h-4 w-4 shrink-0 text-accent"></i> <a href="mailto:info@ruhilcare.com.au" class="hover:text-accent">info@ruhilcare.com.au</a></li>
 <li class="flex items-start gap-2"><i data-lucide="map-pin" class="mt-0.5 h-4 w-4 shrink-0 text-accent"></i><span class="min-w-0">225-231 Wallgrove Road, Cecil Park, NSW 2178</span></li>
 </ul>
 <div class="site-footer-social mt-5 flex gap-3">
 <a href="https://www.facebook.com/ruhilcare/" target="_blank" rel="noopener noreferrer" aria-label="Facebook" class="site-footer-social__link grid place-items-center rounded-full border border-primary-foreground/30 text-primary-foreground transition hover:border-accent hover:bg-primary-foreground/10 hover:text-accent">
 <svg aria-hidden="true" viewBox="0 0 24 24" class="fill-current"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
 </a>
 <a href="https://www.instagram.com/ruhil_care/" target="_blank" rel="noopener noreferrer" aria-label="Instagram" class="site-footer-social__link grid place-items-center rounded-full border border-primary-foreground/30 text-primary-foreground transition hover:border-accent hover:bg-primary-foreground/10 hover:text-accent">
 <svg aria-hidden="true" viewBox="0 0 24 24" class="fill-current"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z"/></svg>
 </a>
 <a href="https://www.linkedin.com/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" class="site-footer-social__link grid place-items-center rounded-full border border-primary-foreground/30 text-primary-foreground transition hover:border-accent hover:bg-primary-foreground/10 hover:text-accent">
 <svg aria-hidden="true" viewBox="0 0 24 24" class="fill-current"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 1 1 0-4.124 2.062 2.062 0 0 1 0 4.124zM7.114 20.452H3.56V9h3.554v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
 </a>
 </div>
 <div class="footer-newsletter">
 <div class="footer-newsletter__header">
 <h3 class="footer-newsletter__title">Newsletter</h3>
 <p class="footer-newsletter__desc">NDIS updates and care tips, delivered to your inbox.</p>
 </div>
 <form data-leads-newsletter class="footer-newsletter__form" novalidate>
 <div class="footer-newsletter__controls">
 <input type="email" name="email" required placeholder="Email address" aria-label="Email address" class="footer-newsletter__input">
 <button type="submit" class="footer-newsletter__btn">Subscribe</button>
 </div>
 <p data-newsletter-note class="footer-newsletter__note hidden"></p>
 </form>
 </div>
 </div>
 </div>
 </div>
 <div class="border-t border-primary-foreground/10">
 <div class="container-prose py-2 text-center text-xs text-primary-foreground/70">
 <div>© <span id="footer-year">${new Date().getFullYear()}</span> Ruhil Care. All rights reserved.</div>
 </div>
 </div>`;
 }

 window.RuhilSiteFooter = { renderSiteFooter, getFooterContext };
})();
