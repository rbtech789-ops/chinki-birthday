const scenes = [...document.querySelectorAll(".scene")];
const progressFill = document.getElementById("progressFill");
let currentScene = 0;

function showScene(index) {
  if (index < 0 || index >= scenes.length) return;
  scenes[currentScene].classList.remove("active");
  currentScene = index;
  scenes[currentScene].classList.add("active");
  progressFill.style.width = `${(index / (scenes.length - 1)) * 100}%`;
  window.scrollTo({ top: 0, behavior: "smooth" });

  if (index === 7) launchConfetti(85);
}

document.querySelectorAll("[data-next]").forEach(button => {
  button.addEventListener("click", () => showScene(Number(button.dataset.next)));
});

// Gift reveal
document.getElementById("giftBtn").addEventListener("click", () => {
  document.getElementById("giftReveal").classList.remove("hidden");
  document.getElementById("giftBtn").classList.add("opened");
  launchConfetti(28);
});

// Secret letter
document.getElementById("envelopeBtn").addEventListener("click", () => {
  document.getElementById("secretLetter").classList.remove("hidden");
  document.getElementById("letterNext").classList.remove("hidden");
  document.getElementById("envelopeBtn").classList.add("hidden");
  launchConfetti(18);
});

// Birthday wish / candle
document.getElementById("wishBtn").addEventListener("click", () => {
  document.getElementById("cakeArt").classList.add("blown");
  document.getElementById("cakeMessage").textContent =
    "Wish made! May every little dream of yours come true, Chinki. ✨";
  document.getElementById("wishBtn").classList.add("hidden");
  document.getElementById("cakeNext").classList.remove("hidden");
  launchConfetti(35);
});

// Fireworks
document.getElementById("fireworkBtn").addEventListener("click", () => {
  document.getElementById("fireworkDisplay").classList.add("launch");
  launchConfetti(100);
  document.getElementById("fireworkBtn").classList.add("hidden");
  document.getElementById("fireworkNext").classList.remove("hidden");
});

// Replay
document.getElementById("restartBtn").addEventListener("click", () => {
  document.getElementById("giftReveal").classList.add("hidden");
  document.getElementById("giftBtn").classList.remove("opened");
  document.getElementById("secretLetter").classList.add("hidden");
  document.getElementById("letterNext").classList.add("hidden");
  document.getElementById("envelopeBtn").classList.remove("hidden");
  document.getElementById("cakeArt").classList.remove("blown");
  document.getElementById("cakeMessage").textContent =
    "Ready? Take a deep breath and make a wish. ✨";
  document.getElementById("wishBtn").classList.remove("hidden");
  document.getElementById("cakeNext").classList.add("hidden");
  document.getElementById("fireworkDisplay").classList.remove("launch");
  document.getElementById("fireworkBtn").classList.remove("hidden");
  document.getElementById("fireworkNext").classList.add("hidden");
  showScene(0);
});

// Background music: try autoplay immediately. If the browser blocks audible
// autoplay, start it on the visitor's first interaction (for example, Unlock).
const music = document.getElementById("bgMusic");
const musicToggle = document.getElementById("musicToggle");

function updateMusicButton(isPlaying) {
  musicToggle.innerHTML = isPlaying
    ? "♫ <span>Pause music</span>"
    : "♫ <span>Play music</span>";
  musicToggle.setAttribute(
    "aria-label",
    isPlaying ? "Pause background music" : "Play background music"
  );
}

async function startBackgroundMusic() {
  try {
    await music.play();
    updateMusicButton(true);
    return true;
  } catch (error) {
    // Most browsers block sound until the visitor taps/clicks the page.
    updateMusicButton(false);
    return false;
  }
}

// Try as soon as the page loads.
startBackgroundMusic();

// If autoplay was blocked, the first tap anywhere starts the music.
// This also means tapping "Unlock the surprise" starts the song.
document.addEventListener("pointerdown", () => {
  if (music.paused) startBackgroundMusic();
}, { once: true });

// Keep the music control available for pause / resume.
musicToggle.addEventListener("click", async () => {
  if (music.paused) {
    await startBackgroundMusic();
  } else {
    music.pause();
    updateMusicButton(false);
  }
});

// Confetti graphics
function launchConfetti(amount = 45) {
  const layer = document.getElementById("confetti");
  const pieces = ["♡", "✦", "✧", "♥", "●", "✿"];
  for (let i = 0; i < amount; i++) {
    const piece = document.createElement("span");
    piece.className = "confetti";
    piece.textContent = pieces[Math.floor(Math.random() * pieces.length)];
    piece.style.left = Math.random() * 100 + "vw";
    piece.style.color = ["#e879a5", "#f5b6ce", "#c69adf", "#ffd27d", "#fff"][Math.floor(Math.random() * 5)];
    piece.style.fontSize = (10 + Math.random() * 20) + "px";
    piece.style.animationDuration = (3 + Math.random() * 3) + "s";
    piece.style.setProperty("--drift", (Math.random() * 240 - 120) + "px");
    layer.appendChild(piece);
    setTimeout(() => piece.remove(), 6500);
  }
}

// Gentle ambient sparkles/confetti on first load
setTimeout(() => launchConfetti(22), 700);
