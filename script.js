/* ================= SCREEN HANDLING ================= */

const screens = {
  intro: document.getElementById("intro"),
  messages: document.getElementById("messages"),
  choice: document.getElementById("choice"),
  final: document.getElementById("final")
};

function switchScreen(from, to) {
  from.classList.remove("active");
  to.classList.add("active");
}

/* ================= BUTTONS ================= */

const startBtn = document.getElementById("startBtn");
const toChoiceBtn = document.getElementById("toChoiceBtn");
const choiceButtons = document.querySelectorAll(".choice-btn");

startBtn.addEventListener("click", () => {
  switchScreen(screens.intro, screens.messages);
});

toChoiceBtn.addEventListener("click", () => {
  switchScreen(screens.messages, screens.choice);
});

choiceButtons.forEach(btn => {
  btn.addEventListener("click", () => {
    switchScreen(screens.choice, screens.final);
  });
});

/* ================= FLOATING MESSAGES ================= */

const messages = document.querySelectorAll('.float-msg');

const positions = [
  { top: "20%", left: "15%" },
  { top: "30%", right: "10%" },
  { bottom: "25%", left: "12%" },
  { bottom: "20%", right: "15%" },
  { top: "15%", left: "50%" },
  { bottom: "15%", left: "45%" }
];

messages.forEach((msg, index) => {
  const pos = positions[index];

  Object.keys(pos).forEach(key => {
    msg.style[key] = pos[key];
  });

  setTimeout(() => {
    msg.style.opacity = "1";
    msg.style.transform = "translateY(0)";
  }, index * 700);
});

/* ================= EMOJI BACKGROUND ================= */

const emojis = ["🎉", "🥳", "🍰", "🧸", "🎀", "🎁", "✨"];
const emojiBg = document.getElementById("emoji-bg");

function createEmoji() {
  const emoji = document.createElement("span");
  emoji.classList.add("floating-emoji");
  emoji.textContent = emojis[Math.floor(Math.random() * emojis.length)];

  emoji.style.left = Math.random() * 100 + "vw";
  emoji.style.bottom = "-30px";
  emoji.style.animationDuration = 12 + Math.random() * 10 + "s";
  emoji.style.fontSize = 18 + Math.random() * 14 + "px";

  emojiBg.appendChild(emoji);

  setTimeout(() => {
    emoji.remove();
  }, 22000);
}

setInterval(createEmoji, 1200);
