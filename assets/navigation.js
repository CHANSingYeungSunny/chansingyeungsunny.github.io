const header = document.querySelector(".site-header");
const menu = header.querySelector(".nav-menu");
const summary = menu.querySelector("summary");

function updateProgress() {
  const root = document.documentElement;
  const range = root.scrollHeight - root.clientHeight;
  const progress = range > 0 ? Math.min(100, Math.max(0, scrollY / range * 100)) : 0;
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
addEventListener("scroll", updateProgress, { passive: true });
addEventListener("resize", updateLayout);
if ("ResizeObserver" in window) {
  const size = new ResizeObserver(updateLayout);
  size.observe(header);
  size.observe(document.body);
}
updateLayout();
