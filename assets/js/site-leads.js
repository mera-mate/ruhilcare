/**
 * Ruhil Care — send website leads to info@ruhilcare.com.au
 * Uses FormSubmit (https://formsubmit.co) — activate once via the confirmation email sent to the inbox.
 */
(function () {
 "use strict";

 const DEFAULT_EMAIL = "info@ruhilcare.com.au";

 function getLeadsEmail() {
 return window.RuhilSite?.info?.email || DEFAULT_EMAIL;
 }

 function getEndpoint() {
 return "https://formsubmit.co/ajax/" + encodeURIComponent(getLeadsEmail());
 }

 /**
 * @param {{ subject: string, fields: Record<string, string>, replyTo?: string, pageUrl?: string, mailtoBody?: string, allowMailtoFallback?: boolean }} options
 */
 async function submitLead(options) {
 const { subject, fields, replyTo, pageUrl, mailtoBody, allowMailtoFallback = true } = options;
 const payload = {
 ...fields,
 _subject: subject,
 _template: "table",
 _captcha: "false",
 };

 if (replyTo) payload._replyto = replyTo;
 if (pageUrl || window.location.href) payload.source_page = pageUrl || window.location.href;

 try {
 const res = await fetch(getEndpoint(), {
 method: "POST",
 headers: { "Content-Type": "application/json", Accept: "application/json" },
 body: JSON.stringify(payload),
 });

 let data = {};
 try {
 data = await res.json();
 } catch (_) {}

 if (!res.ok || data.success === false || data.success === "false") {
 throw new Error(data.message || "Unable to send your enquiry right now.");
 }

 return { ok: true, fallback: false };
 } catch (err) {
 if (allowMailtoFallback && mailtoBody) {
 const mailto =
 "mailto:" +
 encodeURIComponent(getLeadsEmail()) +
 "?subject=" +
 encodeURIComponent(subject) +
 "&body=" +
 encodeURIComponent(mailtoBody);
 window.location.href = mailto;
 return { ok: true, fallback: true };
 }
 throw err;
 }
 }

 function initNewsletterForms() {
 document.querySelectorAll("[data-leads-newsletter]").forEach((form) => {
 if (form.dataset.leadsReady) return;
 form.dataset.leadsReady = "1";

 const btn = form.querySelector('button[type="submit"]');
 const note = form.querySelector("[data-newsletter-note]");
 const defaultBtnText = btn?.textContent || "Subscribe";

 form.addEventListener("submit", async (e) => {
 e.preventDefault();
 const input = form.querySelector('input[name="email"]');
 const email = (input?.value || "").trim();
 if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
 if (note) {
 note.textContent = "Please enter a valid email address.";
 note.classList.remove("hidden");
 }
 return;
 }

 if (btn) {
 btn.disabled = true;
 btn.textContent = "Subscribing…";
 }

 try {
 await submitLead({
 subject: "Newsletter subscription — Ruhil Care",
 fields: { email, lead_type: "Newsletter" },
 replyTo: email,
 mailtoBody: "Newsletter subscription\n\nEmail: " + email,
 });
 form.reset();
 if (note) {
 note.textContent = "Thanks — you're subscribed.";
 note.classList.remove("hidden");
 note.style.color = "var(--accent)";
 }
 } catch (_) {
 if (note) {
 note.textContent = "Something went wrong. Please email us directly.";
 note.classList.remove("hidden");
 }
 } finally {
 if (btn) {
 btn.disabled = false;
 btn.textContent = defaultBtnText;
 }
 }
 });
 });
 }

 window.RuhilSiteLeads = {
 getLeadsEmail,
 submitLead,
 initNewsletterForms,
 };
})();
