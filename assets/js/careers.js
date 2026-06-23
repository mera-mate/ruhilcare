(function () {
 "use strict";

 var ROLE_OPTIONS = [
 "Disability Support Worker",
 "Registered Nurse / Enrolled Nurse",
 "Support Coordinator",
 "Day Program Facilitator",
 "SIL Team Leader",
 "Administration",
 "General expression of interest",
 ];

 function validate(form) {
 var errors = {};
 var name = (form.name.value || "").trim();
 var email = (form.email.value || "").trim();
 var phone = (form.phone.value || "").trim();
 var role = form.role.value;
 var message = (form.message.value || "").trim();

 if (!name) errors.name = "Please enter your full name";
 else if (name.length > 100) errors.name = "Name must be 100 characters or less";

 if (!email) errors.email = "Please enter a valid email";
 else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errors.email = "Please enter a valid email";
 else if (email.length > 255) errors.email = "Email must be 255 characters or less";

 if (!phone) errors.phone = "Please enter your phone number";
 else if (phone.length > 30) errors.phone = "Phone must be 30 characters or less";

 if (!role || ROLE_OPTIONS.indexOf(role) === -1) {
 errors.role = "Please select a role";
 }

 if (message.length > 3000) errors.message = "Message must be 3000 characters or less";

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

 function prefillRole(form, role) {
 if (!form || !role) return;
 var select = form.role;
 if (!select) return;
 for (var i = 0; i < select.options.length; i++) {
 if (select.options[i].value === role) {
 select.value = role;
 break;
 }
 }
 }

 function initRoleButtons(form) {
 document.querySelectorAll("[data-careers-role]").forEach(function (btn) {
 btn.addEventListener("click", function () {
 var role = btn.getAttribute("data-careers-role");
 prefillRole(form, role);
 var target = document.getElementById("careers-apply");
 if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
 });
 });
 }

 function initForm() {
 var form = document.getElementById("careers-form");
 var fields = document.getElementById("careers-fields");
 var success = document.getElementById("careers-success");
 var submitBtn = document.getElementById("careers-submit");
 if (!form || !fields) return;

 initRoleButtons(form);

 var params = new URLSearchParams(window.location.search);
 prefillRole(form, params.get("role"));

 form.addEventListener("submit", function (e) {
 e.preventDefault();
 var errors = validate(form);
 showErrors(form, errors);
 if (Object.keys(errors).length) return;

 submitBtn.disabled = true;
 submitBtn.innerHTML = '<i data-lucide="loader-circle" class="h-4 w-4 animate-spin"></i> Sending…';
 if (window.lucide) lucide.createIcons();

 var fd = new FormData(form);
 var role = String(fd.get("role") || "");
 var subject = "Careers application — " + role;
 var mailtoBody = [
 "Role: " + role,
 "Name: " + fd.get("name"),
 "Email: " + fd.get("email"),
 "Phone: " + fd.get("phone"),
 "Location: " + (fd.get("location") || "Not provided"),
 "NDIS worker screening: " + (fd.get("screening") || "Not provided"),
 "",
 "Cover note:",
 fd.get("message") || "(none)",
 ].join("\n");

 var done = function () {
 fields.classList.add("hidden");
 success.classList.remove("hidden");
 submitBtn.disabled = false;
 submitBtn.innerHTML = "Submit application";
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
 lead_type: "Careers application",
 role: role,
 name: String(fd.get("name") || ""),
 email: String(fd.get("email") || ""),
 phone: String(fd.get("phone") || ""),
 location: String(fd.get("location") || ""),
 screening: String(fd.get("screening") || ""),
 message: String(fd.get("message") || ""),
 },
 mailtoBody: mailtoBody,
 })
 .then(done)
 .catch(function () {
 submitBtn.disabled = false;
 submitBtn.innerHTML = "Submit application";
 alert("We couldn't send your application. Please call 1300 011 500 or email " + (window.RuhilSiteLeads?.getLeadsEmail?.() || "info@ruhilcare.com.au") + ".");
 });
 });
 }

 document.addEventListener("DOMContentLoaded", initForm);
})();
