const root = document.documentElement;
const slips = [...document.querySelectorAll(".slip")];

function pick(slip) {
  root.dataset.theme = slip.dataset.pick;
  for (const other of slips) other.setAttribute("aria-pressed", String(other === slip));
  try {
    sessionStorage.setItem("theme", slip.dataset.pick);
  } catch {
    // Private windows can refuse storage. The choice then lasts for this page only.
  }
}

for (const slip of slips) slip.addEventListener("click", () => pick(slip));

const current = slips.find((slip) => slip.dataset.pick === root.dataset.theme);
if (current) pick(current);

for (const card of document.querySelectorAll(".card")) {
  const button = card.querySelector("button");
  button?.addEventListener("click", () => {
    const total = Number(card.dataset.total);
    const at = Math.min(total, Number(card.dataset.at) + 1);
    card.dataset.at = at;
    card.querySelector("output").textContent = `${at} / ${total}`;
    card.querySelector(".meter i").style.width = `${(at / total) * 100}%`;
    if (at === total) {
      button.textContent = "Done";
      button.disabled = true;
    }
  });
}
