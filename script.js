const form = document.getElementById("enquiryForm");
const menuToggle = document.getElementById("menuToggle");
const nav = document.getElementById("nav");
const whatsappNumber = "2348174233424";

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

form.addEventListener("submit", event => {
  event.preventDefault();

  const name = document.getElementById("fullName").value.trim();
  const level = document.getElementById("level").value;
  const course = document.getElementById("course").value;
  const availability = document.getElementById("availability").value.trim();
  const goal = document.getElementById("goal").value.trim();
  const error = document.getElementById("formError");

  if (!name || !level || !course || !availability) {
    error.textContent = "Please complete all required fields.";
    return;
  }

  error.textContent = "";

  const message = [
    "Bonjour with Sammie — French Programme Enquiry",
    "",
    `Full name: ${name}`,
    `Current French level: ${level}`,
    `Course of interest: ${course}`,
    `Preferred days / time: ${availability}`,
    `Learning goal: ${goal || "Not specified"}`,
    "",
    "Hello Sammie, I would like to know more about joining your French programme. Thank you!"
  ].join("\n");

  const whatsappURL = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
  window.open(whatsappURL, "_blank", "noopener");
});

document.getElementById("year").textContent = new Date().getFullYear();
