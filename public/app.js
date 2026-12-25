import { resources, categories } from "./resources.js";

const grid = document.querySelector("#resource-grid");
const chips = document.querySelector("#filter-chips");
const searchInput = document.querySelector("#search-input");
const searchForm = document.querySelector("#search-form");
const resultsLabel = document.querySelector("#results-label");
const clearButton = document.querySelector("#clear-filters");
const emptyState = document.querySelector("#empty-state");
const dialog = document.querySelector("#resource-dialog");
const dialogContent = document.querySelector("#dialog-content");
let activeCategory = "All tools";
let query = "";

const escapeHTML = value => String(value).replace(/[&<>"']/g, char => ({
  "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;"
}[char]));

function renderFilters() {
  chips.innerHTML = categories.map(category => `
    <button class="filter-chip ${category === activeCategory ? "is-active" : ""}"
      type="button" data-category="${escapeHTML(category)}"
      aria-pressed="${category === activeCategory}">
      ${escapeHTML(category)}
    </button>`).join("");
}

function cardMarkup(item, index) {
  return `
    <article class="resource-card" style="--card-index:${index}">
      <button class="card-open" type="button" data-open="${escapeHTML(item.id)}" aria-label="View details for ${escapeHTML(item.name)}">
        <div class="card-topline"><span class="resource-category">${escapeHTML(item.category)}</span><span class="card-external">↗</span></div>
        <div class="resource-brand brand-${escapeHTML(item.tone)}">${escapeHTML(item.mark)}</div>
        <h3>${escapeHTML(item.name)}</h3>
        <p>${escapeHTML(item.description)}</p>
        <div class="card-bottom"><span>EXPLORE RESOURCE</span><span class="card-arrow">↗</span></div>
      </button>
    </article>`;
}

function render() {
  const normalized = query.trim().toLowerCase();
  const matches = resources.filter(item => {
    const categoryMatch = activeCategory === "All tools" || item.category === activeCategory;
    const haystack = [item.name, item.category, item.description, item.use, item.audience, ...item.tags].join(" ").toLowerCase();
    return categoryMatch && (!normalized || haystack.includes(normalized));
  });
  grid.innerHTML = matches.map(cardMarkup).join("");
  emptyState.hidden = matches.length > 0;
  grid.hidden = matches.length === 0;
  resultsLabel.textContent = normalized || activeCategory !== "All tools"
    ? `${matches.length} ${matches.length === 1 ? "RESOURCE" : "RESOURCES"} FOUND`
    : "A FEW GOOD PLACES TO START";
  clearButton.hidden = !normalized && activeCategory === "All tools";
  document.querySelector("#resource-count").textContent = String(resources.length).padStart(2, "0");
}

function resetFilters() {
  activeCategory = "All tools";
  query = "";
  searchInput.value = "";
  renderFilters();
  render();
}

function openDetails(id) {
  const item = resources.find(resource => resource.id === id);
  if (!item) return;
  dialogContent.innerHTML = `
    <div class="dialog-kicker">${escapeHTML(item.category)} <span>✳</span></div>
    <div class="dialog-brand brand-${escapeHTML(item.tone)}">${escapeHTML(item.mark)}</div>
    <h2 id="dialog-title">${escapeHTML(item.name)}</h2>
    <p class="dialog-description">${escapeHTML(item.description)}</p>
    <div class="dialog-details">
      <div><span>HOW TEACHERS CAN USE IT</span><p>${escapeHTML(item.use)}</p></div>
      <div><span>SUBJECTS & LEARNERS</span><p>${escapeHTML(item.audience)}</p></div>
      <div><span>PRICING & ACCESS</span><p>${escapeHTML(item.pricing)}</p></div>
      ${item.license ? `<div><span>LICENCE & OWNERSHIP</span><p>${escapeHTML(item.license)}</p></div>` : ""}
      ${item.access ? `<div><span>HOW IT WORKS</span><p>${escapeHTML(item.access)}</p></div>` : ""}
    </div>
    <div class="dialog-actions"><a class="button button-dark dialog-visit" href="${escapeHTML(item.url)}" target="_blank" rel="noopener noreferrer">Visit official website <span>↗</span></a>
      ${item.tutorial ? `<a class="button button-outline dialog-visit" href="${escapeHTML(item.tutorial)}" target="_blank" rel="noopener noreferrer">How-to guides <span>↗</span></a>` : ""}
      ${item.video ? `<a class="text-link dialog-video" href="${escapeHTML(item.video)}" target="_blank" rel="noopener noreferrer">Watch video tutorials ↗</a>` : ""}</div>
    <p class="dialog-note">Opens the resource's official website in a new tab. Pricing, features and licence terms can change; check the provider for current details before adopting or redistributing materials.</p>`;
  if (typeof dialog.showModal === "function") dialog.showModal();
}

chips.addEventListener("click", event => {
  const button = event.target.closest("[data-category]");
  if (!button) return;
  activeCategory = button.dataset.category;
  renderFilters();
  render();
});
searchForm.addEventListener("submit", event => {
  event.preventDefault();
  query = searchInput.value;
  render();
});
searchInput.addEventListener("input", () => {
  query = searchInput.value;
  render();
});
clearButton.addEventListener("click", resetFilters);
document.querySelector("#empty-clear").addEventListener("click", resetFilters);
grid.addEventListener("click", event => {
  const button = event.target.closest("[data-open]");
  if (button) openDetails(button.dataset.open);
});
dialog.addEventListener("click", event => {
  if (event.target === dialog) dialog.close();
});
dialog.querySelector(".dialog-close").addEventListener("click", () => dialog.close());

document.querySelectorAll(".category-card").forEach(card => {
  card.addEventListener("click", () => {
    activeCategory = card.dataset.category;
    renderFilters();
    render();
  });
});

const menuToggle = document.querySelector(".menu-toggle");
const nav = document.querySelector(".main-nav");
menuToggle.addEventListener("click", () => {
  const expanded = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!expanded));
  nav.classList.toggle("nav-open", !expanded);
});
nav.addEventListener("click", event => {
  if (event.target.closest("a")) {
    nav.classList.remove("nav-open");
    menuToggle.setAttribute("aria-expanded", "false");
  }
});

document.querySelector("#year").textContent = new Date().getFullYear();
renderFilters();
render();

// Progressive reveal, scroll polish and gentle hero depth.
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const revealTargets = [
  ".search-heading",".search-box",".filter-row",".results-meta",".resource-grid",".directory-foot",
  ".categories-heading",".category-grid",".caribbean-content > .section-kicker",".caribbean-layout",
  ".island-links",".caribbean-footnote",".manifesto-mark",".manifesto-main",".manifesto-aside",
  ".closing-cta > div",".closing-cta > .button"
];
if (!reduceMotion && "IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("is-visible");
      revealObserver.unobserve(entry.target);
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -35px 0px" });
  revealTargets.forEach(selector => document.querySelectorAll(selector).forEach((element,index) => {
    element.classList.add("reveal");
    element.style.setProperty("--reveal-delay", `${Math.min(index,5)*75}ms`);
    revealObserver.observe(element);
  }));
}
const header = document.querySelector(".site-header");
let scrollTicking = false;
const updateScrollEffects = () => {
  const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
  const progress = maxScroll > 0 ? (window.scrollY / maxScroll) * 100 : 0;
  document.documentElement.style.setProperty("--scroll-progress", `${progress}%`);
  header.classList.toggle("is-scrolled", window.scrollY > 12);
  scrollTicking = false;
};
window.addEventListener("scroll", () => {
  if (!scrollTicking) {
    window.requestAnimationFrame(updateScrollEffects);
    scrollTicking = true;
  }
}, { passive: true });
updateScrollEffects();
if (!reduceMotion && window.matchMedia("(pointer:fine)").matches) {
  const heroArt = document.querySelector(".hero-art");
  heroArt.addEventListener("pointermove", event => {
    const bounds = heroArt.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width - .5;
    const y = (event.clientY - bounds.top) / bounds.height - .5;
    heroArt.style.setProperty("--pointer-x", `${x * 9}px`);
    heroArt.style.setProperty("--pointer-y", `${y * 9}px`);
  });
  heroArt.addEventListener("pointerleave", () => {
    heroArt.style.setProperty("--pointer-x", "0px");
    heroArt.style.setProperty("--pointer-y", "0px");
  });
}
