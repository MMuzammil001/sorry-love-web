// Floating hearts animation
const heartContainer = document.querySelector(".hearts");

function createHeart() {
  if (!heartContainer) return;

  const heart = document.createElement("span");
  heart.className = "floating-heart";
  heart.innerHTML = ["❤️", "💕", "💗", "✨", "💖"][
    Math.floor(Math.random() * 5)
  ];

  heart.style.left = Math.random() * 100 + "%";
  heart.style.fontSize = 12 + Math.random() * 22 + "px";
  heart.style.animationDuration = 5 + Math.random() * 5 + "s";

  heartContainer.appendChild(heart);

  setTimeout(() => heart.remove(), 10000);
}

setInterval(createHeart, 450);

// Final surprise
function showSurprise() {
  const message = document.getElementById("hidden-message");

  if (message) {
    message.classList.remove("hidden");
    message.scrollIntoView({
      behavior: "smooth",
      block: "center",
    });

    // Extra hearts
    for (let i = 0; i < 15; i++) {
      setTimeout(createHeart, i * 120);
    }
  }
}
