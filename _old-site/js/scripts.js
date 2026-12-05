document.addEventListener("DOMContentLoaded", function () {
  // Mobile menu toggle
  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");

  menuToggle.addEventListener("click", function () {
    navLinks.classList.toggle("active");
    menuToggle.innerHTML = navLinks.classList.contains("active")
      ? '<i class="fas fa-times"></i>'
      : '<i class="fas fa-bars"></i>';
  });

  // Close mobile menu when clicking a link
  document.querySelectorAll(".nav-links a").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("active");
      menuToggle.innerHTML = '<i class="fas fa-bars"></i>';
    });
  });

  // Header scroll effect
  window.addEventListener("scroll", function () {
    const header = document.querySelector("header");
    if (window.scrollY > 100) {
      header.classList.add("scrolled");
    } else {
      header.classList.remove("scrolled");
    }

    // Update active nav link
    const sections = document.querySelectorAll("section");
    const navItems = document.querySelectorAll(".nav-links a");

    let current = "";
    sections.forEach((section) => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.clientHeight;
      if (scrollY >= sectionTop - 200) {
        current = section.getAttribute("id");
      }
    });

    navItems.forEach((item) => {
      item.classList.remove("active");
      if (item.getAttribute("href") === `#${current}`) {
        item.classList.add("active");
      }
    });
  });

  // Form submission
  // Messages are delivered to my inbox by FormSubmit (https://formsubmit.co),
  // a free service, so this static site needs no backend of its own.
  const FORM_ENDPOINT = "https://formsubmit.co/ajax/lewiswaitiki9@gmail.com";

  const contactForm = document.getElementById("contactForm");
  const formStatus = document.getElementById("formStatus");
  const submitButton = contactForm.querySelector("button[type='submit']");

  function showStatus(text, type) {
    formStatus.textContent = text;
    formStatus.className = `form-status ${type}`;
  }

  contactForm.addEventListener("submit", async function (e) {
    e.preventDefault();

    const data = Object.fromEntries(new FormData(contactForm));
    const name = data.name.trim();

    // Simple validation (the browser also checks "required" fields)
    if (!name || !data.email.trim() || !data.subject.trim() || !data.message.trim()) {
      showStatus("Please fill in all fields.", "error");
      return;
    }

    // Subject line of the email that lands in my inbox
    data._subject = `Portfolio: ${data.subject}`;
    data._template = "table";

    submitButton.disabled = true;
    submitButton.textContent = "Sending...";
    showStatus("", "");

    try {
      const response = await fetch(FORM_ENDPOINT, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(data),
      });
      const result = await response.json();

      if (!response.ok || String(result.success) !== "true") {
        throw new Error(result.message || "Request failed");
      }

      showStatus(
        `Thank you, ${name}! Your message has been sent. I'll get back to you soon.`,
        "success"
      );
      contactForm.reset();
    } catch (error) {
      console.error("Contact form error:", error);
      showStatus(
        "Sorry, your message couldn't be sent. Please email me at lewiswaitiki9@gmail.com or reach me on WhatsApp.",
        "error"
      );
    } finally {
      submitButton.disabled = false;
      submitButton.textContent = "Send Message";
    }
  });

  // Fade-in animation on scroll
  const fadeElements = document.querySelectorAll(".fade-in");

  const fadeInOnScroll = function () {
    fadeElements.forEach((element) => {
      const elementTop = element.getBoundingClientRect().top;
      const elementVisible = 150;

      if (elementTop < window.innerHeight - elementVisible) {
        element.classList.add("visible");
      }
    });
  };

  // Check on load and scroll
  fadeInOnScroll();
  window.addEventListener("scroll", fadeInOnScroll);
});
