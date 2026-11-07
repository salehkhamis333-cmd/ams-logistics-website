/* =========================================
AMS LOGISTICS LLC
SHARED WEBSITE FUNCTIONALITY
========================================= */

// MOBILE NAVIGATION
const menuToggle = document.getElementById("menu-toggle");
const navMenu = document.getElementById("nav-menu");

if (menuToggle && navMenu) {
menuToggle.addEventListener("click", () => {
const isOpen = navMenu.classList.toggle("active");

menuToggle.setAttribute("aria-expanded", String(isOpen));
menuToggle.setAttribute(
"aria-label",
isOpen ? "Close navigation menu" : "Open navigation menu"
);

menuToggle.textContent = isOpen ? "✕" : "☰";
});

navMenu.querySelectorAll("a").forEach(link => {
link.addEventListener("click", () => {
navMenu.classList.remove("active");
menuToggle.setAttribute("aria-expanded", "false");
menuToggle.setAttribute("aria-label", "Open navigation menu");
menuToggle.textContent = "☰";
});
});

document.addEventListener("keydown", event => {
if (event.key === "Escape") {
navMenu.classList.remove("active");
menuToggle.setAttribute("aria-expanded", "false");
menuToggle.setAttribute("aria-label", "Open navigation menu");
menuToggle.textContent = "☰";
}
});
}


// SECTION REVEAL ANIMATIONS
const revealElements = document.querySelectorAll(
"main section, .service-card, .fleet-card"
);

if (
"IntersectionObserver" in window &&
!window.matchMedia("(prefers-reduced-motion: reduce)").matches
) {
const revealObserver = new IntersectionObserver(
entries => {
entries.forEach(entry => {
if (entry.isIntersecting) {
entry.target.classList.add("visible");
revealObserver.unobserve(entry.target);
}
});
},
{ threshold: 0.12 }
);

revealElements.forEach(element => {
element.classList.add("reveal");
revealObserver.observe(element);
});
}


// TWO-STEP QUOTE FORMS
document.querySelectorAll("[data-quote-form]").forEach(form => {
const panel = form.closest(".contact-form-panel");
const steps = form.querySelectorAll("[data-form-step]");
const progressFill = panel.querySelector(".form-progress-fill");
const progressLabels = panel.querySelectorAll("[data-progress-label]");
const successMessage = panel.querySelector(".form-success");
const errorMessage = panel.querySelector(".form-error");
const privacyNotice = panel.querySelector(".privacy-notice");

let currentStep = 1;

function showStep(stepNumber) {
currentStep = stepNumber;

steps.forEach(step => {
step.hidden = Number(step.dataset.formStep) !== stepNumber;
});

if (progressFill) {
progressFill.style.width = stepNumber === 1 ? "50%" : "100%";
}

progressLabels.forEach(label => {
label.classList.toggle(
"active",
Number(label.dataset.progressLabel) === stepNumber
);
});
}

function validateCurrentStep() {
const currentStepElement = form.querySelector(
`[data-form-step="${currentStep}"]`
);

const fields = currentStepElement.querySelectorAll(
"input, select, textarea"
);

for (const field of fields) {
if (!field.checkValidity()) {
field.reportValidity();
field.focus();
return false;
}
}

return true;
}

form.querySelector(".form-next").addEventListener("click", () => {
if (validateCurrentStep()) {
showStep(2);
}
});

form.querySelector(".form-back").addEventListener("click", () => {
showStep(1);
});

form.addEventListener("submit", async event => {
event.preventDefault();

if (!validateCurrentStep()) {
return;
}

errorMessage.hidden = true;

const submitButton = form.querySelector('button[type="submit"]');
const originalButtonText = submitButton.textContent;

submitButton.disabled = true;
submitButton.textContent = "Submitting...";

try {
const formData = new FormData(form);

const response = await fetch("/", {
method: "POST",
headers: {
"Content-Type": "application/x-www-form-urlencoded"
},
body: new URLSearchParams(formData).toString()
});

if (!response.ok) {
throw new Error("Form submission failed.");
}

form.hidden = true;
successMessage.hidden = false;

if (privacyNotice) {
privacyNotice.hidden = true;
}

if (progressFill) {
progressFill.style.width = "100%";
}

progressLabels.forEach(label => {
label.classList.add("active");
});

} catch (error) {
errorMessage.hidden = false;
errorMessage.scrollIntoView({
behavior: "smooth",
block: "center"
});

submitButton.disabled = false;
submitButton.textContent = originalButtonText;
}
});

showStep(1);
});
