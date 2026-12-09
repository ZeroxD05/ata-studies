const cookieBanner = document.getElementById("cookie-banner");
const cookieChoice = localStorage.getItem("ata_cookie_choice");
if (cookieChoice) cookieBanner.classList.add("hidden");

document.getElementById("cookie-accept").addEventListener("click", () => {
  localStorage.setItem("ata_cookie_choice", "accepted");
  cookieBanner.classList.add("hidden");
});

document.getElementById("year").textContent = new Date().getFullYear();

const nav = document.querySelector(".nav");
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const enterTargets = document.querySelectorAll(".nav, .hero-copy, .hero-art, .ticker");

if (!reduceMotion) {
  enterTargets.forEach((target) => target.classList.add("enter-ready"));

  if ("IntersectionObserver" in window) {
    const revealTargets = document.querySelectorAll(
      ".content, .topics-heading, .topic-card, .follow-cta, footer"
    );
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });

    revealTargets.forEach((target) => {
      target.classList.add("scroll-reveal");
      revealObserver.observe(target);
    });
  }
}

const updateNav = () => {
  nav.classList.toggle("is-scrolled", window.scrollY > 24);
};

window.addEventListener("scroll", updateNav, { passive: true });
updateNav();
