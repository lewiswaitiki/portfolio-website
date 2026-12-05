// Sends the contact form to my inbox through FormSubmit (https://formsubmit.co),
// a free service, so this static site needs no backend of its own.
// The form is already activated for this email address.
const FORM_ENDPOINT = "https://formsubmit.co/ajax/lewiswaitiki9@gmail.com";

export function setupContactForm() {
  const form = document.getElementById("contact-form") as HTMLFormElement | null;
  if (!form) return;

  const status = document.getElementById("form-status")!;
  const button = form.querySelector<HTMLButtonElement>("button[type='submit']")!;
  const label = button.querySelector<HTMLElement>("[data-label]")!;

  function showStatus(text: string, ok: boolean) {
    status.textContent = text;
    status.className = `min-h-6 text-center text-sm ${ok ? "text-emerald-400" : "text-red-400"}`;
  }

  form.addEventListener("submit", async (event) => {
    event.preventDefault();

    // Let the browser check "required" and email format, and show its own hints
    if (!form.reportValidity()) return;

    // FormData reads every field with a `name`; we turn it into a plain object
    const data = Object.fromEntries(new FormData(form)) as Record<string, string>;
    data._subject = `Portfolio: ${data.subject}`;
    data._template = "table";

    button.disabled = true;
    label.textContent = "Sending...";
    status.textContent = "";

    try {
      const response = await fetch(FORM_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(data),
      });
      const result = await response.json();

      if (!response.ok || String(result.success) !== "true") {
        throw new Error(result.message || "Request failed");
      }

      showStatus(`Thank you, ${data.name}! Your message has been sent. I'll get back to you soon.`, true);
      form.reset();
    } catch (error) {
      console.error("Contact form error:", error);
      showStatus(
        "Sorry, your message couldn't be sent. Please email me at lewiswaitiki9@gmail.com or reach me on WhatsApp.",
        false,
      );
    } finally {
      button.disabled = false;
      label.textContent = "Send message";
    }
  });
}
