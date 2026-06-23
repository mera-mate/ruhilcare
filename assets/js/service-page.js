/**
 * Service detail pages — gallery carousel + register-interest lead form
 */
(function () {
 "use strict";

 function initServiceGallery() {
 const root = document.getElementById("service-gallery");
 if (!root) return;

 const slides = root.querySelectorAll("[data-gallery-slide]");
 const thumbs = root.querySelectorAll("[data-gallery-thumb]");
 const caption = document.getElementById("gallery-caption");
 let current = 0;

 const goTo = (i) => {
 current = (i + slides.length) % slides.length;
 slides.forEach((el, idx) => {
 el.classList.toggle("hidden", idx !== current);
 el.classList.toggle("block", idx === current);
 });
 thumbs.forEach((t, idx) => {
 t.classList.toggle("ring-2", idx === current);
 t.classList.toggle("ring-accent", idx === current);
 t.classList.toggle("opacity-100", idx === current);
 t.classList.toggle("opacity-60", idx !== current);
 });
 if (caption && slides[current]) {
 caption.textContent = slides[current].dataset.caption || "";
 }
 };

 root.querySelector("[data-gallery-prev]")?.addEventListener("click", () => goTo(current - 1));
 root.querySelector("[data-gallery-next]")?.addEventListener("click", () => goTo(current + 1));
 thumbs.forEach((t) => t.addEventListener("click", () => goTo(Number(t.dataset.galleryThumb))));

 goTo(0);
 if (slides.length > 1) {
 window.RuhilMain?.bindCarouselAutoplay(root, () => goTo(current + 1));
 }
 }

 function initRegisterForm() {
 const form = document.getElementById("register-interest-form");
 const success = document.getElementById("register-success");
 const submitBtn = form?.querySelector('button[type="submit"]');
 if (!form) return;

 form.addEventListener("submit", async (e) => {
 e.preventDefault();
 const fd = new FormData(form);
 const serviceName = form.dataset.serviceName || "Service";
 const serviceSlug = form.dataset.serviceSlug || "";
 const subject = `Register Interest — ${serviceName}`;
 const mailtoBody = [
 `Service: ${serviceName} (${serviceSlug})`,
 `Name: ${fd.get("name")}`,
 `Email: ${fd.get("email")}`,
 `Phone: ${fd.get("phone")}`,
 `Suburb: ${fd.get("suburb") || ""}`,
 `NDIS no.: ${fd.get("ndis") || ""}`,
 `Preferred contact: ${fd.get("contactPref") || "Phone"}`,
 "",
 "Message:",
 fd.get("message") || "",
 ].join("\n");

 const defaultBtnHtml = submitBtn?.innerHTML;
 if (submitBtn) {
 submitBtn.disabled = true;
 submitBtn.textContent = "Sending…";
 }

 const showSuccess = () => {
 form.classList.add("hidden");
 success?.classList.remove("hidden");
 if (submitBtn) {
 submitBtn.disabled = false;
 if (defaultBtnHtml) submitBtn.innerHTML = defaultBtnHtml;
 }
 window.RuhilMain?.initIcons?.();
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
 replyTo: String(fd.get("email") || ""),
 fields: {
 lead_type: "Service enquiry",
 service: serviceName,
 service_slug: serviceSlug,
 name: String(fd.get("name") || ""),
 email: String(fd.get("email") || ""),
 phone: String(fd.get("phone") || ""),
 suburb: String(fd.get("suburb") || ""),
 ndis_number: String(fd.get("ndis") || ""),
 preferred_contact: String(fd.get("contactPref") || "Phone"),
 message: String(fd.get("message") || ""),
 },
 mailtoBody,
 });
 showSuccess();
 } catch (_) {
 if (submitBtn) {
 submitBtn.disabled = false;
 if (defaultBtnHtml) submitBtn.innerHTML = defaultBtnHtml;
 }
 alert("We couldn't send your enquiry. Please call 1300 011 500 or email " + (window.RuhilSiteLeads?.getLeadsEmail?.() || "info@ruhilcare.com.au") + ".");
 }
 });
 }

 document.addEventListener("DOMContentLoaded", () => {
 initServiceGallery();
 initRegisterForm();
 });
})();
