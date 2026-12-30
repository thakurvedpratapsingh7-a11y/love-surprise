const particleLayer = document.querySelector(".particles");
const heartLayer = document.querySelector(".floating-hearts");
const cover = document.querySelector(".cover-screen");
const openLetterButton = document.querySelector(".open-letter-button");
const loveScene = document.querySelector(".love-scene");
const loveTitle = document.querySelector(".love-title");
const surprise = document.querySelector(".surprise");
const surpriseButton = document.querySelector(".love-button");
const fairytaleScene = document.querySelector(".fairytale-scene");
const burstLayer = document.querySelector(".heart-burst");
const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
const motionToggle = document.querySelector(".motion-toggle");
const savedMotionPreference = window.localStorage.getItem("love-surprise-motion");
let motionEnabled = savedMotionPreference === null ? !motionPreference.matches : savedMotionPreference === "on";

document.documentElement.classList.toggle("motion-reduced", !motionEnabled);

function updateMotionToggle() {
  motionToggle.setAttribute("aria-pressed", String(motionEnabled));
  motionToggle.querySelector(".motion-toggle__label").textContent = motionEnabled ? "Pause animations" : "Play animations";
  motionToggle.setAttribute("aria-label", motionEnabled ? "Pause animations" : "Play animations");
}

function createDecorations() {
  if (!motionEnabled) return;

  const particleCount = window.innerWidth < 600 ? 18 : 34;
  for (let index = 0; index < particleCount; index += 1) {
    const particle = document.createElement("span");
    particle.className = "particle";
    particle.style.left = `${Math.random() * 100}%`;
    particle.style.top = `${Math.random() * 100}%`;
    particle.style.setProperty("--size", `${1 + Math.random() * 2}px`);
    particle.style.setProperty("--duration", `${2.4 + Math.random() * 4}s`);
    particle.style.setProperty("--delay", `${Math.random() * -6}s`);
    particleLayer.append(particle);
  }

  const petalCount = window.innerWidth < 600 ? 5 : 8;
  for (let index = 0; index < petalCount; index += 1) {
    const petal = document.createElement("span");
    petal.className = "petal";
    petal.style.left = `${Math.random() * 100}%`;
    petal.style.setProperty("--duration", `${18 + Math.random() * 16}s`);
    petal.style.setProperty("--delay", `${Math.random() * -24}s`);
    petal.style.setProperty("--drift", `${-90 + Math.random() * 180}px`);
    particleLayer.append(petal);
  }

  for (let index = 0; index < 4; index += 1) {
    const rose = document.createElement("span");
    rose.className = "float-rose";
    rose.textContent = "🌹";
    rose.style.left = `${Math.random() * 100}%`;
    rose.style.setProperty("--size", `${14 + Math.random() * 8}px`);
    rose.style.setProperty("--duration", `${23 + Math.random() * 12}s`);
    rose.style.setProperty("--delay", `${Math.random() * -25}s`);
    rose.style.setProperty("--drift", `${-60 + Math.random() * 120}px`);
    particleLayer.append(rose);
  }

  const heartCount = window.innerWidth < 600 ? 8 : 13;
  for (let index = 0; index < heartCount; index += 1) {
    const heart = document.createElement("span");
    heart.className = "float-heart";
    heart.textContent = Math.random() > 0.5 ? "♥" : "♡";
    heart.style.left = `${Math.random() * 100}%`;
    heart.style.setProperty("--size", `${12 + Math.random() * 16}px`);
    heart.style.setProperty("--duration", `${15 + Math.random() * 17}s`);
    heart.style.setProperty("--delay", `${Math.random() * -28}s`);
    heart.style.setProperty("--drift", `${-55 + Math.random() * 110}px`);
    heartLayer.append(heart);
  }
}

function makeHeartBurst(origin, count = 18) {
  if (!motionEnabled) return;

  const bounds = origin.getBoundingClientRect();
  const centerX = bounds.left + bounds.width / 2;
  const centerY = bounds.top + bounds.height / 2;
  const colors = ["#ff75a9", "#ffd0e1", "#c79af2", "#fff3f8"];
  const fragment = document.createDocumentFragment();

  for (let index = 0; index < count; index += 1) {
    const particle = document.createElement("span");
    const isSpark = index % 4 === 0;
    const angle = Math.random() * Math.PI * 2;
    const distance = count > 18 ? 45 + Math.random() * 245 : 48 + Math.random() * 82;
    particle.className = isSpark ? "magic-particle magic-particle--spark" : "magic-particle";
    particle.textContent = isSpark ? "✦" : (index % 3 === 0 ? "♡" : "♥");
    particle.style.setProperty("--x", `${centerX}px`);
    particle.style.setProperty("--y", `${centerY}px`);
    particle.style.setProperty("--dx", `${Math.cos(angle) * distance}px`);
    particle.style.setProperty("--dy", `${Math.sin(angle) * distance - (count > 18 ? 70 : 0)}px`);
    particle.style.setProperty("--turn", `${-110 + Math.random() * 220}deg`);
    particle.style.setProperty("--size", `${8 + Math.random() * (count > 18 ? 13 : 15)}px`);
    particle.style.setProperty("--scale", `${0.55 + Math.random() * 0.9}`);
    particle.style.setProperty("--tone", colors[index % colors.length]);
    particle.style.setProperty("--duration", `${2.2 + Math.random() * (count > 18 ? 2.4 : 0.9)}s`);
    particle.style.setProperty("--delay", `${Math.random() * 0.24}s`);
    fragment.append(particle);
    particle.addEventListener("animationend", () => particle.remove(), { once: true });
  }
  burstLayer.append(fragment);
}

openLetterButton.addEventListener("click", () => {
  if (openLetterButton.disabled) return;

  openLetterButton.disabled = true;
  cover.classList.add("is-opening");
  makeHeartBurst(openLetterButton);

  const openingDelay = motionEnabled ? 700 : 240;
  window.setTimeout(() => {
    cover.classList.add("is-leaving");
    window.setTimeout(() => {
      cover.hidden = true;
      cover.inert = true;
      cover.setAttribute("aria-hidden", "true");
      loveScene.inert = false;
      loveScene.setAttribute("aria-hidden", "false");
      loveTitle.focus({ preventScroll: true });
    }, motionEnabled ? 650 : 240);
  }, openingDelay);
});

motionToggle.addEventListener("click", () => {
  motionEnabled = !motionEnabled;
  window.localStorage.setItem("love-surprise-motion", motionEnabled ? "on" : "off");
  document.documentElement.classList.toggle("motion-reduced", !motionEnabled);
  updateMotionToggle();
  if (motionEnabled && particleLayer.childElementCount === 0) createDecorations();
});

surpriseButton.addEventListener("click", () => {
  const isOpen = surpriseButton.getAttribute("aria-expanded") === "true";
  if (isOpen) return;

  surpriseButton.setAttribute("aria-expanded", "true");
  surprise.setAttribute("aria-hidden", "false");
  surprise.inert = false;
  surprise.classList.add("is-visible");
  fairytaleScene.inert = false;
  fairytaleScene.setAttribute("aria-hidden", "false");
  fairytaleScene.classList.add("is-active");
  makeHeartBurst(surpriseButton, 200);
  window.setTimeout(() => surprise.scrollIntoView({ behavior: motionEnabled ? "smooth" : "auto", block: "nearest" }), 80);
});

let lastBackgroundHeart = 0;
document.addEventListener("pointerdown", (event) => {
  if (!motionEnabled || event.button !== 0 || event.target.closest("button, a, input, textarea, select")) return;
  const now = performance.now();
  if (now - lastBackgroundHeart < 100) return;
  lastBackgroundHeart = now;

  const heart = document.createElement("span");
  heart.className = "click-heart";
  heart.textContent = Math.random() > 0.5 ? "♥" : "♡";
  heart.style.setProperty("--x", `${event.clientX}px`);
  heart.style.setProperty("--y", `${event.clientY}px`);
  heart.style.setProperty("--dx", `${-18 + Math.random() * 36}px`);
  heart.style.setProperty("--dy", `${-45 - Math.random() * 35}px`);
  burstLayer.append(heart);
  heart.addEventListener("animationend", () => heart.remove(), { once: true });
});

let pointerFrame = 0;
let pointerX = 0;
let pointerY = 0;
window.addEventListener("pointermove", (event) => {
  if (!motionEnabled || event.pointerType === "touch") return;
  pointerX = event.clientX / window.innerWidth * 2 - 1;
  pointerY = event.clientY / window.innerHeight * 2 - 1;
  if (pointerFrame) return;
  pointerFrame = window.requestAnimationFrame(() => {
    document.documentElement.style.setProperty("--parallax-near", `${pointerX * -8}px`);
    document.documentElement.style.setProperty("--parallax-back", `${pointerX * 5}px`);
    document.documentElement.style.setProperty("--parallax-far", `${pointerX * -4}px`);
    pointerFrame = 0;
  });
}, { passive: true });

updateMotionToggle();
createDecorations();
