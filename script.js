const cookieBanner = document.getElementById("cookie-banner");
const cookieChoice = localStorage.getItem("ata_cookie_choice");
if (cookieChoice) cookieBanner.classList.add("hidden");

document.getElementById("cookie-accept").addEventListener("click", () => {
  localStorage.setItem("ata_cookie_choice", "accepted");
  cookieBanner.classList.add("hidden");
});

document.getElementById("year").textContent = new Date().getFullYear();
