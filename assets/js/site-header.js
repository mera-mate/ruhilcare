/**
 * Ruhil Care — shared site header (injected on every page)
 */
(function () {
 "use strict";

 const MAIN_SERVICES = [
 { slug: "group-home-sil.html", label: "Group Home/ SIL", img: "group-home-exterior.jpg" },
 { slug: "center-base-day-program.html", label: "Center Based Day Program", img: "day-program-art.jpg" },
 { slug: "home-care-support.html", label: "Home Care Support", img: "domestic-cleaning.jpg" },
 { slug: "short-term-accommodation.html", label: "Short-Term Accommodation", img: "short-term-accommodation.jpg" },
 { slug: "community-participation.html", label: "Community Participation", img: "community.jpg" },
 { slug: "nursing.html", label: "Nursing", img: "nursing.jpg" },
 ];

 const CORE_SUPPORTS = [
 { slug: "ndis-life-skills.html", label: "NDIS Life Skills and Development" },
 { slug: "ndis-community-participation.html", label: "NDIS Community Participation" },
 { slug: "ndis-personal-care.html", label: "NDIS Personal Care" },
 { slug: "high-intensity-support.html", label: "High-Intensity Support" },
 ];

 const CORE_SLUGS = new Set(CORE_SUPPORTS.map((s) => s.slug));

 function getHeaderContext() {
 const path = (window.location.pathname || "").replace(/\\/g, "/").toLowerCase();
 let file = path.split("/").pop() || "index.html";
 if (!file || !file.includes(".")) file = "index.html";

 let depth = 0;
 if (/\/pages\/(services|blog)\//.test(path)) depth = 2;
 else if (path.includes("/pages/")) depth = 1;

 const root = depth === 2 ? "../../" : depth === 1 ? "../" : "";
 const pages = depth === 2 ? "../" : depth === 1 ? "" : "pages/";
 const services = depth === 2 ? "" : depth === 1 ? "services/" : "pages/services/";

 return {
 file,
 path,
 depth,
 root,
 pages,
 services,
 assets: `${root}assets/`,
 inServicesDir: depth === 2 && path.includes("/services/"),
 inBlogDir: depth === 2 && path.includes("/blog/"),
 page: (name) => `${pages}${name}`,
 service: (slug) => `${services}${slug}`,
 };
 }

 function linkClass(active, mobile) {
 if (mobile) {
 return active
 ? "rounded-md px-2 py-2 text-base bg-secondary text-accent"
 : "rounded-md px-2 py-2 text-base text-foreground/80";
 }
 return active
 ? "text-sm text-accent transition-colors"
 : "text-sm text-foreground/80 transition-colors hover:text-accent";
 }

 function desktopDropdownClass(active) {
 return `site-header__dropdown-btn flex items-center gap-1 ${linkClass(active)}`;
 }

 function getActiveSection(ctx) {
 const { file, inBlogDir, inServicesDir } = ctx;
 if (file === "index.html" && ctx.depth === 0) return "home";
 if (file === "about.html") return "about";
 if (file === "careers.html") return "careers";
 if (file === "register-interest.html") return "register";
 if (file === "services.html") return "services";
 if (file === "core-supports.html") return "core";
 if (file === "ndis.html") return "ndis";
 if (file === "price-guide.html") return "price-guide";
 if (file === "blog.html" || inBlogDir) return "blog";
 if (file === "feedback.html") return "feedback";
 if (inServicesDir && CORE_SLUGS.has(file)) return "core";
 if (inServicesDir) return "services";
 return null;
 }

 function renderServiceItem(ctx, item, mobile) {
 const href = ctx.service(item.slug);
 const active = ctx.file === item.slug;
 if (mobile) {
 return `<a href="${href}" class="nav-link flex items-center gap-3 rounded-lg px-2 py-2 text-sm ${active ? "is-active-nav" : "text-foreground/75 hover:bg-accent/10 hover:text-accent"}"${active ? ' aria-current="page"' : ""}>
 <img src="${ctx.assets}images/${item.img}" alt="" width="36" height="36" loading="lazy" class="h-9 w-9 shrink-0 rounded-md object-cover">
 <span class="leading-tight">${item.label}</span>
 </a>`;
 }
 return `<a href="${href}" class="nav-link group/item flex items-center gap-2.5 rounded-lg p-1.5 text-xs font-medium transition-all ${active ? "is-active-nav" : "text-foreground/80 hover:bg-accent/10 hover:text-accent"}"${active ? ' aria-current="page"' : ""}>
 <img src="${ctx.assets}images/${item.img}" alt="" width="32" height="32" loading="lazy" class="h-8 w-8 shrink-0 rounded-md object-cover ring-1 ring-border/40 transition-transform group-hover/item:scale-110 group-hover/item:ring-accent/40">
 <span class="leading-tight">${item.label}</span>
 </a>`;
 }

 function renderServicesDropdown(ctx, activeSection) {
 const active = activeSection === "services";
 const items = MAIN_SERVICES.map((item) => renderServiceItem(ctx, item, false)).join("\n ");
 return `<div class="relative" data-nav-dropdown="services">
 <button type="button" data-dropdown-trigger aria-expanded="false" aria-haspopup="menu" class="${desktopDropdownClass(active)}"${active ? ' aria-current="page"' : ""}>
 Services
 <i data-lucide="chevron-down" class="nav-chevron h-4 w-4 transition-transform"></i>
 </button>
 <div role="menu" class="nav-dropdown absolute left-1/2 top-full z-50 mt-3 w-[480px] -translate-x-1/2 overflow-hidden rounded-2xl border border-border/60 bg-background/95 p-2 shadow-2xl shadow-black/10 backdrop-blur-xl">
 <a href="${ctx.page("services.html")}" class="mb-1.5 flex items-center justify-between rounded-lg bg-gradient-to-r from-accent to-accent/80 px-3 py-2 text-xs font-semibold uppercase tracking-wider text-accent-foreground transition-transform hover:scale-[1.01]">
 <span>View all services</span><span>→</span>
 </a>
 <div class="grid grid-cols-2 gap-0.5">
 ${items}
 </div>
 </div>
 </div>`;
 }

 function renderCoreDropdown(ctx, activeSection) {
 const active = activeSection === "core";
 const items = CORE_SUPPORTS.map(({ slug, label }) => {
 const href = ctx.service(slug);
 const isActive = ctx.file === slug;
 return `<a href="${href}" class="nav-link rounded-lg px-3 py-2 text-sm ${isActive ? "is-active-nav" : "text-foreground/80 hover:bg-accent/10 hover:text-accent"}"${isActive ? ' aria-current="page"' : ""}>${label}</a>`;
 }).join("\n ");
 return `<div class="relative" data-nav-dropdown="core">
 <button type="button" data-dropdown-trigger aria-expanded="false" aria-haspopup="menu" class="${desktopDropdownClass(active)}"${active ? ' aria-current="page"' : ""}>
 Core Supports
 <i data-lucide="chevron-down" class="nav-chevron h-4 w-4 transition-transform"></i>
 </button>
 <div role="menu" class="nav-dropdown absolute left-1/2 top-full z-50 mt-3 w-[320px] -translate-x-1/2 rounded-2xl border border-border/60 bg-background p-3 shadow-card">
 <a href="${ctx.page("core-supports.html")}" class="mb-2 block rounded-lg bg-secondary/60 px-4 py-2 text-sm font-medium text-accent hover:bg-secondary">View all core supports →</a>
 <div class="flex flex-col">
 ${items}
 </div>
 </div>
 </div>`;
 }

 function renderMobileNav(ctx, activeSection, regHref) {
 const serviceItems = MAIN_SERVICES.map((item) => renderServiceItem(ctx, item, true)).join("\n ");
 const coreItems = CORE_SUPPORTS.map(({ slug, label }) => {
 const href = ctx.service(slug);
 const isActive = ctx.file === slug;
 return `<a href="${href}" class="nav-link rounded-md px-2 py-2 text-sm ${isActive ? "is-active-nav" : "text-foreground/75 hover:bg-accent/10 hover:text-accent"}"${isActive ? ' aria-current="page"' : ""}>${label}</a>`;
 }).join("\n ");

 const simpleLink = (id, label, href) => {
 const active = activeSection === id;
 return `<a href="${href}" class="${linkClass(active, true)}"${active ? ' aria-current="page"' : ""}>${label}</a>`;
 };

 return `<div id="mobile-nav-backdrop" class="mobile-nav-backdrop hidden lg:hidden" aria-hidden="true"></div>
 <div id="mobile-nav" class="mobile-nav-panel hidden border-t border-border bg-background lg:hidden" aria-label="Mobile navigation">
 <div class="mobile-nav-panel__inner container-prose flex flex-col gap-1 py-4">
 ${simpleLink("home", "Home", `${ctx.root}index.html`)}
 ${simpleLink("about", "About Us", ctx.page("about.html"))}
 <div class="flex flex-col">
 <div class="flex items-center">
 <a href="${ctx.page("services.html")}" class="nav-link flex-1 rounded-md px-3 py-2 text-base ${activeSection === "services" ? "is-active-nav" : "text-foreground/80 hover:text-accent hover:bg-accent/10"}"${activeSection === "services" ? ' aria-current="page"' : ""}>Services</a>
 <button type="button" data-mobile-dropdown-toggle="services" aria-label="Toggle Services" aria-expanded="false" class="rounded-md p-2 text-foreground/70">
 <i data-lucide="chevron-down" class="nav-chevron h-5 w-5 transition-transform"></i>
 </button>
 </div>
 <div id="mobile-sub-services" class="hidden ml-2 flex flex-col gap-1 border-l border-border/60 pl-3">
 ${serviceItems}
 </div>
 </div>
 <div class="flex flex-col">
 <div class="flex items-center">
 <a href="${ctx.page("core-supports.html")}" class="nav-link flex-1 rounded-md px-3 py-2 text-base ${activeSection === "core" ? "is-active-nav" : "text-foreground/80 hover:text-accent hover:bg-accent/10"}"${activeSection === "core" ? ' aria-current="page"' : ""}>Core Supports</a>
 <button type="button" data-mobile-dropdown-toggle="core" aria-label="Toggle Core Supports" aria-expanded="false" class="rounded-md p-2 text-foreground/70">
 <i data-lucide="chevron-down" class="nav-chevron h-5 w-5 transition-transform"></i>
 </button>
 </div>
 <div id="mobile-sub-core" class="hidden ml-2 flex flex-col gap-1 border-l border-border/60 pl-3">
 ${coreItems}
 </div>
 </div>
 ${simpleLink("ndis", "NDIS", ctx.page("ndis.html"))}
 ${simpleLink("feedback", "Feedback", ctx.page("feedback.html"))}
 <a href="${regHref}" class="mt-2 rounded-full bg-accent px-5 py-3 text-center text-sm font-medium text-accent-foreground">Register Interest</a>
 <a href="tel:1300011500" class="mt-2 text-center text-sm text-muted-foreground">Call 1300 011 500</a>
 </div>
 </div>`;
 }

 function registerHref(ctx) {
 if (document.getElementById("register-interest")) return "#register-interest";
 if (document.getElementById("register-interest-form")) return "#register-interest";
 return ctx.page("register-interest.html");
 }

 function renderSiteHeader() {
 const mount = document.getElementById("site-header");
 if (!mount) return;

 const ctx = getHeaderContext();
 const activeSection = getActiveSection(ctx);
 const regHref = registerHref(ctx);

 mount.className = "site-header sticky top-0 z-50 border-b border-border/60 bg-background/95 backdrop-blur";
 mount.innerHTML = `
 <div class="site-header__bar container-prose">
 <div class="site-header__brand">
 <a href="${ctx.root}index.html" class="site-header__logo-link">
 <img src="${ctx.assets}images/ruhil-logo.png" alt="Ruhil Care" class="site-header__logo">
 </a>
 <img src="${ctx.assets}images/ndis-registered-provider.webp" alt="NDIS Registered Provider" class="site-header__badge">
 </div>

 <nav class="site-header__nav" aria-label="Main navigation">
 <a href="${ctx.root}index.html" class="${linkClass(activeSection === "home")}"${activeSection === "home" ? ' aria-current="page"' : ""}>Home</a>
 <a href="${ctx.page("about.html")}" class="${linkClass(activeSection === "about")}"${activeSection === "about" ? ' aria-current="page"' : ""}>About Us</a>
 ${renderServicesDropdown(ctx, activeSection)}
 ${renderCoreDropdown(ctx, activeSection)}
 <a href="${ctx.page("ndis.html")}" class="${linkClass(activeSection === "ndis")}"${activeSection === "ndis" ? ' aria-current="page"' : ""}>NDIS</a>
 <a href="${ctx.page("feedback.html")}" class="${linkClass(activeSection === "feedback")}"${activeSection === "feedback" ? ' aria-current="page"' : ""}>Feedback</a>
 </nav>

 <div class="site-header__actions">
 <a href="tel:1300011500" class="site-header__phone">
 <i data-lucide="phone" class="h-4 w-4 shrink-0"></i><span>1300 011 500</span>
 </a>
 <a href="${regHref}" class="site-header__cta">Register Interest</a>
 </div>

 <button id="nav-toggle" type="button" class="site-header__toggle" aria-label="Toggle menu" aria-expanded="false" aria-controls="mobile-nav">
 <i data-lucide="menu" class="h-6 w-6 nav-menu-icon"></i>
 </button>
 </div>
 ${renderMobileNav(ctx, activeSection, regHref)}`;
 }

 window.RuhilSiteHeader = { renderSiteHeader, getHeaderContext };
})();
