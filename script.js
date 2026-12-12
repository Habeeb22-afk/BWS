
const CONSULTATION_FORM_URL = "https://forms.gle/RHPfSVEtL5oCeGhDA";

const form = document.getElementById("enquiryForm");
const menuToggle = document.getElementById("menuToggle");
const nav = document.getElementById("nav");

menuToggle.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
  menuToggle.textContent = isOpen ? "×" : "☰";
});

nav.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    nav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation");
    menuToggle.textContent = "☰";
  });
});

form.addEventListener("submit", async event => {
  event.preventDefault();

  const error = document.getElementById("formError");
  const success = document.getElementById("formSuccess");
  const button = form.querySelector("button[type='submit']");
  error.textContent = "";
  success.textContent = "";

  const name = document.getElementById("fullName").value.trim();
  const phone = document.getElementById("phone").value.trim();
  const level = document.getElementById("level").value;
  const course = document.getElementById("course").value;
  const availability = document.getElementById("availability").value.trim();

  if (!name || !phone || !level || !course || !availability) {
    error.textContent = "Please complete all required fields.";
    return;
  }

  if (phone.replace(/\D/g, "").length < 10) {
    error.textContent = "Please enter a valid phone number.";
    return;
  }

  button.disabled = true;
  const originalText = button.innerHTML;
  button.textContent = "Sending...";

  try {
    const response = await fetch("/", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams(new FormData(form)).toString()
    });

    if (!response.ok) throw new Error("Submission failed");

    form.reset();
    success.textContent = "Thank you! Bonjour with Sammie will be in touch shortly.";
  } catch (err) {
    error.textContent = "Sorry, something went wrong. Please email bonjourwithsammie@gmail.com.";
  } finally {
    button.disabled = false;
    button.innerHTML = originalText;
  }
});

document.getElementById("year").textContent = new Date().getFullYear();


/* ==========================================================================
   Free consultation: show the buttons and point them to the Google Form
   ========================================================================== */
if (CONSULTATION_FORM_URL) {
  document.querySelectorAll("[data-consult]").forEach(el => { el.hidden = false; });
  document.querySelectorAll("[data-consult-link]").forEach(a => { a.href = CONSULTATION_FORM_URL; });

  // Floating button: visible after scrolling down, hidden once the enquiry form section is reached
  const floatCta = document.querySelector(".float-cta");
  const contact = document.getElementById("contact");

  function updateFloatCta() {
    const nearContact = contact.getBoundingClientRect().top < window.innerHeight - 100;
    floatCta.classList.toggle("show", window.scrollY > 500 && !nearContact);
  }

  window.addEventListener("scroll", updateFloatCta, { passive: true });
  window.addEventListener("resize", updateFloatCta);
  updateFloatCta();
}
