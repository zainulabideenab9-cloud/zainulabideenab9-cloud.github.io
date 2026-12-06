const lines = [
  "LLMs | RAG | Agents | ML Products",
  "ML Pipelines | AI Products | Data Systems",
  "I don't study data — I engineer with it."
];
const typing = document.getElementById("typing");
let lineIndex = 0;
let charIndex = 0;
let deleting = false;

function tick() {
  if (!typing) return;
  const current = lines[lineIndex];
  typing.textContent = current.slice(0, charIndex);
  if (!deleting && charIndex < current.length) {
    charIndex += 1;
    setTimeout(tick, 55);
    return;
  }
  if (!deleting && charIndex === current.length) {
    deleting = true;
    setTimeout(tick, 1500);
    return;
  }
  if (deleting && charIndex > 0) {
    charIndex -= 1;
    setTimeout(tick, 28);
    return;
  }
  deleting = false;
  lineIndex = (lineIndex + 1) % lines.length;
  setTimeout(tick, 350);
}

const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
if (typing) {
  if (reduceMotion) {
    typing.textContent = lines[0];
  } else {
    tick();
  }
}

document.querySelectorAll(".filter").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".filter").forEach((item) => item.classList.remove("active"));
    button.classList.add("active");
    const filter = button.dataset.filter;
    document.querySelectorAll(".project-card").forEach((card) => {
      const lanes = (card.dataset.lane || "").split(" ");
      card.classList.toggle("hidden", filter !== "all" && !lanes.includes(filter));
    });
  });
});

document.getElementById("year").textContent = new Date().getFullYear();
