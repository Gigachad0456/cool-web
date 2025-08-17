// ===== DEVICE DETECTION =====
const isMobile =
  /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(
    navigator.userAgent
  );
const isTouchDevice = "ontouchstart" in window || navigator.maxTouchPoints > 0;

// ===== ELEMENTS =====
const mainText = document.getElementById("main-text");
const prankButton = document.getElementById("prank-button");
const glitchLayer = document.getElementById("glitch-layer");
const errorPopup = document.getElementById("error-popup");
const originalText = mainText.textContent;

// ===== DESKTOP CURSOR GLITCH =====
if (!isMobile && !isTouchDevice) {
  document.body.insertAdjacentHTML(
    "beforeend",
    '<div class="cursor" id="custom-cursor"></div>'
  );
  const cursor = document.getElementById("custom-cursor");

  document.addEventListener("mousemove", (e) => {
    const jitterX = (Math.random() - 0.5) * 15;
    const jitterY = (Math.random() - 0.5) * 15;
    cursor.style.left = `${e.clientX + jitterX}px`;
    cursor.style.top = `${e.clientY + jitterY}px`;
  });
}

// ===== TEXT GLITCH EFFECT =====
setInterval(() => {
  if (Math.random() > 0.7) {
    mainText.style.color = `hsl(${Math.random() * 360}, 100%, 50%)`;
    mainText.style.animation = "glitch 0.3s linear";

    setTimeout(() => {
      mainText.style.animation = "none";
      mainText.style.color = "inherit";
    }, 300);

    if (Math.random() > 0.5) {
      mainText.textContent = originalText
        .split("")
        .map((char) =>
          Math.random() > 0.8
            ? String.fromCharCode(65 + Math.floor(Math.random() * 26))
            : char
        )
        .join("");
    }
  } else {
    mainText.textContent = originalText;
  }
}, 1500);

// ===== TOUCH GLITCH (MOBILE) =====
if (isMobile || isTouchDevice) {
  document.addEventListener("touchstart", (e) => {
    if (Math.random() > 0.5) {
      createTouchGlitch(e.touches[0].clientX, e.touches[0].clientY);
    }
  });

  function createTouchGlitch(x, y) {
    const glitch = document.createElement("div");
    glitch.style.position = "absolute";
    glitch.style.left = `${x - 50}px`;
    glitch.style.top = `${y - 50}px`;
    glitch.style.width = "100px";
    glitch.style.height = "100px";
    glitch.style.background = `radial-gradient(circle, 
                    rgba(255,0,255,0.8) 0%, 
                    rgba(0,255,255,0.6) 50%, 
                    transparent 70%)`;
    glitch.style.borderRadius = "50%";
    glitch.style.pointerEvents = "none";
    glitch.style.zIndex = "9998";
    glitchLayer.appendChild(glitch);

    setTimeout(() => {
      glitch.style.transform = "scale(2)";
      glitch.style.opacity = "0";
      setTimeout(() => glitch.remove(), 500);
    }, 50);
  }
}

// ===== ERROR POPUP =====
setTimeout(() => {
  errorPopup.style.opacity = "1";
  setTimeout(() => {
    errorPopup.style.opacity = "0";
  }, 2000);
}, 5000);

// ===== MAIN PRANK BUTTON =====
prankButton.addEventListener("click", () => {
  // Visual effects
  document.body.classList.add("shake");
  prankButton.textContent = "TOO LATE! SYSTEM COMPROMISED!";
  prankButton.style.backgroundColor = "red";

  // Create glitch elements
  for (let i = 0; i < 10; i++) {
    setTimeout(() => {
      const glitch = document.createElement("div");
      glitch.style.position = "absolute";
      glitch.style.top = `${Math.random() * 100}%`;
      glitch.style.left = `${Math.random() * 100}%`;
      glitch.style.width = `${Math.random() * 100 + 50}px`;
      glitch.style.height = `${Math.random() * 50 + 20}px`;
      glitch.style.background = `hsl(${Math.random() * 360}, 100%, 50%)`;
      glitch.style.opacity = "0.7";
      glitch.style.zIndex = "9997";
      glitch.style.pointerEvents = "none";
      document.body.appendChild(glitch);

      setTimeout(() => {
        glitch.style.transform = "scale(0)";
        glitch.style.opacity = "0";
        setTimeout(() => glitch.remove(), 500);
      }, 300);
    }, i * 100);
  }

  // Fake system alert
  setTimeout(() => {
    if (confirm("⚠️ VIRUS DETECTED!\nYour device has been compromised!")) {
      window.location.href = "https://www.youtube.com/watch?v=dQw4w9WgXcQ";
    }
  }, 1000);

  // Remove shake after animation
  setTimeout(() => {
    document.body.classList.remove("shake");
  }, 1000);
});

// ===== MOBILE DOUBLE TAP DETECTION =====
if (isMobile || isTouchDevice) {
  let lastTap = 0;
  document.addEventListener("touchend", (e) => {
    const now = Date.now();
    if (now - lastTap < 300) {
      triggerMobileMeltdown();
    }
    lastTap = now;
  });

  function triggerMobileMeltdown() {
    // Flash screen
    const colors = ["red", "blue", "black", "white"];
    let flashes = 0;
    const flashInterval = setInterval(() => {
      document.body.style.backgroundColor = colors[flashes % colors.length];
      flashes++;
      if (flashes > 8) {
        clearInterval(flashInterval);
        document.body.style.backgroundColor = "#f0f0f0";
      }
    }, 100);

    // Fake battery warning
    setTimeout(() => {
      alert(
        "⚠️ WARNING: BATTERY OVERHEATING\nDevice will shut down in 10 seconds!"
      );
    }, 900);
  }
}
