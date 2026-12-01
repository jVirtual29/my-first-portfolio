// ===============================
// PERSONALIZE THESE DETAILS
// ===============================
const PORTFOLIO_EMAIL = "johnvincent.uhlenhopp.ge2019@gmail.com";
const GITHUB_URL = "https://github.com/jVirtual29"; // Example: https://github.com/yourusername

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
const scrollProgress = document.getElementById("scrollProgress");
const backTop = document.getElementById("backTop");

document.getElementById("year").textContent = new Date().getFullYear();

// Mobile navigation
menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
});

navLinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation");
  });
});

// Scroll progress and back-to-top button
function updateScrollUI() {
  const scrollable = document.documentElement.scrollHeight - window.innerHeight;
  const progress = scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0;
  scrollProgress.style.width = `${progress}%`;
  backTop.classList.toggle("visible", window.scrollY > 450);
}
window.addEventListener("scroll", updateScrollUI, { passive: true });
updateScrollUI();

backTop.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

// Contact details
const emailDisplay = document.getElementById("emailDisplay");
const githubDisplay = document.getElementById("githubDisplay");

if (PORTFOLIO_EMAIL && PORTFOLIO_EMAIL !== "your.email@example.com") {
  emailDisplay.textContent = PORTFOLIO_EMAIL;
  emailDisplay.href = `mailto:${PORTFOLIO_EMAIL}`;
}

if (GITHUB_URL) {
  githubDisplay.textContent = GITHUB_URL.replace(/^https?:\/\//, "");
  githubDisplay.href = GITHUB_URL;
} else {
  githubDisplay.addEventListener("click", (event) => event.preventDefault());
}

// This form prepares an email in the visitor's default email application.
// It does not send or store messages on a server.
document.getElementById("contactForm").addEventListener("submit", (event) => {
  event.preventDefault();

  if (!PORTFOLIO_EMAIL || PORTFOLIO_EMAIL === "your.email@example.com") {
    document.getElementById("formNote").textContent =
      "Please add your real email address in script.js before using this form.";
    return;
  }

  const name = document.getElementById("visitorName").value.trim();
  const senderEmail = document.getElementById("visitorEmail").value.trim();
  const message = document.getElementById("visitorMessage").value.trim();

  const subject = encodeURIComponent(`Portfolio inquiry from ${name}`);
  const body = encodeURIComponent(
    `Name: ${name}\nEmail: ${senderEmail}\n\nMessage:\n${message}`
  );

  window.location.href = `mailto:${PORTFOLIO_EMAIL}?subject=${subject}&body=${body}`;
});
