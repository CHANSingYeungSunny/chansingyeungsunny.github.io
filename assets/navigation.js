const header = document.querySelector(".site-header");
const menu = header.querySelector(".nav-menu");
const summary = menu.querySelector("summary");

const sectionLinks = [...header.querySelectorAll('nav a[href^="#"]')];
const sections = [...new Set(sectionLinks.map(a => document.getElementById(a.hash.slice(1))))].filter(Boolean);
let currentSection;

function markSection(range) {
  if (!sections.length) return;
  const top = header.offsetHeight;
  const marker = top + Math.min(240, (innerHeight - top) / 3);
  let current;
  for (const section of sections) {
    if (section.getBoundingClientRect().top <= marker) current = section;
  }
  // Short sections may share the same scroll position near the footer.
  if (range - scrollY <= 1) {
    const target = sections.find(section => "#" + section.id === location.hash);
    current = target && target.getBoundingClientRect().top >= top
      ? target
      : sections[sections.length - 1];
  }
  if (current === currentSection) return;
  currentSection = current;
  for (const link of sectionLinks) {
    if (current && link.hash === "#" + current.id) link.setAttribute("aria-current", "location");
    else link.removeAttribute("aria-current");
  }
}

function updateProgress() {
  const root = document.documentElement;
  const range = root.scrollHeight - root.clientHeight;
  const progress = range > 0 ? Math.min(100, Math.max(0, scrollY / range * 100)) : 0;
  markSection(range);
  header.style.setProperty("--page-progress", progress + "%");
}

function updateLayout() {
  if (menu.open && !menu.getClientRects().length) menu.open = false;
  document.documentElement.style.setProperty("--header-height", header.offsetHeight + "px");
  updateProgress();
}

menu.addEventListener("click", (event) => {
  if (event.target.closest("a")) menu.open = false;
});
document.addEventListener("click", (event) => {
  if (menu.open && !menu.contains(event.target)) menu.open = false;
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && menu.open) {
    menu.open = false;
    summary.focus();
  }
});
addEventListener("hashchange", updateProgress);
addEventListener("pageshow", updateLayout);
addEventListener("scroll", updateProgress, { passive: true });
addEventListener("resize", updateLayout);
if ("ResizeObserver" in window) {
  const size = new ResizeObserver(updateLayout);
  size.observe(header);
  size.observe(document.body);
}
updateLayout();
