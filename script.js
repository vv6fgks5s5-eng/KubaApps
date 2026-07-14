const authConfig = window.authConfig || {
  apple: {
    clientId: "YOUR_APPLE_SERVICE_ID",
    redirectURI: "https://your-domain.com/auth/apple/callback",
  },
  google: {
    clientId: "YOUR_GOOGLE_CLIENT_ID.apps.googleusercontent.com",
  },
};

const themeToggle = document.getElementById("theme-toggle");
const timeLabel = document.getElementById("live-time");
const moodLabel = document.getElementById("status-mood");
const cards = document.querySelectorAll(".menu-card");
const authScreen = document.getElementById("auth-screen");
const appShell = document.getElementById("app-shell");
const authStatus = document.getElementById("auth-status");
const previewButton = document.getElementById("preview-app");
const appleButton = document.getElementById("apple-signin");
const googleButton = document.getElementById("google-signin");

function updateTime() {
  const now = new Date();
  timeLabel.textContent = now.toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
  });
}

themeToggle?.addEventListener("click", () => {
  document.body.classList.toggle("night");
  const isNight = document.body.classList.contains("night");
  themeToggle.textContent = isNight ? "☀️ Mood" : "☁️ Mood";
});

function showPendingAuth(provider) {
  authStatus.textContent = `${provider} is ready for real authentication. Add your official credentials to the auth config block in this file later.`;
}

previewButton?.addEventListener("click", () => {
  authScreen?.classList.add("hidden");
  appShell?.classList.remove("hidden");
});

appleButton?.addEventListener("click", () => {
  showPendingAuth("Apple Sign In");
});

googleButton?.addEventListener("click", () => {
  showPendingAuth("Google Sign-In");
});

cards.forEach((card) => {
  card.addEventListener("click", () => {
    const title = card.getAttribute("data-title") || "Kuba";
    const message = card.getAttribute("data-message") || "Kuba is ready for fun.";

    moodLabel.textContent = title;
    if (card.classList.contains("feature-card")) {
      moodLabel.textContent = "Purred";
    }

    const bubble = document.createElement("div");
    bubble.className = "toast";
    bubble.textContent = `${title}: ${message}`;
    document.body.appendChild(bubble);

    setTimeout(() => bubble.remove(), 1400);
  });
});

updateTime();
setInterval(updateTime, 60000);
