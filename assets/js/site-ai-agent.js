/**
 * Ruhil Care — AI Live Agent (knowledge-based + optional LLM endpoint)
 *
 * Optional OpenAI/custom backend — set before chat loads:
 * window.RuhilAiConfig = { endpoint: "/api/chat", headers: { Authorization: "Bearer …" } };
 */
(function () {
 "use strict";

 var AGENT_NAME = "Ruhil Care Assistant";
 var STORAGE_KEY = "ruhil-ai-chat";

 var INTENTS = [
 {
 id: "greeting",
 patterns: [/^(hi|hello|hey|good\s*(morning|afternoon|evening)|g'?day)\b/i, /^howdy/i],
 reply: function () {
 return "Hello! I'm the **Ruhil Care Assistant** — here to help with NDIS services, eligibility, pricing and getting started. What would you like to know?";
 },
 },
 {
 id: "services",
 patterns: [/services?/i, /what do you (offer|provide)/i, /supports?/i, /help with/i, /types of care/i],
 reply: function (ctx) {
 var list = ctx.services.map(function (s) { return "• **" + s.name + "** — " + s.short; }).join("\n");
 return "Ruhil Care is a **registered NDIS provider** offering:\n\n" + list + "\n\nAsk me about any service for more detail, or say **register** to get started.";
 },
 },
 {
 id: "sil",
 patterns: [/sil\b/i, /group home/i, /supported independent/i, /accommodation/i, /live in/i, /shared home/i],
 reply: function () {
 return "**Group Home/ SIL** (Supported Independent Living) offers a welcoming shared home with 24/7 support — designed for comfort, independence and connection near Penrith and across Greater Western Sydney.\n\nWould you like to **register your interest** or speak with our team on **1300 011 500**?";
 },
 },
 {
 id: "nursing",
 patterns: [/nurs(e|ing)/i, /wound/i, /clinical/i, /medication/i, /continence/i, /peg/i, /bowel/i],
 reply: function () {
 return "Our **Nursing** service delivers clinical care at home — wound care, medication management, continence assessment, complex nursing needs, PEG/bowel care and end-of-life planning.\n\nFunded under **Core Supports — High Intensity Daily Personal Activities**. Call **1300 011 500** for a clinical assessment chat.";
 },
 },
 {
 id: "core",
 patterns: [/core support/i, /personal care/i, /life skills/i, /high.intensity/i, /daily personal/i],
 reply: function (ctx) {
 var core = ctx.coreSupports.map(function (s) { return "• **" + s.name + "**"; }).join("\n");
 return "**NDIS Core Supports** at Ruhil Care include:\n\n" + core + "\n\nThese help with everyday living, community access and complex daily needs. Say **price** for rate info or **register** to begin.";
 },
 },
 {
 id: "register",
 patterns: [/register/i, /sign up/i, /get started/i, /start support/i, /enquir/i, /interest/i, /apply/i, /book/i],
 reply: function (ctx) {
 return "Great! You can **register your interest** in under 2 minutes — our team offers a **free, no-obligation** consultation.\n\n→ [Register now](" + ctx.pages.register + ")\n\nOr call **1300 011 500** — we're here Mon–Fri business hours.";
 },
 },
 {
 id: "contact",
 patterns: [/contact/i, /phone/i, /call/i, /email/i, /speak to/i, /talk to/i, /human/i, /person/i, /team/i],
 reply: function (ctx) {
 return "Connect with our team:\n\n📞 **1300 011 500**\n✉️ **info@ruhilcare.com.au**\n📍 225-231 Wallgrove Road, Cecil Park NSW 2178\n\n→ [Register interest](" + ctx.pages.register + ") for a callback";
 },
 },
 {
 id: "location",
 patterns: [/where/i, /location/i, /address/i, /based/i, /western sydney/i, /cecil park/i, /penrith/i, /nsw/i, /area/i],
 reply: function () {
 return "Ruhil Care is headquartered at **225-231 Wallgrove Road, Cecil Park NSW 2178** and supports participants across **Greater Western Sydney** — Penrith, Liverpool, Blacktown, Campbelltown and wider NSW.";
 },
 },
 {
 id: "ndis",
 patterns: [/ndis/i, /eligible/i, /funding/i, /plan/i, /registered provider/i],
 reply: function () {
 return "Ruhil Care is a **fully registered NDIS provider**. We deliver SIL, personal care, community participation, nursing, day programs and Core Supports.\n\nNDIS plans typically fund supports under **Core** and **Capacity Building**. Not sure what's in your plan? Call **1300 011 500** — we'll help you understand your options.";
 },
 },
 {
 id: "price",
 patterns: [/price/i, /cost/i, /rate/i, /fee/i, /charge/i, /how much/i, /expensive/i, /afford/i, /papl/i],
 reply: function (ctx) {
 return "We bill at **NDIS price limits** (PAPL) — no hidden fees. Rates vary by support type and time of day.\n\n→ View our [Price Guide](" + ctx.pages.priceGuide + ")\n\nFor a personalised estimate, **register your interest** or call **1300 011 500**.";
 },
 },
 {
 id: "hours",
 patterns: [/hour/i, /open/i, /available/i, /when/i, /24.?7/i],
 reply: function () {
 return "Our office team is available **Monday–Friday** during business hours on **1300 011 500**.\n\n**SIL and high-intensity supports** include 24/7 care where funded in your NDIS plan.";
 },
 },
 {
 id: "careers",
 patterns: [/job/i, /career/i, /work/i, /hiring/i, /employ/i],
 reply: function (ctx) {
 return "We're always looking for passionate disability support workers, nurses and coordinators!\n\n→ [View careers](" + ctx.pages.careers + ")\n\nOr email **info@ruhilcare.com.au** with your résumé.";
 },
 },
 {
 id: "thanks",
 patterns: [/thank/i, /thanks/i, /cheers/i, /helpful/i],
 reply: function () {
 return "You're welcome! If you have more questions, I'm here. Otherwise our team is happy to help on **1300 011 500**.";
 },
 },
 ];

 function getContext() {
 var path = (window.location.pathname || "").replace(/\\/g, "/").toLowerCase();
 var depth = 0;
 if (/\/pages\/(services|blog)\//.test(path)) depth = 2;
 else if (path.includes("/pages/")) depth = 1;

 var prefix = depth === 2 ? "../../" : depth === 1 ? "../" : "";
 var pages = depth === 2 ? "../" : depth === 1 ? "" : "pages/";

 var site = window.RuhilSite || {};
 var info = site.info || {
 name: "Ruhil Care",
 phone: "1300 011 500",
 email: "info@ruhilcare.com.au",
 address: "225-231 Wallgrove Road, Cecil Park, NSW 2178",
 };

 var services = (site.services || []).concat(site.coreSupports || []);
 if (!services.length) {
 services = [
 { slug: "group-home-sil", name: "Group Home/ SIL", short: "24/7 supported independent living in a shared home." },
 { slug: "nursing", name: "Nursing", short: "Clinical care at home — wound care, medication and complex needs." },
 { slug: "ndis-personal-care", name: "NDIS Personal Care", short: "Respectful help with daily personal activities." },
 { slug: "ndis-life-skills", name: "NDIS Life Skills", short: "Build independence through everyday skills." },
 { slug: "ndis-community-participation", name: "Community Participation", short: "Social outings and community access." },
 { slug: "high-intensity-support", name: "High-Intensity Support", short: "Specialised support for complex daily needs." },
 { slug: "home-care-support", name: "Home Care Support", short: "Domestic assistance so you can live well at home." },
 { slug: "short-term-accommodation", name: "Short-Term Accommodation", short: "Respite and short stays with full support." },
 ];
 }

 return {
 depth: depth,
 pages: {
 register: pages + "register-interest.html",
 priceGuide: pages + "price-guide.html",
 services: pages + "services.html",
 careers: pages + "careers.html",
 contact: depth === 0 ? "#contact" : prefix + "index.html#contact",
 },
 services: services,
 coreSupports: site.coreSupports || [],
 phone: info.phone || "1300 011 500",
 email: info.email || "info@ruhilcare.com.au",
 };
 }

 function collectFaqs() {
 var faqs = [];
 var pages = (window.RuhilSeoData && window.RuhilSeoData.pages) || {};
 Object.keys(pages).forEach(function (key) {
 var page = pages[key];
 if (page && page.faq) {
 page.faq.forEach(function (item) {
 faqs.push({ q: item.q, a: item.a, source: key });
 });
 }
 });
 return faqs;
 }

 function scoreFaq(query, faq) {
 var q = query.toLowerCase();
 var text = (faq.q + " " + faq.a).toLowerCase();
 var words = q.split(/\s+/).filter(function (w) { return w.length > 2; });
 if (!words.length) return 0;
 var score = 0;
 words.forEach(function (w) {
 if (faq.q.toLowerCase().includes(w)) score += 3;
 if (text.includes(w)) score += 1;
 });
 return score;
 }

 function matchFaq(query) {
 var faqs = collectFaqs();
 var best = null;
 var bestScore = 0;
 faqs.forEach(function (faq) {
 var s = scoreFaq(query, faq);
 if (s > bestScore) {
 bestScore = s;
 best = faq;
 }
 });
 return bestScore >= 3 ? best : null;
 }

 function matchIntent(query) {
 var ctx = getContext();
 for (var i = 0; i < INTENTS.length; i++) {
 var intent = INTENTS[i];
 for (var j = 0; j < intent.patterns.length; j++) {
 if (intent.patterns[j].test(query)) {
 return intent.reply(ctx);
 }
 }
 }
 return null;
 }

 function formatMarkdown(text) {
 return text
 .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
 .replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2" class="ai-chat__link">$1</a>')
 .replace(/\n/g, "<br>");
 }

 function getQuickReplies() {
 return [
 { label: "Our services", query: "What services do you offer?" },
 { label: "Register interest", query: "How do I register?" },
 { label: "Contact team", query: "How can I contact you?" },
 { label: "NDIS pricing", query: "What are your prices?" },
 ];
 }

 function loadHistory() {
 try {
 var raw = sessionStorage.getItem(STORAGE_KEY);
 return raw ? JSON.parse(raw) : null;
 } catch (e) {
 return null;
 }
 }

 function saveHistory(messages) {
 try {
 sessionStorage.setItem(STORAGE_KEY, JSON.stringify(messages.slice(-40)));
 } catch (e) { /* ignore */ }
 }

 function renderMessage(role, html, time) {
 var isUser = role === "user";
 return (
 '<div class="ai-chat__msg ' + (isUser ? "ai-chat__msg--user" : "ai-chat__msg--agent") + '">' +
 '<div class="ai-chat__bubble">' + html + "</div>" +
 (time ? '<time class="ai-chat__time">' + time + "</time>" : "") +
 "</div>"
 );
 }

 function nowTime() {
 return new Date().toLocaleTimeString("en-AU", { hour: "numeric", minute: "2-digit" });
 }

 function scrollToBottom(el) {
 if (el) el.scrollTop = el.scrollHeight;
 }

 function showTyping(show) {
 var el = document.getElementById("ai-chat-typing");
 if (el) el.classList.toggle("hidden", !show);
 }

 function addMessage(role, text) {
 var messagesEl = document.getElementById("ai-chat-messages");
 if (!messagesEl) return;

 var html = role === "user" ? escapeHtml(text) : formatMarkdown(text);
 var time = nowTime();
 messagesEl.insertAdjacentHTML("beforeend", renderMessage(role, html, time));
 scrollToBottom(messagesEl);

 var history = window._ruhilAiHistory || [];
 history.push({ role: role, text: text, time: time });
 window._ruhilAiHistory = history;
 saveHistory(history);
 }

 function escapeHtml(str) {
 return str
 .replace(/&/g, "&amp;")
 .replace(/</g, "&lt;")
 .replace(/>/g, "&gt;")
 .replace(/"/g, "&quot;");
 }

 function generateReply(query) {
 var faq = matchFaq(query);
 if (faq) return faq.a;

 var intent = matchIntent(query);
 if (intent) return intent;

 var ctx = getContext();
 return (
 "I'm not sure I have the exact answer to that, but our **registered NDIS team** can help.\n\n" +
 "Try asking about **services**, **NDIS funding**, **pricing** or **registration** — or call **" + ctx.phone + "** to speak with a person."
 );
 }

 function fetchLlmReply(query, history) {
 var config = window.RuhilAiConfig || {};
 if (!config.endpoint) return Promise.resolve(null);

 return fetch(config.endpoint, {
 method: "POST",
 headers: Object.assign({ "Content-Type": "application/json" }, config.headers || {}),
 body: JSON.stringify({ message: query, history: history, context: getContext() }),
 })
 .then(function (res) {
 if (!res.ok) return null;
 return res.json();
 })
 .then(function (data) {
 return (data && (data.reply || data.message)) || null;
 })
 .catch(function () {
 return null;
 });
 }

 function handleUserMessage(text) {
 var trimmed = (text || "").trim();
 if (!trimmed) return;

 addMessage("user", trimmed);
 showTyping(true);

 var config = window.RuhilAiConfig || {};
 var history = window._ruhilAiHistory || [];

 function finish(reply) {
 if (!reply) {
 reply = generateReply(trimmed);
 }
 showTyping(false);
 addMessage("agent", reply);
 renderQuickReplies();
 }

 if (config.endpoint) {
 fetchLlmReply(trimmed, history).then(function (llmReply) {
 if (llmReply) {
 finish(llmReply);
 return;
 }
 setTimeout(function () {
 finish(generateReply(trimmed));
 }, 450 + Math.random() * 350);
 });
 return;
 }

 setTimeout(function () {
 finish(generateReply(trimmed));
 }, 450 + Math.random() * 350);
 }

 function renderQuickReplies() {
 var wrap = document.getElementById("ai-chat-quick");
 if (!wrap) return;
 wrap.innerHTML = getQuickReplies()
 .map(function (item) {
 return '<button type="button" class="ai-chat__chip" data-ai-query="' + escapeHtml(item.query) + '">' + escapeHtml(item.label) + "</button>";
 })
 .join("");
 }

 function openChat() {
 var panel = document.getElementById("ai-chat-panel");
 var fab = document.getElementById("site-contact-fab");
 if (!panel) return;
 panel.classList.remove("hidden");
 panel.setAttribute("aria-hidden", "false");
 if (fab) fab.setAttribute("aria-expanded", "true");
 document.body.classList.add("ai-chat-open");

 var input = document.getElementById("ai-chat-input");
 if (input) setTimeout(function () { input.focus(); }, 120);

 if (!window._ruhilAiGreeted) {
 window._ruhilAiGreeted = true;
 var history = loadHistory();
 if (history && history.length) {
 window._ruhilAiHistory = history;
 var messagesEl = document.getElementById("ai-chat-messages");
 if (messagesEl) {
 messagesEl.innerHTML = history
 .map(function (m) {
 var html = m.role === "user" ? escapeHtml(m.text) : formatMarkdown(m.text);
 return renderMessage(m.role, html, m.time);
 })
 .join("");
 scrollToBottom(messagesEl);
 }
 } else {
 window._ruhilAiHistory = [];
 addMessage(
 "agent",
 "Hi! I'm **" + AGENT_NAME + "** — your AI guide for NDIS supports at Ruhil Care. Ask me about services, eligibility, pricing or how to get started."
 );
 }
 renderQuickReplies();
 }
 }

 function closeChat() {
 var panel = document.getElementById("ai-chat-panel");
 var fab = document.getElementById("site-contact-fab");
 if (!panel) return;
 panel.classList.add("hidden");
 panel.setAttribute("aria-hidden", "true");
 if (fab) fab.setAttribute("aria-expanded", "false");
 document.body.classList.remove("ai-chat-open");
 }

 function toggleChat() {
 var panel = document.getElementById("ai-chat-panel");
 if (!panel) return;
 if (panel.classList.contains("hidden")) openChat();
 else closeChat();
 }

 function initAiAgent() {
 var fab = document.getElementById("site-contact-fab");
 var panel = document.getElementById("ai-chat-panel");
 if (!fab || !panel) return;

 fab.addEventListener("click", function (e) {
 e.preventDefault();
 toggleChat();
 });

 document.getElementById("ai-chat-close")?.addEventListener("click", closeChat);
 document.getElementById("ai-chat-backdrop")?.addEventListener("click", closeChat);

 document.getElementById("ai-chat-form")?.addEventListener("submit", function (e) {
 e.preventDefault();
 var input = document.getElementById("ai-chat-input");
 if (!input) return;
 var val = input.value;
 input.value = "";
 handleUserMessage(val);
 });

 document.getElementById("ai-chat-quick")?.addEventListener("click", function (e) {
 var btn = e.target.closest("[data-ai-query]");
 if (!btn) return;
 handleUserMessage(btn.dataset.aiQuery);
 });

 document.addEventListener("keydown", function (e) {
 if (e.key === "Escape" && panel && !panel.classList.contains("hidden")) {
 closeChat();
 fab.focus();
 }
 });
 }

 window.RuhilAiAgent = { initAiAgent, openChat, closeChat, handleUserMessage };
})();
