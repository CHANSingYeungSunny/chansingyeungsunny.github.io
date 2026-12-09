for (const gallery of document.querySelectorAll(".award-gallery")) {
  const track = gallery.querySelector(".gallery-track");
  const controls = gallery.querySelector(".gallery-controls");
  const buttons = [...controls.querySelectorAll("button")];
  const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)");

  function updateCurrent() {
    const current = Math.round(track.scrollLeft / track.clientWidth);
    for (const [index, button] of buttons.entries()) {
      button.setAttribute("aria-current", String(index === current));
    }
  }

  for (const [index, button] of buttons.entries()) {
    button.addEventListener("click", () => {
      track.scrollTo({
        left: index * track.clientWidth,
        behavior: reduceMotion.matches ? "instant" : "smooth",
      });
    });
  }
  track.addEventListener("scroll", updateCurrent, { passive: true });
  if ("ResizeObserver" in window) {
    const observer = new ResizeObserver(updateCurrent);
    observer.observe(track);
  }
  controls.hidden = false;
  updateCurrent();
}
