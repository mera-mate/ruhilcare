(function () {
 "use strict";

 function leadsEmail() {
 return (window.RuhilSiteLeads && window.RuhilSiteLeads.getLeadsEmail()) || "info@ruhilcare.com.au";
 }

 function validate(form) {
 var errors = {};
 var name = (form.name.value || "").trim();
 var phone = (form.phone.value || "").trim();
 var email = (form.email.value || "").trim();

 if (!name) errors.name = "Please enter your full name";
 if (!phone) errors.phone = "Please enter your phone number";
 if (!email) errors.email = "Please enter your email";
 else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errors.email = "Please enter a valid email";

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

 function prefillService() {
 var select = document.getElementById("service-select");
 if (!select) return;
 var params = new URLSearchParams(window.location.search);
 var slug = params.get("service");
 if (!slug) return;
 var option = select.querySelector('option[value="' + slug + '"]');
 if (option) select.value = slug;
 }

 function buildMailtoBody(fd, serviceName, serviceSlug) {
 return [
 "Service: " + serviceName + (serviceSlug ? " (" + serviceSlug + ")" : ""),
 "Name: " + fd.get("name"),
 "Phone: " + fd.get("phone"),
 "Email: " + fd.get("email"),
 "Suburb / postcode: " + (fd.get("suburb") || ""),
 "NDIS participant: " + (fd.get("ndisParticipant") || ""),
 "",
 "Message:",
 fd.get("message") || "",
 ].join("\n");
 }

 function initForm() {
 var form = document.getElementById("register-interest-form");
 var fields = document.getElementById("register-fields");
 var success = document.getElementById("register-success");
 var submitBtn = document.getElementById("register-submit");
 if (!form || !fields) return;

 prefillService();

 form.addEventListener("submit", function (e) {
 e.preventDefault();
 var errors = validate(form);
 showErrors(form, errors);
 if (Object.keys(errors).length) return;

 submitBtn.disabled = true;
 submitBtn.textContent = "Sending…";

 var fd = new FormData(form);
 var serviceSelect = form.querySelector('[name="service"]');
 var serviceName = serviceSelect && serviceSelect.selectedIndex > 0
 ? serviceSelect.options[serviceSelect.selectedIndex].text
 : "General enquiry";
 var serviceSlug = fd.get("service") || "";
 var subject = "Register Interest — " + serviceName;
 var mailtoBody = buildMailtoBody(fd, serviceName, serviceSlug);

 var submit = window.RuhilSiteLeads?.submitLead;
 var done = function () {
 fields.classList.add("hidden");
 success.classList.remove("hidden");
 submitBtn.disabled = false;
 submitBtn.textContent = "Submit enquiry";
 if (window.lucide) lucide.createIcons();
 };

 if (!submit) {
 window.location.href = window.RuhilSiteLeads?.getMailtoUrl
 ? window.RuhilSiteLeads.getMailtoUrl(subject, mailtoBody)
 : "mailto:" + encodeURIComponent(leadsEmail()) + "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(mailtoBody);
 setTimeout(done, 400);
 return;
 }

 submit({
 subject: subject,
 replyTo: String(fd.get("email") || ""),
 fields: {
 lead_type: "Register Interest",
 service: serviceName,
 service_slug: String(serviceSlug || ""),
 name: String(fd.get("name") || ""),
 phone: String(fd.get("phone") || ""),
 email: String(fd.get("email") || ""),
 suburb: String(fd.get("suburb") || ""),
 ndis_participant: String(fd.get("ndisParticipant") || ""),
 message: String(fd.get("message") || ""),
 },
 mailtoBody: mailtoBody,
 })
 .then(done)
 .catch(function () {
 submitBtn.disabled = false;
 submitBtn.textContent = "Submit enquiry";
 alert("We couldn't send your enquiry. Please call 1300 011 500 or email " + leadsEmail() + ".");
 });
 });
 }

 document.addEventListener("DOMContentLoaded", initForm);
})();
