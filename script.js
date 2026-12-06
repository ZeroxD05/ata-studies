const legalContent = {
  impressum: {
    title: "Impressum",
    body: `
      <h3>Angaben gemäß § 5 DDG</h3>
      <p>Ata Zeran<br>Reclamstraße 4<br>22111 Hamburg</p>
      <h3>Kontakt</h3>
      <p>Telefon: <a href="tel:+4915753515471">0157 53515471</a><br>
      E-Mail: <a href="mailto:ata2005hh@gmail.com">ata2005hh@gmail.com</a></p>
      <h3>Verantwortlich für den Inhalt</h3>
      <p>Ata Zeran<br>Reclamstraße 4<br>22111 Hamburg</p>
      <h3>Haftung für Inhalte</h3>
      <p>Als Diensteanbieter bin ich für eigene Inhalte auf diesen Seiten nach den allgemeinen Gesetzen verantwortlich. Für fremde Inhalte, auf die über Links verwiesen wird, übernehme ich keine Gewähr.</p>
    `
  },
  datenschutz: {
    title: "Datenschutzerklärung",
    body: `
      <h3>1. Verantwortlicher</h3>
      <p>Ata Zeran, Reclamstraße 4, 22111 Hamburg<br>
      E-Mail: <a href="mailto:ata2005hh@gmail.com">ata2005hh@gmail.com</a></p>
      <h3>2. Zugriffsdaten</h3>
      <p>Beim Besuch dieser Website können technisch notwendige Verbindungsdaten (z. B. IP-Adresse, Zeitpunkt, aufgerufene Seite) durch den Hosting-Anbieter verarbeitet werden. Die Verarbeitung dient dem sicheren und stabilen Betrieb der Website.</p>
      <h3>3. Cookies</h3>
      <p>Diese Website verwendet keine optionalen Tracking-Cookies oder Analysewerkzeuge. Technisch notwendige Speichervorgänge werden nur dort eingesetzt, wo dies für den Betrieb der Website erforderlich ist.</p>
      <h3>4. Externe Links</h3>
      <p>Bei Klick auf einen Link zu TikTok oder beim Öffnen der E-Mail-Verbindung verlassen Sie diese Website. Für deren Datenverarbeitung gelten die jeweiligen Datenschutzbestimmungen der externen Dienste.</p>
      <h3>5. Ihre Rechte</h3>
      <p>Sie haben das Recht auf Auskunft, Berichtigung, Löschung, Einschränkung der Verarbeitung, Datenübertragbarkeit und Widerspruch. Zudem steht Ihnen ein Beschwerderecht bei einer Datenschutzaufsichtsbehörde zu.</p>
      <h3>6. Kontakt</h3>
      <p>Für Fragen zum Datenschutz wenden Sie sich per E-Mail an <a href="mailto:ata2005hh@gmail.com">ata2005hh@gmail.com</a>.</p>
    `
  },
  agb: {
    title: "Allgemeine Geschäftsbedingungen",
    body: `
      <h3>1. Geltungsbereich</h3>
      <p>Diese Allgemeinen Geschäftsbedingungen gelten für die Nutzung dieser Website und die über die angebotenen Kontaktmöglichkeiten anbahnbaren Leistungen von Ata Zeran.</p>
      <h3>2. Leistungen und Inhalte</h3>
      <p>Die Website informiert über den TikTok-Kanal ata_studies und stellt allgemeine Lern- und Motivationsinhalte bereit. Es besteht kein Anspruch auf eine bestimmte Reichweite, Verfügbarkeit oder einen konkreten Lernerfolg.</p>
      <h3>3. Kontakt und Anfragen</h3>
      <p>Unverbindliche Anfragen können per E-Mail oder Telefon gestellt werden. Ein Vertrag kommt erst zustande, wenn die Leistungen schriftlich und eindeutig vereinbart wurden.</p>
      <h3>4. Urheberrecht</h3>
      <p>Inhalte, Texte und Gestaltungen dieser Website dürfen nur mit vorheriger Zustimmung verwendet werden. Dies gilt nicht für Inhalte, die ausdrücklich zur freien Nutzung gekennzeichnet sind.</p>
      <h3>5. Haftung</h3>
      <p>Die bereitgestellten Informationen dienen allgemeinen Zwecken und ersetzen keine individuelle fachliche Beratung. Für Schäden, die aus der Nutzung oder Nichtnutzung der Inhalte entstehen, wird keine Haftung übernommen, soweit gesetzlich zulässig.</p>
      <h3>6. Schlussbestimmungen</h3>
      <p>Es gilt deutsches Recht. Sollte eine Bestimmung unwirksam sein, bleibt die Wirksamkeit der übrigen Regelungen unberührt.</p>
    `
  }
};

const modal = document.getElementById("legal-modal");
const modalTitle = document.getElementById("modal-title");
const modalBody = document.getElementById("modal-body");

document.querySelectorAll("[data-modal]").forEach((button) => {
  button.addEventListener("click", () => {
    const content = legalContent[button.dataset.modal];
    modalTitle.textContent = content.title;
    modalBody.innerHTML = content.body;
    modal.showModal();
  });
});

document.getElementById("modal-close").addEventListener("click", () => modal.close());
modal.addEventListener("click", (event) => {
  if (event.target === modal) modal.close();
});

const cookieBanner = document.getElementById("cookie-banner");
const cookieChoice = localStorage.getItem("ata_cookie_choice");
if (cookieChoice) cookieBanner.classList.add("hidden");

document.getElementById("cookie-accept").addEventListener("click", () => {
  localStorage.setItem("ata_cookie_choice", "accepted");
  cookieBanner.classList.add("hidden");
});

document.getElementById("cookie-settings").addEventListener("click", () => {
  modalTitle.textContent = "Cookie-Details";
  modalBody.innerHTML = `
    <h3>Technisch notwendige Daten</h3>
    <p>Diese Website nutzt keine Analyse-, Werbe- oder Social-Media-Cookies.</p>
    <h3>Lokale Speicherung</h3>
    <p>Deine Auswahl zum Cookie-Hinweis wird ausschließlich lokal in deinem Browser gespeichert. Es werden keine Inhalte an ata_studies übertragen.</p>
  `;
  modal.showModal();
});

document.getElementById("year").textContent = new Date().getFullYear();
