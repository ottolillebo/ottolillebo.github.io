const languageButtons = document.querySelectorAll("[data-lang-button]");
const translatedElements = document.querySelectorAll("[data-nb][data-en]");

function setLanguage(language) {
  const selected = language === "en" ? "en" : "nb";
  document.documentElement.lang = selected;

  translatedElements.forEach((element) => {
    element.textContent = element.dataset[selected];
  });

  // Alt-tekst på figurer følger språkvalget (data-alt-nb / data-alt-en).
  document.querySelectorAll("img[data-alt-nb][data-alt-en]").forEach((image) => {
    image.alt = selected === "en" ? image.dataset.altEn : image.dataset.altNb;
  });

  // Figurer med tekst i bildet har en egen fil per språk (data-src-nb / data-src-en).
  document.querySelectorAll("img[data-src-nb][data-src-en]").forEach((image) => {
    image.src = selected === "en" ? image.dataset.srcEn : image.dataset.srcNb;
  });

  languageButtons.forEach((button) => {
    button.setAttribute("aria-pressed", String(button.dataset.langButton === selected));
  });

  try {
    localStorage.setItem("language", selected);
  } catch {
    // The page works normally when storage is unavailable.
  }
}

languageButtons.forEach((button) => {
  button.addEventListener("click", () => setLanguage(button.dataset.langButton));
});

const year = document.querySelector("#year");
if (year) year.textContent = new Date().getFullYear();

let preferredLanguage = "nb";
try {
  preferredLanguage = localStorage.getItem("language") || "nb";
} catch {
  preferredLanguage = "nb";
}

setLanguage(preferredLanguage);
