// Form leads inbox — change LEADS_INBOX_EMAIL here to update every form on the site.
// Uses FormSubmit (https://formsubmit.co/ajax/{email}) — activate once per inbox via the confirmation email.
//
// If you change this address: deploy, submit any form once, then click the FormSubmit activation link
// sent to the new inbox (one-time setup per email address).
(function () {
 "use strict";

 /** Form delivery inbox — all form submissions are emailed here. */
 var LEADS_INBOX_EMAIL = "info@ruhilcare.com.au";

 function getLeadsEmail() {
 return LEADS_INBOX_EMAIL.trim();
 }

 function getEndpoint() {
 return "https://formsubmit.co/ajax/" + encodeURIComponent(getLeadsEmail());
 }

 function getMailtoUrl(subject, body) {
 return (
 "mailto:" +
 encodeURIComponent(getLeadsEmail()) +
 "?subject=" +
 encodeURIComponent(subject) +
 "&body=" +
 encodeURIComponent(body)
 );
 }

 /**
 * @param {{ subject: string, fields: Record<string, string>, replyTo?: string, pageUrl?: string, mailtoBody?: string, allowMailtoFallback?: boolean }} options
 */
 async function submitLead(options) {
 var subject = options.subject;
 var fields = options.fields || {};
 var replyTo = options.replyTo;
 var pageUrl = options.pageUrl || window.location.href;
 var mailtoBody = options.mailtoBody;
 var allowMailtoFallback = options.allowMailtoFallback !== false;

 var payload = Object.assign({}, fields, {
 _subject: subject,
 _template: "table",
 _captcha: "false",
 _honey: "",
 inbox: getLeadsEmail(),
 source_page: pageUrl,
 submitted_at: new Date().toISOString(),
 });

 if (replyTo) payload._replyto = replyTo;

 try {
 var res = await fetch(getEndpoint(), {
 method: "POST",
 headers: { "Content-Type": "application/json", Accept: "application/json" },
 body: JSON.stringify(payload),
 });

 var data = {};
 try {
 data = await res.json();
 } catch (_) {}

 if (!res.ok || data.success === false || data.success === "false") {
 throw new Error(data.message || "Unable to send your enquiry right now.");
 }

 return { ok: true, fallback: false };
 } catch (err) {
 if (allowMailtoFallback && mailtoBody) {
 window.location.href = getMailtoUrl(subject, mailtoBody);
 return { ok: true, fallback: true };
 }
 throw err;
 }
 }

 function initNewsletterForms() {
 document.querySelectorAll("[data-leads-newsletter]").forEach(function (form) {
 if (form.dataset.leadsReady) return;
 form.dataset.leadsReady = "1";

 var btn = form.querySelector('button[type="submit"]');
 var note = form.querySelector("[data-newsletter-note]");
 var defaultBtnText = (btn && btn.textContent) || "Subscribe";

 form.addEventListener("submit", async function (e) {
 e.preventDefault();
 var input = form.querySelector('input[name="email"]');
 var email = (input && input.value || "").trim();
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
 fields: { email: email, lead_type: "Newsletter" },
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
 note.textContent = "Something went wrong. Please email us at " + getLeadsEmail() + ".";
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
 LEADS_INBOX_EMAIL: LEADS_INBOX_EMAIL,
 getLeadsEmail: getLeadsEmail,
 getMailtoUrl: getMailtoUrl,
 submitLead: submitLead,
 initNewsletterForms: initNewsletterForms,
 };
})();
