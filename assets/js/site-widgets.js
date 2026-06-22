/**
 * Ruhil Care — shared floating widgets (accessibility, get in touch, back to top)
 */
(function () {
 "use strict";

 function getWidgetContext() {
 const path = (window.location.pathname || "").replace(/\\/g, "/").toLowerCase();
 let depth = 0;
 if (/\/pages\/(services|blog)\//.test(path)) depth = 2;
 else if (path.includes("/pages/")) depth = 1;

 const pages = depth === 2 ? "../" : depth === 1 ? "" : "pages/";
 return { depth, pages };
 }

 function contactHref() {
 if (document.getElementById("register-interest") || document.getElementById("register-interest-form")) {
 return "#register-interest";
 }
 const ctx = getWidgetContext();
 return `${ctx.pages}register-interest.html`;
 }

 function renderA11yDialog() {
 return `
 <div id="a11y-dialog" class="hidden fixed inset-0 z-[70]" role="dialog" aria-modal="true" aria-label="Accessibility menu" aria-hidden="true">
 <div class="a11y-backdrop absolute inset-0 bg-black/30"></div>
 <div class="absolute bottom-5 right-5 w-[22rem] max-w-[calc(100vw-1.5rem)] overflow-hidden rounded-2xl border border-border bg-white shadow-2xl">
 <div class="flex items-center justify-between gap-2 bg-gradient-to-r from-primary to-accent px-4 py-3 text-white">
 <div class="flex items-center gap-2">
 <i data-lucide="accessibility" class="h-5 w-5"></i>
 <span class="font-semibold">Accessibility</span>
 <span class="ml-1 rounded-md bg-white/15 px-2 py-0.5 text-[10px] font-medium tracking-wider">CTRL+F2</span>
 </div>
 <div class="flex items-center gap-1">
 <button type="button" data-a11y-reset aria-label="Reset accessibility settings" class="grid h-8 w-8 place-items-center rounded-md hover:bg-white/15">
 <i data-lucide="rotate-ccw" class="h-4 w-4"></i>
 </button>
 <button type="button" data-a11y-close aria-label="Close accessibility menu" class="grid h-8 w-8 place-items-center rounded-md hover:bg-white/15">
 <i data-lucide="x" class="h-4 w-4"></i>
 </button>
 </div>
 </div>
 <div class="max-h-[60vh] overflow-y-auto p-3">
 <div class="grid grid-cols-3 gap-2">
 <button type="button" data-a11y-btn="bigger" aria-pressed="false" class="flex aspect-square flex-col items-center justify-center gap-1.5 rounded-xl border border-border bg-white p-2 text-center text-[11px] font-medium text-foreground hover:border-accent/40 hover:bg-accent/5">
 <i data-lucide="a-arrow-up" class="h-5 w-5"></i><span class="leading-tight">Bigger Text</span>
 </button>
 <button type="button" data-a11y-btn="smaller" aria-pressed="false" class="flex aspect-square flex-col items-center justify-center gap-1.5 rounded-xl border border-border bg-white p-2 text-center text-[11px] font-medium text-foreground hover:border-accent/40 hover:bg-accent/5">
 <i data-lucide="a-arrow-down" class="h-5 w-5"></i><span class="leading-tight">Smaller Text</span>
 </button>
 <button type="button" data-a11y-btn="spacing" aria-pressed="false" class="flex aspect-square flex-col items-center justify-center gap-1.5 rounded-xl border border-border bg-white p-2 text-center text-[11px] font-medium text-foreground hover:border-accent/40 hover:bg-accent/5">
 <i data-lucide="type" class="h-5 w-5"></i><span class="leading-tight">Text Spacing</span>
 </button>
 <button type="button" data-a11y-btn="lineHeight" aria-pressed="false" class="flex aspect-square flex-col items-center justify-center gap-1.5 rounded-xl border border-border bg-white p-2 text-center text-[11px] font-medium text-foreground hover:border-accent/40 hover:bg-accent/5">
 <i data-lucide="align-justify" class="h-5 w-5"></i><span class="leading-tight">Line Height</span>
 </button>
 <button type="button" data-a11y-btn="dyslexia" aria-pressed="false" class="flex aspect-square flex-col items-center justify-center gap-1.5 rounded-xl border border-border bg-white p-2 text-center text-[11px] font-medium text-foreground hover:border-accent/40 hover:bg-accent/5">
 <i data-lucide="brain" class="h-5 w-5"></i><span class="leading-tight">Dyslexia</span>
 </button>
 <button type="button" data-a11y-btn="adhd" aria-pressed="false" class="flex aspect-square flex-col items-center justify-center gap-1.5 rounded-xl border border-border bg-white p-2 text-center text-[11px] font-medium text-foreground hover:border-accent/40 hover:bg-accent/5">
 <i data-lucide="focus" class="h-5 w-5"></i><span class="leading-tight">ADHD Mode</span>
 </button>
 <button type="button" data-a11y-btn="grayscale" aria-pressed="false" class="flex aspect-square flex-col items-center justify-center gap-1.5 rounded-xl border border-border bg-white p-2 text-center text-[11px] font-medium text-foreground hover:border-accent/40 hover:bg-accent/5">
 <i data-lucide="droplet" class="h-5 w-5"></i><span class="leading-tight">Grayscale</span>
 </button>
 <button type="button" data-a11y-btn="dark" aria-pressed="false" class="flex aspect-square flex-col items-center justify-center gap-1.5 rounded-xl border border-border bg-white p-2 text-center text-[11px] font-medium text-foreground hover:border-accent/40 hover:bg-accent/5">
 <i data-lucide="moon" class="h-5 w-5"></i><span class="leading-tight">Dark Mode</span>
 </button>
 <button type="button" data-a11y-btn="invert" aria-pressed="false" class="flex aspect-square flex-col items-center justify-center gap-1.5 rounded-xl border border-border bg-white p-2 text-center text-[11px] font-medium text-foreground hover:border-accent/40 hover:bg-accent/5">
 <i data-lucide="eye" class="h-5 w-5"></i><span class="leading-tight">Invert</span>
 </button>
 <button type="button" data-a11y-btn="links" aria-pressed="false" class="flex aspect-square flex-col items-center justify-center gap-1.5 rounded-xl border border-border bg-white p-2 text-center text-[11px] font-medium text-foreground hover:border-accent/40 hover:bg-accent/5">
 <i data-lucide="link" class="h-5 w-5"></i><span class="leading-tight">Links</span>
 </button>
 <button type="button" data-a11y-btn="readAloud" aria-pressed="false" class="flex aspect-square flex-col items-center justify-center gap-1.5 rounded-xl border border-border bg-white p-2 text-center text-[11px] font-medium text-foreground hover:border-accent/40 hover:bg-accent/5">
 <i data-lucide="volume-2" class="h-5 w-5"></i><span class="leading-tight">Read Aloud</span>
 </button>
 <button type="button" data-a11y-btn="bigCursor" aria-pressed="false" class="flex aspect-square flex-col items-center justify-center gap-1.5 rounded-xl border border-border bg-white p-2 text-center text-[11px] font-medium text-foreground hover:border-accent/40 hover:bg-accent/5">
 <i data-lucide="mouse-pointer-2" class="h-5 w-5"></i><span class="leading-tight">Big Cursor</span>
 </button>
 <button type="button" data-a11y-btn="stopMotion" aria-pressed="false" class="flex aspect-square flex-col items-center justify-center gap-1.5 rounded-xl border border-border bg-white p-2 text-center text-[11px] font-medium text-foreground hover:border-accent/40 hover:bg-accent/5">
 <i data-lucide="pause" class="h-5 w-5"></i><span class="leading-tight">Stop Motion</span>
 </button>
 <button type="button" data-a11y-btn="hideImages" aria-pressed="false" class="flex aspect-square flex-col items-center justify-center gap-1.5 rounded-xl border border-border bg-white p-2 text-center text-[11px] font-medium text-foreground hover:border-accent/40 hover:bg-accent/5">
 <i data-lucide="image-off" class="h-5 w-5"></i><span class="leading-tight">Hide Images</span>
 </button>
 </div>
 </div>
 </div>
 </div>`;
 }

 function renderAiChatPanel() {
 return `
 <div id="ai-chat-panel" class="ai-chat hidden" role="dialog" aria-modal="true" aria-label="Ruhil Care AI assistant" aria-hidden="true">
 <div id="ai-chat-backdrop" class="ai-chat__backdrop" aria-hidden="true"></div>
 <div class="ai-chat__panel">
 <header class="ai-chat__header">
 <div class="ai-chat__header-info">
 <span class="ai-chat__status" aria-hidden="true"></span>
 <div>
 <div class="ai-chat__title">Ruhil Care Assistant</div>
 <div class="ai-chat__subtitle">AI live agent · Online now</div>
 </div>
 </div>
 <button type="button" id="ai-chat-close" class="ai-chat__close" aria-label="Close chat">
 <i data-lucide="x" class="h-5 w-5"></i>
 </button>
 </header>
 <div id="ai-chat-messages" class="ai-chat__messages" aria-live="polite" aria-relevant="additions"></div>
 <div id="ai-chat-typing" class="ai-chat__typing hidden" aria-hidden="true">
 <span class="ai-chat__typing-dot"></span>
 <span class="ai-chat__typing-dot"></span>
 <span class="ai-chat__typing-dot"></span>
 <span class="ai-chat__typing-label">Assistant is typing…</span>
 </div>
 <div id="ai-chat-quick" class="ai-chat__quick"></div>
 <form id="ai-chat-form" class="ai-chat__form">
 <label class="sr-only" for="ai-chat-input">Ask a question</label>
 <input id="ai-chat-input" type="text" maxlength="500" placeholder="Ask about NDIS services, pricing, registration…" autocomplete="off">
 <button type="submit" class="ai-chat__send" aria-label="Send message">
 <i data-lucide="send" class="h-4 w-4"></i>
 </button>
 </form>
 <footer class="ai-chat__footer">
 <a href="tel:1300011500" class="ai-chat__footer-link"><i data-lucide="phone" class="h-3.5 w-3.5"></i> 1300 011 500</a>
 <span class="ai-chat__footer-sep">·</span>
 <a href="mailto:info@ruhilcare.com.au" class="ai-chat__footer-link"><i data-lucide="mail" class="h-3.5 w-3.5"></i> Email team</a>
 </footer>
 </div>
 </div>`;
 }

 function renderSiteWidgets() {
 const existing = document.getElementById("site-widgets");
 if (existing) existing.remove();

 document.getElementById("a11y-open")?.remove();
 document.getElementById("a11y-dialog")?.remove();
 document.getElementById("site-contact-fab")?.remove();
 document.getElementById("back-to-top")?.remove();
 document.getElementById("ai-chat-panel")?.remove();
 document.querySelector('a[aria-label="Get in touch with Ruhil Care"]')?.remove();

 const mount = document.createElement("div");
 mount.id = "site-widgets";
 mount.setAttribute("data-no-reveal", "");
 mount.innerHTML = `
 <button type="button" id="site-contact-fab" aria-label="Open AI live agent chat" aria-expanded="false" aria-controls="ai-chat-panel" class="site-widget-contact">
 <i data-lucide="message-circle" class="h-5 w-5"></i>
 <span class="site-widget-contact__label">Get in touch</span>
 </button>
 <button type="button" id="a11y-open" aria-label="Open accessibility menu" class="site-widget-a11y">
 <i data-lucide="accessibility" class="h-6 w-6 sm:h-7 sm:w-7"></i>
 </button>
 ${renderA11yDialog()}
 ${renderAiChatPanel()}
 <button type="button" id="back-to-top" aria-label="Back to top" class="back-to-top grid h-11 w-11 place-items-center rounded-full bg-accent text-accent-foreground shadow-lg shadow-accent/30 hover:-translate-y-0.5">
 <i data-lucide="arrow-up" class="h-5 w-5"></i>
 </button>`;

 document.body.appendChild(mount);

 if (typeof lucide !== "undefined") lucide.createIcons();
 loadAiAgentScript();
 }

 function loadAiAgentScript() {
 if (window.RuhilAiAgent) {
 window.RuhilAiAgent.initAiAgent();
 return;
 }
 if (document.getElementById("ruhil-ai-agent-script")) return;

 const path = (window.location.pathname || "").replace(/\\/g, "/").toLowerCase();
 let depth = 0;
 if (/\/pages\/(services|blog)\//.test(path)) depth = 2;
 else if (path.includes("/pages/")) depth = 1;
 const base = depth === 2 ? "../../assets/js/" : depth === 1 ? "../assets/js/" : "assets/js/";
 const script = document.createElement("script");
 script.id = "ruhil-ai-agent-script";
 script.src = base + "site-ai-agent.js";
 script.onload = function () {
 window.RuhilAiAgent?.initAiAgent();
 if (typeof lucide !== "undefined") lucide.createIcons();
 };
 document.body.appendChild(script);
 }

 window.RuhilSiteWidgets = { renderSiteWidgets, contactHref };
})();
