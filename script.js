const yearEl = document.getElementById("year");
if (yearEl) yearEl.textContent = new Date().getFullYear();

// Fade-in sections as they scroll into view
const revealEls = document.querySelectorAll(".reveal");
const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (revealEls.length && "IntersectionObserver" in window && !prefersReducedMotion) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -8% 0px" }
  );
  revealEls.forEach((el) => observer.observe(el));
} else {
  // Fallback: show everything if IO is unavailable or motion is reduced
  revealEls.forEach((el) => el.classList.add("is-visible"));
}

// Dark/light theme toggle (persisted in localStorage; applied early in <head>)
(function () {
  const root = document.documentElement;
  const toggle = document.getElementById("themeToggle");
  if (!toggle) return;

  const syncPressed = () =>
    toggle.setAttribute(
      "aria-pressed",
      root.getAttribute("data-theme") === "light" ? "true" : "false"
    );
  syncPressed();

  toggle.addEventListener("click", () => {
    const next = root.getAttribute("data-theme") === "light" ? "dark" : "light";
    root.setAttribute("data-theme", next);
    try {
      localStorage.setItem("theme", next);
    } catch (e) {
      /* storage unavailable — theme still applies for this session */
    }
    syncPressed();
  });
})();

// Homepage skill filter: show/hide project cards by tag
(function () {
  const grid = document.getElementById("projectGrid");
  const bar = document.getElementById("filterBar");
  if (!grid || !bar) return;

  const chips = bar.querySelectorAll(".filter-chip");
  const cards = grid.querySelectorAll("[data-tags]");

  bar.addEventListener("click", (e) => {
    const chip = e.target.closest(".filter-chip");
    if (!chip) return;

    const filter = chip.dataset.filter;
    chips.forEach((c) => {
      const active = c === chip;
      c.classList.toggle("is-active", active);
      c.setAttribute("aria-pressed", active ? "true" : "false");
    });

    cards.forEach((card) => {
      const tags = (card.dataset.tags || "")
        .split(",")
        .map((t) => t.trim());
      const show = filter === "all" || tags.includes(filter);
      card.classList.toggle("is-hidden", !show);
    });
  });
})();
