(function () {
 "use strict";

 var NATURE_OPTIONS = ["Service", "Staff", "Compliment", "Complaint", "Suggestion", "Other"];

 function initBanner() {
 var slides = document.querySelectorAll("[data-feedback-slide]");
 if (slides.length < 2) return;
 var idx = 0;
 var root = slides[0].closest(".feedback-hero");
 var advance = function () {
 slides[idx].classList.remove("opacity-100");
 slides[idx].classList.add("opacity-0");
 idx = (idx + 1) % slides.length;
 slides[idx].classList.remove("opacity-0");
 slides[idx].classList.add("opacity-100");
 };
 window.RuhilMain?.bindCarouselAutoplay(root, advance, 5000);
 }

 function validate(form) {
 var errors = {};
 var name = (form.name.value || "").trim();
 var email = (form.email.value || "").trim();
 var nature = form.nature.value;
 var message = (form.message.value || "").trim();

 if (!name) errors.name = "Please enter your name";
 else if (name.length > 100) errors.name = "Name must be 100 characters or less";

 if (!email) errors.email = "Please enter a valid email";
 else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errors.email = "Please enter a valid email";
 else if (email.length > 255) errors.email = "Email must be 255 characters or less";

 if (!nature || NATURE_OPTIONS.indexOf(nature) === -1) {
 errors.nature = "Please select a nature of feedback";
 }

 if (!message) errors.message = "Please share your feedback";
 else if (message.length > 5000) errors.message = "Message must be 5000 characters or less";

 return errors;
 }

 function showErrors(form, errors) {
 form.querySelectorAll("[data-error]").forEach(function (el) {
 var field = el.dataset.error;
 if (errors[field]) {
 el.textContent = errors[field];
 el.classList.remove("hidden");
 } else {
 el.textContent = "";
 el.classList.add("hidden");
 }
 });
 }

 function initTypeChips(form) {
 var select = form.nature;
 var chips = document.querySelectorAll("[data-feedback-type]");
 if (!select || !chips.length) return;

 function setActive(value) {
 chips.forEach(function (chip) {
 chip.classList.toggle("is-active", chip.dataset.feedbackType === value);
 });
 }

 chips.forEach(function (chip) {
 chip.addEventListener("click", function () {
 var value = chip.dataset.feedbackType;
 select.value = value;
 setActive(value);
 var err = form.querySelector('[data-error="nature"]');
 if (err) {
 err.textContent = "";
 err.classList.add("hidden");
 }
 });
 });

 select.addEventListener("change", function () {
 setActive(select.value);
 });
 }

 function initForm() {
 var form = document.getElementById("feedback-form");
 var fields = document.getElementById("feedback-fields");
 var success = document.getElementById("feedback-success");
 var submitBtn = document.getElementById("feedback-submit");
 if (!form || !fields) return;

 initTypeChips(form);

 form.addEventListener("submit", function (e) {
 e.preventDefault();
 var errors = validate(form);
 showErrors(form, errors);
 if (Object.keys(errors).length) return;

 submitBtn.disabled = true;
 submitBtn.innerHTML = '<i data-lucide="loader-circle" class="h-4 w-4 animate-spin"></i> Sending…';
 if (window.lucide) lucide.createIcons();

 var fd = new FormData(form);
 var subject = "Feedback — " + fd.get("nature");
 var mailtoBody = [
 "Name: " + fd.get("name"),
 "Email: " + fd.get("email"),
 "Nature: " + fd.get("nature"),
 "",
 "Message:",
 fd.get("message"),
 ].join("\n");

 var done = function () {
 fields.classList.add("hidden");
 success.classList.remove("hidden");
 submitBtn.disabled = false;
 submitBtn.innerHTML = 'Submit feedback <i data-lucide="send" class="h-4 w-4"></i>';
 if (window.lucide) lucide.createIcons();
 };

 var submit = window.RuhilSiteLeads?.submitLead;
 if (!submit) {
 window.location.href = window.RuhilSiteLeads?.getMailtoUrl
 ? window.RuhilSiteLeads.getMailtoUrl(subject, mailtoBody)
 : "mailto:info@ruhilcare.com.au?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(mailtoBody);
 setTimeout(done, 400);
 return;
 }

 submit({
 subject: subject,
 replyTo: String(fd.get("email") || ""),
 fields: {
 lead_type: "Feedback",
 name: String(fd.get("name") || ""),
 email: String(fd.get("email") || ""),
 nature: String(fd.get("nature") || ""),
 message: String(fd.get("message") || ""),
 },
 mailtoBody: mailtoBody,
 })
 .then(done)
 .catch(function () {
 submitBtn.disabled = false;
 submitBtn.innerHTML = 'Submit feedback <i data-lucide="send" class="h-4 w-4"></i>';
 if (window.lucide) lucide.createIcons();
 alert("We couldn't send your feedback. Please call 1300 011 500 or email " + (window.RuhilSiteLeads?.getLeadsEmail?.() || "info@ruhilcare.com.au") + ".");
 });
 });
 }

 document.addEventListener("DOMContentLoaded", function () {
 initBanner();
 initForm();
 });
})();
