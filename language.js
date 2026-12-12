// An explicit language link takes priority over the browser's default.
const url = new URL(location.href);
const routes = { en: "/", es: "/es/", ja: "/ja/" };
const choice = url.searchParams.get("lang");
const validChoice = Object.hasOwn(routes, choice);
let preferred;
try {
  preferred = localStorage.getItem("portfolio-language");
  if (validChoice) {
    localStorage.setItem("portfolio-language", choice);
  }
} catch {
  // The language links also work when storage is disabled.
}

const browserLanguage = (navigator.languages || [navigator.language])
  .map(locale => locale.toLowerCase().split("-")[0])
  .find(lang => Object.hasOwn(routes, lang));
const saved = Object.hasOwn(routes, preferred) ? preferred : browserLanguage;
const target = routes[validChoice ? choice : saved] || "/";
if (validChoice) {
  url.searchParams.delete("lang");
}
if ((validChoice || url.pathname === "/") && url.pathname !== target) {
  url.pathname = target;
  location.replace(url);
} else if (validChoice) {
  history.replaceState(null, "", url);
}

document.addEventListener("DOMContentLoaded", () => {
  const grid = document.querySelector(".grid");
  const projects = document.querySelectorAll(".legend li");
  for (const project of projects) {
    const count = Number(project.querySelector("b").textContent);
    for (let i = 0; i < count; i++) {
      const cell = document.createElement("span");
      cell.className = project.className;
      grid.append(cell);
    }
  }

  function syncSection() {
    const section = document.getElementById(location.hash.slice(1));
    if (section instanceof HTMLDetailsElement) section.open = true;
    document.querySelectorAll(".language a").forEach(link => {
      link.hash = location.hash;
    });
  }
  syncSection();
  window.addEventListener("hashchange", syncSection);
});
