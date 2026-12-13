const previews = [...document.querySelectorAll(".preview[data-title]")];
let active;

function pauseActive() {
  active?.querySelector("video").pause();
}

for (const preview of previews) {
  const button = preview.querySelector("button");
  const video = preview.querySelector("video");
  const title = preview.dataset.title;

  function label(action) {
    const icon = action === "Play" || action === "Pause";
    if (icon) button.dataset.state = action.toLowerCase();
    else delete button.dataset.state;
    button.textContent = icon ? "" : action;
    button.setAttribute("aria-label", action + " preview of " + title);
  }

  label("Play");
  button.hidden = false;
  video.addEventListener("playing", () => {
    video.hidden = false;
    label("Pause");
  });
  video.addEventListener("pause", () => label("Play"));
  video.addEventListener("error", () => {
    video.hidden = true;
    delete button.dataset.state;
    button.textContent = "Unavailable";
    button.setAttribute("aria-label", "Preview unavailable for " + title);
    button.disabled = true;
  });

  // The entire cover is a touch target. The native button handles the keyboard.
  preview.addEventListener("click", async () => {
    if (button.disabled) return;
    if (active === preview && !video.paused) {
      video.pause();
      return;
    }
    pauseActive();
    active = preview;
    if (!video.src) video.src = video.dataset.src;
    try {
      await video.play();
    } catch (error) {
      if (error.name !== "AbortError" && !video.error) {
        video.hidden = true;
        label("Retry");
      }
    }
  });
}

document.querySelector(".filters").addEventListener("click", () => {
  if (active?.closest(".card").hidden) pauseActive();
});

document.addEventListener("visibilitychange", () => {
  if (document.hidden) pauseActive();
});

if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting && entry.target === active) pauseActive();
    }
  });
  previews.forEach((preview) => observer.observe(preview));
}
