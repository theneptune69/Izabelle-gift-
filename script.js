const HOUSES = [
  { file: "house-3d-1.jpg", name: "House 1 — Whispering Pines Cabin", text: "A quiet timber cabin tucked deep inside pine woods with zero neighbors—just warm lights, cocoa, and us." },
  { file: "house-3d-2.jpg", name: "House 2 — Sunlit Meadow Cottage", text: "A soft green lawn stretching out to wildflowers where we’ll run barefoot after morning coffee." },
  { file: "house-3d-3.jpg", name: "House 3 — Lantern Garden Villa", text: "String lights over a private rose-and-herb garden where you can pick tea leaves for both of us." },
  { file: "house-3d-4.jpg", name: "House 4 — Cedar Ridge Chalet", text: "High wooden beams and a wraparound porch built for rainy afternoons and your voice notes." },
  { file: "house-3d-5.jpg", name: "House 5 — Lakeside Timber Home", text: "Still water right outside our dock with no houses in sight—only quiet reflections and long talks." },
  { file: "house-3d-6.jpg", name: "House 6 — Orchard Glasshouse Loft", text: "Warm wood walls beside a glass greenhouse where we’ll grow winter citrus and laugh all day." },
  { file: "house-3d-7.jpg", name: "House 7 — Snowfall Hearth Lodge", text: "A stone fireplace glowing while snow stacks up outside our private yard." },
  { file: "house-3d-8.jpg", name: "House 8 — Desert-Edge Timber Sanctuary", text: "A nod to your Arizona skies—sun-baked cedar, calm shade, and total privacy." },
  { file: "house-3d-9.jpg", name: "House 9 — Hammock Hollow Bungalow", text: "Two hammocks hung between tall oaks for lazy naps and late-night jokes." },
  { file: "house-3d-10.jpg", name: "House 10 — Forever Horizon House", text: "Our final sanctuary on a quiet hill—no neighbors, no rush, just our life together." },
];

const SPOTS = {
  porch: "Front Porch: Two rocking chairs, blankets, and me pulling you onto my lap.",
  garden: "Garden Lawn: Barefoot grass, zero fences around us, and endless Sunday mornings.",
  deck: "Stargazing Deck: Pointing at constellations while you tease me for being weird.",
  kitchen: "Cozy Kitchen: You stealing bites while I cook late-night snacks for my wife.",
};

const state = {
  gift1Done: false,
  gift2Done: false,
  gift3Done: false,
  activeGate: null,
  noDodges: 0,
  houseIndex: 0,
  yaw: 0,
  pitch: 0,
  kissUnlocked: false,
  isBursting: false,
};

const screens = {
  intro: document.getElementById("screen-intro"),
  proposal: document.getElementById("screen-proposal"),
  hub: document.getElementById("screen-hub"),
  gift1: document.getElementById("screen-gift-1"),
  gift2: document.getElementById("screen-gift-2"),
  gift3: document.getElementById("screen-gift-3"),
};

function showScreen(key) {
  const next = screens[key];
  if (!next) return;
  Object.values(screens).forEach((el) => {
    el.classList.remove("is-visible", "is-active");
  });
  next.classList.add("is-active");
  requestAnimationFrame(() => requestAnimationFrame(() => next.classList.add("is-visible")));
  window.scrollTo({ top: 0, behavior: "smooth" });
}
requestAnimationFrame(() => screens.intro.classList.add("is-visible"));

document.querySelectorAll("[data-go]").forEach((btn) => {
  btn.addEventListener("click", () => showScreen(btn.dataset.go));
});

document.getElementById("boy-head-cta").addEventListener("click", () => {
  showScreen("proposal");
});

// Snow
(function initSnow() {
  const layer = document.getElementById("snow-layer");
  for (let i = 0; i < 26; i += 1) {
    const f = document.createElement("span");
    f.className = "flake";
    const s = 3 + Math.random() * 4;
    f.style.width = `${s}px`;
    f.style.height = `${s}px`;
    f.style.left = `${Math.random() * 100}%`;
    f.style.opacity = `${0.4 + Math.random() * 0.5}`;
    f.style.animationDuration = `${8 + Math.random() * 10}s`;
    f.style.animationDelay = `${-Math.random() * 12}s`;
    layer.appendChild(f);
  }
})();

function handleMediaFallback(imgEl, label) {
  if (imgEl.dataset.fallbackApplied) return;
  imgEl.dataset.fallbackApplied = "true";
  const box = document.createElement("div");
  box.className = "media-fallback";
  box.textContent = `Upload ${label} to the repo root.`;
  imgEl.replaceWith(box);
}
window.handleMediaFallback = handleMediaFallback;

// Proposal gag
const yesBtn = document.getElementById("yes-btn");
const noBtn = document.getElementById("no-btn");
const proposalReaction = document.getElementById("proposal-reaction");
const noLines = [
  "Nice try baby, wrong button!",
  "Are you sure? Look at the green one!",
  "No is shy today… try YES!",
  "Okay, YES is taking over the screen now.",
];

function dodgeNo() {
  state.noDodges += 1;
  const x = (Math.random() - 0.5) * 220;
  const y = (Math.random() - 0.5) * 90;
  noBtn.style.transform = `translate(${x}px, ${y}px)`;
  const scale = Math.min(1.9, 1 + state.noDodges * 0.16);
  yesBtn.style.transform = `scale(${scale})`;
  proposalReaction.textContent = noLines[Math.min(state.noDodges - 1, noLines.length - 1)];
}
noBtn.addEventListener("mouseenter", dodgeNo);
noBtn.addEventListener("click", dodgeNo);
yesBtn.addEventListener("click", () => {
  syncHub();
  showScreen("hub");
});

// Hub glow progression
function syncHub() {
  const b1 = document.getElementById("gift-box-1");
  const b2 = document.getElementById("gift-box-2");
  const b3 = document.getElementById("gift-box-3");

  b1.classList.toggle("is-done", state.gift1Done);
  b2.classList.toggle("is-done", state.gift2Done);
  b3.classList.toggle("is-done", state.gift3Done);

  b1.classList.toggle("is-glowing", !state.gift1Done);
  b2.classList.toggle("is-glowing", state.gift1Done && !state.gift2Done);
  b3.classList.toggle("is-glowing", state.gift2Done && !state.gift3Done);

  document.getElementById("tag-1").textContent = state.gift1Done ? "Opened" : "Start here";
  document.getElementById("tag-2").textContent = state.gift2Done ? "Opened" : state.gift1Done ? "Ready" : "Locked";
  document.getElementById("tag-3").textContent = state.gift3Done ? "Opened" : state.gift2Done ? "Ready" : "Playful";
}

// Question Gate
const gateOverlay = document.getElementById("gate-overlay");
const gateQuestion = document.getElementById("gate-question");
const gateInput = document.getElementById("gate-input");
const gateError = document.getElementById("gate-error");

function openQuestionGate(giftNum) {
  state.activeGate = giftNum;
  gateError.textContent = "";
  gateInput.value = "";
  gateQuestion.textContent =
    giftNum === 1
      ? "What the panty colour baby 👉🏻👈🏻😋!?"
      : "What's the colour of bra darlingg";
  gateOverlay.classList.add("is-open");
  setTimeout(() => gateInput.focus(), 60);
}

document.getElementById("gate-close").addEventListener("click", () => gateOverlay.classList.remove("is-open"));
document.getElementById("gate-form").addEventListener("submit", (e) => {
  e.preventDefault();
  const ans = gateInput.value.trim();
  if (!ans) {
    gateError.textContent = "Tell me first baby!";
    return;
  }
  gateOverlay.classList.remove("is-open");
  if (state.activeGate === 1) {
    document.getElementById("note-gift-1").textContent = `Answer saved: ${ans}`;
    showScreen("gift1");
  } else if (state.activeGate === 2) {
    document.getElementById("note-gift-2").textContent = `Answer saved: ${ans}`;
    renderHouse(0);
    showScreen("gift2");
  }
});

// Gift 3 runaway + kiss verification
const gift3Btn = document.getElementById("gift-box-3");
const kissGate = document.getElementById("kiss-gate-overlay");
const kissStatus = document.getElementById("kiss-status");
const micMeter = document.getElementById("mic-meter");
const kissVideo = document.getElementById("kiss-video");
let dodgesLeft = 4;

function handleGift3HoverOrClick(e) {
  if (state.gift1Done && state.gift2Done && dodgesLeft > 0) {
    e.preventDefault();
    dodgesLeft -= 1;
    const dx = (Math.random() - 0.5) * 190;
    const dy = (Math.random() - 0.5) * 80;
    gift3Btn.style.transform = `translate(${dx}px, ${dy}px)`;
    document.getElementById("tag-3").textContent =
      dodgesLeft > 0 ? `Catch me! (${dodgesLeft} left)` : "Okay, open me!";
  }
}

gift3Btn.addEventListener("mouseenter", handleGift3HoverOrClick);
gift3Btn.addEventListener("click", (e) => {
  if (!state.gift1Done || !state.gift2Done) {
    alert("Open Gift 1 and Gift 2 first, pretty wife!");
    return;
  }
  if (dodgesLeft > 0) {
    handleGift3HoverOrClick(e);
    return;
  }
  if (state.kissUnlocked) {
    showScreen("gift3");
  } else {
    kissStatus.textContent = "";
    kissGate.classList.add("is-open");
  }
});

document.getElementById("gift-box-1").addEventListener("click", () => openQuestionGate(1));
document.getElementById("gift-box-2").addEventListener("click", () => {
  if (!state.gift1Done) {
    alert("Finish Gift 1 first so Gift 2 glows!");
    return;
  }
  openQuestionGate(2);
});

document.getElementById("kiss-gate-close").addEventListener("click", () => kissGate.classList.remove("is-open"));

document.getElementById("mic-kiss-btn").addEventListener("click", async () => {
  kissStatus.textContent = "Listening for your kiss sound…";
  try {
    const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    const src = ctx.createMediaStreamSource(stream);
    const analyser = ctx.createAnalyser();
    analyser.fftSize = 256;
    src.connect(analyser);
    const data = new Uint8Array(analyser.frequencyBinCount);

    let peak = 0;
    const start = Date.now();
    const tick = () => {
      analyser.getByteFrequencyData(data);
      const avg = data.reduce((a, b) => a + b, 0) / data.length;
      peak = Math.max(peak, avg);
      micMeter.style.width = `${Math.min(100, avg * 1.4)}%`;
      if (Date.now() - start < 2400) {
        requestAnimationFrame(tick);
      } else {
        stream.getTracks().forEach((t) => t.stop());
        ctx.close();
        micMeter.style.width = "0%";
        if (peak > 22) {
          state.kissUnlocked = true;
          kissGate.classList.remove("is-open");
          showScreen("gift3");
        } else {
          kissStatus.textContent = "Didn't hear a kiss! Send daddy a louder mwah.";
        }
      }
    };
    tick();
  } catch {
    kissStatus.textContent = "Mic blocked—try Camera Kiss Check or the unlock button.";
  }
});

document.getElementById("cam-kiss-btn").addEventListener("click", async () => {
  try {
    const stream = await navigator.mediaDevices.getUserMedia({ video: true });
    kissVideo.srcObject = stream;
    kissVideo.classList.add("is-on");
    kissStatus.textContent = "Blow a kiss to the camera… unlocking in 2.5s!";
    setTimeout(() => {
      stream.getTracks().forEach((t) => t.stop());
      kissVideo.classList.remove("is-on");
      state.kissUnlocked = true;
      kissGate.classList.remove("is-open");
      showScreen("gift3");
    }, 2500);
  } catch {
    kissStatus.textContent = "Camera unavailable—use Mic Check or unlock below.";
  }
});

document.getElementById("manual-kiss-btn").addEventListener("click", () => {
  state.kissUnlocked = true;
  kissGate.classList.remove("is-open");
  showScreen("gift3");
});

// Dual Audio (Gift 1)
function wireAudio(audioId, toggleId, seekId, timeId, statusId, vinylId, missingMsg) {
  const audio = document.getElementById(audioId);
  const toggle = document.getElementById(toggleId);
  const seek = document.getElementById(seekId);
  const timeEl = document.getElementById(timeId);
  const statusEl = document.getElementById(statusId);
  const vinyl = vinylId ? document.getElementById(vinylId) : null;

  const fmt = (s) => (Number.isFinite(s) ? `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}` : "0:00");

  toggle.addEventListener("click", async () => {
    if (audio.paused) {
      try {
        await audio.play();
        toggle.textContent = "Pause";
        if (vinyl) vinyl.classList.add("is-spinning");
        statusEl.textContent = "";
      } catch {
        statusEl.textContent = missingMsg;
      }
    } else {
      audio.pause();
      toggle.textContent = "Play";
      if (vinyl) vinyl.classList.remove("is-spinning");
    }
  });

  audio.addEventListener("timeupdate", () => {
    if (audio.duration) seek.value = (audio.currentTime / audio.duration) * 100;
    timeEl.textContent = `${fmt(audio.currentTime)} / ${fmt(audio.duration)}`;
  });

  seek.addEventListener("input", () => {
    if (audio.duration) audio.currentTime = (Number(seek.value) / 100) * audio.duration;
  });

  return () => {
    audio.pause();
    toggle.textContent = "Play";
    if (vinyl) vinyl.classList.remove("is-spinning");
  };
}

const pauseSong = wireAudio("song-audio", "song-toggle", "song-seek", "song-time", "song-status", "vinyl-disc", "Upload izaa-song.mp3 to repo root.");
const pausePrince = wireAudio("prince-audio", "prince-toggle", "prince-seek", "prince-time", "prince-status", null, "Upload prince.mp3 to repo root.");

// Gift 2: 10 3D dream houses + drag rotate + hotspots
const cube3d = document.getElementById("cube-3d");
const houseImg = document.getElementById("house-img");
const houseTitle = document.getElementById("house-title");
const houseCounter = document.getElementById("house-counter");
const houseStory = document.getElementById("house-story");
const houseThumbs = document.getElementById("house-thumbs");

function renderHouse(idx) {
  state.houseIndex = (idx + HOUSES.length) % HOUSES.length;
  const h = HOUSES[state.houseIndex];
  houseTitle.textContent = h.name;
  houseCounter.textContent = `${state.houseIndex + 1} / ${HOUSES.length}`;
  houseStory.textContent = h.text;
  const replacement = document.createElement("img");
  replacement.id = "house-img";
  replacement.src = h.file;
  replacement.alt = h.name;
  replacement.onerror = () => handleMediaFallback(replacement, h.file);
  const currentImg = document.getElementById("house-img");
  if (currentImg) currentImg.replaceWith(replacement);

  document.querySelectorAll(".thumb-btn").forEach((btn, i) => {
    btn.classList.toggle("is-active", i === state.houseIndex);
  });
}

HOUSES.forEach((h, i) => {
  const b = document.createElement("button");
  b.type = "button";
  b.className = "thumb-btn";
  b.textContent = `#${i + 1}`;
  b.addEventListener("click", () => renderHouse(i));
  houseThumbs.appendChild(b);
});

document.getElementById("prev-house").addEventListener("click", () => renderHouse(state.houseIndex - 1));
document.getElementById("next-house").addEventListener("click", () => renderHouse(state.houseIndex + 1));

let dragging = false;
let lastX = 0;
let lastY = 0;
cube3d.addEventListener("pointerdown", (e) => { dragging = true; lastX = e.clientX; lastY = e.clientY; });
window.addEventListener("pointerup", () => { dragging = false; });
window.addEventListener("pointermove", (e) => {
  if (!dragging) return;
  state.yaw += (e.clientX - lastX) * 0.45;
  state.pitch = Math.max(-28, Math.min(28, state.pitch - (e.clientY - lastY) * 0.25));
  lastX = e.clientX;
  lastY = e.clientY;
  cube3d.style.transform = `rotateX(${state.pitch}deg) rotateY(${state.yaw}deg)`;
});

document.querySelectorAll(".hotspot-btn").forEach((btn) => {
  const showSpot = () => {
    document.getElementById("hotspot-caption").textContent = SPOTS[btn.dataset.spot];
  };
  btn.addEventListener("mouseenter", showSpot);
  btn.addEventListener("click", showSpot);
});

// Back buttons
document.querySelectorAll("[data-back-gift]").forEach((btn) => {
  btn.addEventListener("click", () => {
    const g = Number(btn.dataset.backGift);
    if (g === 1) { state.gift1Done = true; pauseSong(); pausePrince(); }
    if (g === 2) state.gift2Done = true;
    if (g === 3) state.gift3Done = true;
    syncHub();
    showScreen("hub");
  });
});

// Finale burst: "you're hot", "you're perfect", and kisses from boy mouth -> redirect to Intro
const burstLayer = document.getElementById("burst-layer");
document.getElementById("snap-finale-btn").addEventListener("click", () => {
  if (state.isBursting) return;
  state.isBursting = true;
  pauseSong();
  pausePrince();

  const mouth = document.getElementById("finale-boy-mouth").getBoundingClientRect();
  const ox = mouth.left + mouth.width / 2;
  const oy = mouth.top + mouth.height / 2;
  const labels = ["you're hot", "you're perfect"];

  for (let i = 0; i < 46; i += 1) {
    const el = document.createElement("span");
    el.style.left = `${ox}px`;
    el.style.top = `${oy}px`;

    if (i % 3 === 0) {
      el.className = "burst-item burst-kiss";
      el.textContent = i % 6 === 0 ? "💋" : "😘";
    } else {
      el.className = "burst-item burst-text";
      el.textContent = labels[i % labels.length];
    }

    const angle = (Math.PI * 2 * i) / 46 + (Math.random() - 0.5) * 0.4;
    const dist = 160 + Math.random() * 540;
    el.style.setProperty("--tx", `${Math.cos(angle) * dist}px`);
    el.style.setProperty("--ty", `${Math.sin(angle) * dist - 140}px`);
    el.style.setProperty("--rot", `${(Math.random() - 0.5) * 120}deg`);
    el.style.animationDelay = `${Math.random() * 0.5}s`;
    burstLayer.appendChild(el);
  }

  setTimeout(() => {
    burstLayer.innerHTML = "";
    state.isBursting = false;
    showScreen("intro");
  }, 3300);
});
