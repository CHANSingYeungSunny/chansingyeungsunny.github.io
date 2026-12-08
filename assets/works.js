const filters = document.querySelector(".filters");
const buttons = [...filters.querySelectorAll("button")];
const cards = [...document.querySelectorAll(".card")];
const heading = document.querySelector("#works h2");
function showProjects(filter) {
  for (const card of cards) {
    const visible =
      filter === "All" ||
      filter === card.dataset.category ||
      (filter === "Selected" && card.dataset.selected === "true");
    card.hidden = !visible;
  }
  buttons.forEach((button) =>
    button.setAttribute(
      "aria-pressed",
      String(button.dataset.filter === filter),
    ),
  );
  heading.textContent = {
    All: "All work",
    Selected: "Selected work",
    Research: "Research projects",
    Engineering: "Engineering projects",
  }[filter];
}
buttons.forEach((button) =>
  button.addEventListener("click", () => showProjects(button.dataset.filter)),
);
showProjects("Selected");
filters.hidden = false;
