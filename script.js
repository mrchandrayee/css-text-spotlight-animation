const stage = document.getElementById("spotlightStage");
const text = document.getElementById("spotlightText");
const sizeControl = document.getElementById("sizeControl");
const sizeValue = document.getElementById("sizeValue");
const autoButton = document.getElementById("autoButton");
const resetButton = document.getElementById("resetButton");
const copyButton = document.getElementById("copyCode");
const codeBlock = document.getElementById("codeBlock");

let autoPlay = true;
let animationFrame = null;
let startTime = performance.now();

function setSpotlight(clientX, clientY) {
  const rect = text.getBoundingClientRect();
  const x = Math.max(0, Math.min(rect.width, clientX - rect.left));
  const y = Math.max(0, Math.min(rect.height, clientY - rect.top));
  text.style.setProperty("--mouse-x", `${x}px`);
  text.style.setProperty("--mouse-y", `${y}px`);
}

stage.addEventListener("pointermove", (event) => {
  autoPlay = false;
  autoButton.textContent = "Resume auto animation";
  autoButton.setAttribute("aria-pressed", "false");
  setSpotlight(event.clientX, event.clientY);
});

stage.addEventListener("pointerdown", (event) => {
  setSpotlight(event.clientX, event.clientY);
});

sizeControl.addEventListener("input", () => {
  const size = Number(sizeControl.value);
  text.style.setProperty("--spotlight-size", `${size}px`);
  sizeValue.value = `${size}px`;
});

function animate(now) {
  if (autoPlay) {
    const rect = text.getBoundingClientRect();
    const elapsed = (now - startTime) / 1000;
    const progress = (Math.sin(elapsed * 1.25) + 1) / 2;
    const x = rect.width * (0.08 + progress * 0.84);
    const y = rect.height * (0.5 + Math.sin(elapsed * 1.7) * 0.08);
    text.style.setProperty("--mouse-x", `${x}px`);
    text.style.setProperty("--mouse-y", `${y}px`);
  }
  animationFrame = requestAnimationFrame(animate);
}

autoButton.addEventListener("click", () => {
  autoPlay = !autoPlay;
  autoButton.textContent = autoPlay ? "Pause auto animation" : "Resume auto animation";
  autoButton.setAttribute("aria-pressed", String(autoPlay));
  if (autoPlay) startTime = performance.now();
});

resetButton.addEventListener("click", () => {
  autoPlay = true;
  startTime = performance.now();
  autoButton.textContent = "Pause auto animation";
  autoButton.setAttribute("aria-pressed", "true");
  text.style.setProperty("--mouse-x", "50%");
  text.style.setProperty("--mouse-y", "50%");
});

copyButton.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(codeBlock.textContent);
    copyButton.textContent = "Copied!";
  } catch {
    copyButton.textContent = "Copy unavailable";
  }
  setTimeout(() => copyButton.textContent = "Copy CSS", 1200);
});

animationFrame = requestAnimationFrame(animate);
