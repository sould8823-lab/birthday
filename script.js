const surpriseBtn = document.getElementById("surpriseBtn");
const birthdayMessage = document.getElementById("birthdayMessage");
const heartsContainer = document.getElementById("heartsContainer");

const birthdayNotes = [
  "Aiman Fatima, you are 9 today and more wonderful than ever.",
  "Happy Birthday, Aiman. May your day sparkle with fun, cake, and sweet surprises.",
  "Aiman, you are smart, kind, playful, and loved more than words can say.",
  "Keep shining, dreaming, smiling, and making the world brighter, Aiman Fatima."
];

function createHeart() {
  const heart = document.createElement("span");
  heart.className = "heart";
  const symbols = ["💖", "✨", "🌟", "🎉"];
  heart.textContent = symbols[Math.floor(Math.random() * symbols.length)];
  heart.style.left = `${Math.random() * 100}%`;
  heart.style.animationDuration = `${3 + Math.random() * 2}s`;
  heart.style.fontSize = `${1 + Math.random() * 1.3}rem`;
  heartsContainer.appendChild(heart);

  setTimeout(() => {
    heart.remove();
  }, 5000);
}

function showerHearts() {
  for (let i = 0; i < 22; i += 1) {
    setTimeout(createHeart, i * 120);
  }
}

surpriseBtn.addEventListener("click", () => {
  const randomNote = birthdayNotes[Math.floor(Math.random() * birthdayNotes.length)];
  birthdayMessage.textContent = randomNote;
  showerHearts();
});
