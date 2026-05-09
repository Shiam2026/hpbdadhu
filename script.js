// --- 1. Global Variables & Setup ---
let currentPage = 1;
const totalPages = 15;
let correctPassword = "";
let gfName = "Beautiful";
let bfName = "Me";

// --- 2. Initialization & URL Logic ---
window.addEventListener("DOMContentLoaded", () => {
  createFloatingBgElements();

  const urlParams = new URLSearchParams(window.location.search);

  if (urlParams.has("data")) {
    document.getElementById("setupPage").classList.remove("active");
    document.getElementById("lockPage").classList.add("active");

    try {
      const decoded = atob(urlParams.get("data"));
      const info = JSON.parse(decoded);

      correctPassword = info.pass;
      gfName = info.gf;
      bfName = info.bf;

      const hintEl = document.getElementById("display-hint");
      if (hintEl) hintEl.innerText = info.hint;

      personalizeContent();
    } catch (e) {
      console.error(e);
      alert("Signal lost! The link is broken. Please ask for a new one.");
    }
  }
});

// --- 3. Generator Functions ---
function generateLink() {
  const gf = document.getElementById("setup-gf").value.trim();
  const bf = document.getElementById("setup-bf").value.trim();
  const pass = document.getElementById("setup-pass").value.trim();
  const hint = document.getElementById("setup-hint").value.trim();

  if (!gf || !bf || !pass || !hint) {
    alert("Please fill all fields to launch! 🚀");
    return;
  }

  const dataObj = { gf: gf, bf: bf, pass: pass, hint: hint };
  const dataString = btoa(JSON.stringify(dataObj));
  const fullUrl =
    window.location.origin + window.location.pathname + "?data=" + dataString;

  document.getElementById("result-area").classList.remove("hidden");
  document.getElementById("generated-url").value = fullUrl;
}

function copyLink() {
  const copyText = document.getElementById("generated-url");
  copyText.select();
  document.execCommand("copy");
  alert("Transmission Link Copied! Send it to her 🌠");
}

// --- 4. Unlock Functions ---
function checkPassword() {
  const inputPass = document.getElementById("unlock-pass").value.trim();

  if (inputPass.toLowerCase() === correctPassword.toLowerCase()) {
    document.getElementById("lockPage").classList.remove("active");
    document.getElementById("lockPage").style.display = "none";

    document.getElementById("mainApp").classList.remove("hidden");

    const bgMusic = document.getElementById("bgMusic");
    if (bgMusic) {
      bgMusic.volume = 0.5;
      bgMusic.play().catch((e) => console.log("Audio play failed:", e));
    }

    setTimeout(() => {
      document.getElementById("page1").classList.add("active");
    }, 100);

    document.title = `${gfName}'s Universe 🌌`;
  } else {
    const errorMsg = document.getElementById("error-msg");
    errorMsg.classList.remove("hidden");
    setTimeout(() => errorMsg.classList.add("hidden"), 2000);
  }
}

function personalizeContent() {
  const gfDisplay = document.getElementById("d-gf-name");
  if (gfDisplay) gfDisplay.innerText = gfName;

  document.querySelectorAll(".d-gf-name-text").forEach((el) => {
    el.innerText = gfName;
  });

  const letterBf = document.getElementById("d-bf-name");
  if (letterBf) letterBf.innerText = bfName;
}

// --- 5. Main App Logic ---
function createFloatingBgElements() {
  const bgContainer = document.getElementById("floatingBg");
  if (!bgContainer) return;

  // Space Theme Emojis
  const elements = ["✨", "🌟", "💫", "☄️", "🚀", "🌌", "💙", "🪐"];

  for (let i = 0; i < 30; i++) {
    const el = document.createElement("div");
    el.classList.add("floating-element");
    el.innerText = elements[Math.floor(Math.random() * elements.length)];

    el.style.left = Math.random() * 100 + "vw";
    el.style.fontSize = Math.random() * 20 + 10 + "px";
    el.style.animationDuration = Math.random() * 20 + 10 + "s";
    el.style.animationDelay = Math.random() * 5 + "s";

    bgContainer.appendChild(el);
  }
}

function nextPage(pageNumber) {
  const current = document.querySelector(".page.active");
  if (current) current.classList.remove("active");

  setTimeout(() => {
    const next = document.getElementById(`page${pageNumber}`);
    if (next) {
      next.classList.add("active");
      currentPage = pageNumber;
      window.scrollTo(0, 0);

      // Re-trigger the Star Galaxy Animation on Page 10
      if (pageNumber === 10) {
        const stage = document.querySelector(".galaxy-stage");
        if (stage) {
          const content = stage.innerHTML;
          stage.innerHTML = "";
          setTimeout(() => {
            stage.innerHTML = content;
          }, 50);
        }
      }
    }
  }, 300);
}

// Music Player
let currentPlayingAudio = null;
let currentPlayingBtn = null;

function playSong(audioId, btn) {
  stopAllMusic();
  const audio = document.getElementById(audioId);

  if (currentPlayingAudio === audio) {
    currentPlayingAudio = null;
    return;
  }

  if (audio) {
    audio
      .play()
      .then(() => {
        btn.classList.add("playing");
        const originalText = btn.innerText;
        btn.innerText = "Transmitting... 🎧";
        btn.setAttribute("data-original-text", originalText);

        document.getElementById("stopBtn").classList.remove("hidden");
        currentPlayingAudio = audio;
        currentPlayingBtn = btn;

        audio.onended = stopAllMusic;
      })
      .catch((err) => console.log("Audio error:", err));
  }
}

function stopAllMusic() {
  // 1. Definitively pause the background music
  const bgMusic = document.getElementById("bgMusic");
  if (bgMusic) {
    bgMusic.pause();
  }

  // 2. Pause any currently playing specific song
  if (currentPlayingAudio) {
    currentPlayingAudio.pause();
    currentPlayingAudio.currentTime = 0;
  }

  // 3. Reset the button UI
  if (currentPlayingBtn) {
    currentPlayingBtn.classList.remove("playing");
    const ogText = currentPlayingBtn.getAttribute("data-original-text");
    if (ogText) currentPlayingBtn.innerText = ogText;
  }

  currentPlayingAudio = null;
  currentPlayingBtn = null;

  // 4. Hide the stop button
  const stopBtn = document.getElementById("stopBtn");
  if (stopBtn) stopBtn.classList.add("hidden");
}
// Quiz Logic
function wrongAnswer(btn) {
  btn.classList.add("wrong");
  btn.innerText = "Error! Try again ☄️";
  setTimeout(() => {
    btn.classList.remove("wrong");
    btn.innerText = btn.getAttribute("onclick").includes("Eyes")
      ? "Your Eyes"
      : "Your Smile";
  }, 1500);
}

function correctAnswer(btn) {
  btn.classList.add("correct");
  btn.innerText = "Correct! 🌟";
  document.querySelectorAll(".btn-option").forEach((b) => (b.disabled = true));
  document.getElementById("quizNext").classList.remove("hidden");
}

// Reason Logic
const reasons = [
  "Your gravity pulls me in instantly.",
  "You outshine every star in the sky.",
  "Your kindness makes the universe a better place.",
  "Because you make me feel like I can touch the stars.",
  "You are my absolute favorite phenomenon.",
];

function showReason() {
  const display = document.getElementById("reason-display");
  display.style.opacity = 0;
  setTimeout(() => {
    const randomReason = reasons[Math.floor(Math.random() * reasons.length)];
    display.innerText = randomReason;
    display.style.opacity = 1;
  }, 300);
}

// --- 6. Runaway Button Logic ---
function moveButton(btn) {
  const container = document.querySelector(".proposal-buttons");
  if (!container) return;

  const rect = container.getBoundingClientRect();
  const btnRect = btn.getBoundingClientRect();

  const maxX = rect.width - btnRect.width - 20;
  const maxY = rect.height - btnRect.height - 20;

  const newX = Math.random() * maxX;
  const newY = Math.random() * maxY;

  btn.style.position = "absolute";
  btn.style.left = Math.max(0, newX) + "px";
  btn.style.top = Math.max(0, newY) + "px";
}

// --- 7. Final Success & New Buttons Logic ---
// --- 7. Final Success & New Buttons Logic ---
function finalSuccess() {
  const overlay = document.getElementById("success-overlay");
  if (overlay) {
    overlay.classList.remove("hidden");
    stopAllMusic();

    // --- NEW FIX: Resume background music on the final page ---
    const bgMusic = document.getElementById("bgMusic");
    if (bgMusic) {
      bgMusic.volume = 0.5;
      bgMusic.play().catch((e) => console.log("Audio play failed:", e));
    }
    // ----------------------------------------------------------

    setTimeout(() => {
      sendLoves();
    }, 300);
  }
}

function sendLoves() {
  // ... (keep this function exactly as you have it)
  const emojis = ["💙", "✨", "🌟", "💫", "🌠", "🚀", "🌌", "😍"];
  const container = document.body;

  let count = 0;
  const totalEmojis = 150;

  const interval = setInterval(() => {
    for (let i = 0; i < 5; i++) {
      const emoji = document.createElement("div");
      emoji.innerText = emojis[Math.floor(Math.random() * emojis.length)];
      emoji.classList.add("floating-emoji");

      emoji.style.left = Math.random() * 100 + "vw";
      emoji.style.fontSize = Math.random() * 20 + 20 + "px";
      emoji.style.animationDuration = Math.random() * 2 + 3 + "s";

      container.appendChild(emoji);

      setTimeout(() => {
        emoji.remove();
      }, 5000);
    }

    count += 5;
    if (count >= totalEmojis) {
      clearInterval(interval);
    }
  }, 50);
}

function restartExperience() {
  document.getElementById("success-overlay").classList.add("hidden");

  document.querySelectorAll(".page").forEach((page) => {
    page.classList.remove("active");
  });

  currentPage = 1;
  document.getElementById("page1").classList.add("active");

  stopAllMusic();

  // --- NEW FIX: Resume background music when restarting ---
  const bgMusic = document.getElementById("bgMusic");
  if (bgMusic) {
    bgMusic.volume = 0.5;
    bgMusic.play().catch((e) => console.log("Audio play failed:", e));
  }
  // --------------------------------------------------------

  window.scrollTo(0, 0);
}
