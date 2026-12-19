/* =========================================
AMS LOGISTICS LLC
SHARED WEBSITE FUNCTIONALITY
========================================= */

// MOBILE NAVIGATION
const menuToggle = document.getElementById("menu-toggle");
const navMenu = document.getElementById("nav-menu");

if (menuToggle && navMenu) {
    function setMenuOpen(isOpen) {
        navMenu.classList.toggle("active", isOpen);
        menuToggle.setAttribute("aria-expanded", String(isOpen));
        menuToggle.setAttribute("aria-label", isOpen ? "Close navigation menu" : "Open navigation menu");
        menuToggle.textContent = isOpen ? "✕" : "☰";
    }

    menuToggle.addEventListener("click", () => {
        setMenuOpen(!navMenu.classList.contains("active"));
    });

    navMenu.querySelectorAll("a").forEach(link => {
        link.addEventListener("click", () => setMenuOpen(false));
    });

    document.addEventListener("keydown", event => {
        if (event.key === "Escape" && navMenu.classList.contains("active")) {
            setMenuOpen(false);
            menuToggle.focus();
        }
    });
}

// SECTION REVEAL ANIMATIONS
const revealElements = document.querySelectorAll(
    "main section:not(.hero-section), .service-card"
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

    const pickupDate = form.elements.namedItem("pickup-date");
    const backButton = form.querySelector(".form-back");
    let currentStep = 1;

    // Use the visitor's local calendar date, including after midnight.
    function updateMinimumDate() {
        const today = new Date();
        const month = String(today.getMonth() + 1).padStart(2, "0");
        const day = String(today.getDate()).padStart(2, "0");
        pickupDate.min = [today.getFullYear(), month, day].join("-");
    }

    updateMinimumDate();
    pickupDate.addEventListener("focus", updateMinimumDate);

    function showStep(stepNumber) {
        currentStep = stepNumber;

        steps.forEach(step => {
            step.hidden = Number(step.dataset.formStep) !== stepNumber;
        });

        if (progressFill) {
            progressFill.style.width = stepNumber === 1 ? "50%" : "100%";
        }

        progressLabels.forEach(label => {
            const active = Number(label.dataset.progressLabel) === stepNumber;
            label.classList.toggle("active", active);
            if (active) label.setAttribute("aria-current", "step");
            else label.removeAttribute("aria-current");
        });
    }

    function validateCurrentStep() {
        updateMinimumDate();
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

    function continueToShipment() {
        if (validateCurrentStep()) {
            showStep(2);
            pickupDate.focus();
        }
    }

    form.querySelector(".form-next").addEventListener("click", continueToShipment);

    backButton.addEventListener("click", () => {
        errorMessage.hidden = true;
        showStep(1);
        form.elements.namedItem("full-name").focus();
    });

    form.addEventListener("submit", async event => {
        event.preventDefault();

        // Enter on the first step should advance without sending a partial quote.
        if (currentStep === 1) {
            continueToShipment();
            return;
        }

        if (!validateCurrentStep()) {
            return;
        }

        errorMessage.hidden = true;

        const submitButton = form.querySelector('button[type="submit"]');
        const originalButtonText = submitButton.textContent;

        if (submitButton.disabled) return;
        submitButton.disabled = true;
        backButton.disabled = true;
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
            successMessage.focus();

            if (privacyNotice) {
                privacyNotice.hidden = true;
            }

            if (progressFill) {
                progressFill.style.width = "100%";
            }

            progressLabels.forEach(label => {
                label.removeAttribute("aria-current");
                label.classList.add("active");
            });

        } catch (error) {
            errorMessage.hidden = false;
            errorMessage.scrollIntoView({
                behavior: "auto",
                block: "center"
            });

            backButton.disabled = false;
            submitButton.disabled = false;
            submitButton.textContent = originalButtonText;
        }
    });

    showStep(1);
});
