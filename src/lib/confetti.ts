// Simple confetti effect without external dependencies
export function triggerConfetti(x: number = 0.5, y: number = 0.5) {
  if (typeof window === "undefined") return;

  const particles = 100;
  for (let i = 0; i < particles; i++) {
    createConfetti(x, y);
  }
}

export function triggerMultipleConfetti() {
  const duration = 2000;
  const end = Date.now() + duration;

  const frame = () => {
    triggerConfetti(0.2, 0.5);
    triggerConfetti(0.8, 0.5);

    if (Date.now() < end) {
      requestAnimationFrame(frame);
    }
  };

  frame();
}

function createConfetti(x: number, y: number) {
  const colors = ["#ff69b4", "#ffc0cb", "#ffb6c1", "#ff1493", "#db7093"];
  const confetti = document.createElement("div");
  confetti.style.position = "fixed";
  confetti.style.width = "10px";
  confetti.style.height = "10px";
  confetti.style.left = x * window.innerWidth + "px";
  confetti.style.top = y * window.innerHeight + "px";
  confetti.style.backgroundColor =
    colors[Math.floor(Math.random() * colors.length)];
  confetti.style.borderRadius = "50%";
  confetti.style.pointerEvents = "none";
  confetti.style.zIndex = "9999";
  document.body.appendChild(confetti);

  const angle = Math.random() * Math.PI * 2;
  const velocity = 5 + Math.random() * 10;
  const vx = Math.cos(angle) * velocity;
  const vy = Math.sin(angle) * velocity - 5;

  const startTime = Date.now();
  const duration = 2000;

  const animate = () => {
    const elapsed = Date.now() - startTime;
    const progress = elapsed / duration;

    if (progress >= 1) {
      confetti.remove();
      return;
    }

    const posX = x * window.innerWidth + (vx * elapsed) / 10;
    const posY =
      y * window.innerHeight +
      (vy * elapsed) / 10 +
      (9.8 * elapsed * elapsed) / 4000;

    confetti.style.left = posX + "px";
    confetti.style.top = posY + "px";
    confetti.style.opacity = String(1 - progress);

    requestAnimationFrame(animate);
  };

  animate();
}
