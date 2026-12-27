/* =================================
   1. MOBILE NAVIGATION
================================= */

const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

// Toggle mobile menu
if (menuToggle && navLinks) {
  menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("active");

    const isOpen = navLinks.classList.contains("active");

    menuToggle.setAttribute("aria-expanded", isOpen);
    menuToggle.textContent = isOpen ? "✕" : "☰";
  });

  // Close menu after clicking a navigation link
  document.querySelectorAll(".nav-links a").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("active");
      menuToggle.textContent = "☰";
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });
}

/* =================================
   2. CONTACT FORM + FORMSPREE
================================= */

const contactForm = document.getElementById("contactForm");
const formStatus = document.getElementById("formStatus");

if (contactForm && formStatus) {
  contactForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    // Get input values
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();

    // Clear previous status
    formStatus.textContent = "";

    // Validate name
    if (name.length < 2) {
      formStatus.textContent = "Please enter a valid name.";
      formStatus.style.color = "#ef4444";
      return;
    }

    // Validate email
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {
      formStatus.textContent = "Please enter a valid email address.";

      formStatus.style.color = "#ef4444";
      return;
    }

    // Validate message
    if (message.length < 10) {
      formStatus.textContent = "Message must contain at least 10 characters.";

      formStatus.style.color = "#ef4444";
      return;
    }

    const submitButton = contactForm.querySelector('button[type="submit"]');

    // Disable button while sending
    submitButton.disabled = true;
    submitButton.textContent = "Sending...";

    try {
      // Send form data to Formspree
      const response = await fetch(contactForm.action, {
        method: "POST",

        body: new FormData(contactForm),

        headers: {
          Accept: "application/json",
        },
      });

      if (response.ok) {
        formStatus.textContent =
          "Message sent successfully! Thank you for contacting me.";

        formStatus.style.color = "#22c55e";

        // Clear form after successful submission
        contactForm.reset();
      } else {
        formStatus.textContent =
          "Unable to send your message. Please try again.";

        formStatus.style.color = "#ef4444";
      }
    } catch (error) {
      formStatus.textContent =
        "Network error. Please check your internet connection.";

      formStatus.style.color = "#ef4444";
    } finally {
      submitButton.disabled = false;
      submitButton.textContent = "Send Message";
    }
  });
}

/* =================================
   3. PROJECT DETAILS MODAL
================================= */

const projectModal = document.getElementById("projectModal");
const modalClose = document.getElementById("modalClose");
const modalTitle = document.getElementById("modalTitle");
const modalDescription = document.getElementById("modalDescription");
const modalTech = document.getElementById("modalTech");

let previouslyFocusedElement = null;

// Project information
const projectDetails = {
  agninetra: {
    title: "AGNINETRA",
    description:
      "An intelligent thermal-threat detection and industrial fire monitoring platform using NASA FIRMS, OpenStreetMap and satellite data. It identifies persistent thermal sources and provides explainable risk intelligence through an interactive GIS dashboard.",
    technologies: [
      "React",
      "Node.js",
      "FastAPI",
      "PostgreSQL",
      "Leaflet",
      "GIS",
    ],
  },

  ecotrack: {
    title: "Smart E-Waste Management System",
    description:
      "A web-based platform designed to streamline electronic waste management and encourage responsible e-waste collection and disposal.",
    technologies: ["HTML", "CSS", "JavaScript"],
  },
};

// Open modal
document.querySelectorAll(".view-details").forEach((button) => {
  button.addEventListener("click", () => {
    const projectId = button.dataset.project;
    const project = projectDetails[projectId];

    if (!project) return;

    previouslyFocusedElement = button;

    modalTitle.textContent = project.title;
    modalDescription.textContent = project.description;

    modalTech.innerHTML = "";

    project.technologies.forEach((technology) => {
      const techTag = document.createElement("span");
      techTag.textContent = technology;
      modalTech.appendChild(techTag);
    });

    projectModal.classList.add("active");
    projectModal.setAttribute("aria-hidden", "false");

    // Move keyboard focus inside the modal
    modalClose.focus();
  });
});

// Close modal function
function closeProjectModal() {
  if (!projectModal.classList.contains("active")) return;

  projectModal.classList.remove("active");
  projectModal.setAttribute("aria-hidden", "true");

  // Return focus to the button that opened the modal
  if (previouslyFocusedElement) {
    previouslyFocusedElement.focus();
  }
}

// Close button
modalClose.addEventListener("click", closeProjectModal);

// Close when clicking outside modal content
projectModal.addEventListener("click", (event) => {
  if (event.target === projectModal) {
    closeProjectModal();
  }
});

// Keyboard accessibility
document.addEventListener("keydown", (event) => {
  if (!projectModal.classList.contains("active")) return;

  // Escape closes the modal
  if (event.key === "Escape") {
    closeProjectModal();
    return;
  }

  // Keep keyboard focus inside the modal
  if (event.key === "Tab") {
    const focusableElements = projectModal.querySelectorAll(
      'button:not([disabled]), a[href], input:not([disabled]), textarea:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])',
    );

    const firstElement = focusableElements[0];
    const lastElement = focusableElements[focusableElements.length - 1];

    if (!firstElement || !lastElement) {
      event.preventDefault();
      return;
    }

    if (event.shiftKey && document.activeElement === firstElement) {
      event.preventDefault();
      lastElement.focus();
    } else if (!event.shiftKey && document.activeElement === lastElement) {
      event.preventDefault();
      firstElement.focus();
    }
  }
});
