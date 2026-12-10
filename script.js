"use strict";
const filters = document.querySelectorAll(".filter");
const cases = document.querySelectorAll(".case");
const result = document.getElementById("result");
filters.forEach(button => button.addEventListener("click", () => {
  const key = button.dataset.filter;
  filters.forEach(item => {
    const active = item === button;
    item.classList.toggle("active", active);
    item.setAttribute("aria-pressed", String(active));
  });
  let count = 0;
  cases.forEach(card => {
    const show = key === "all" || card.dataset.categories.split(" ").includes(key);
    card.hidden = !show;
    if (show) count++;
  });
  result.textContent = count + (count === 1 ? " case encontrado" : " cases encontrados");
}));
