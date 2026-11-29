/**
 * ===================================================================
 * ✨ SPECIAL BIRTHDAY EXPERIENCE - VISUAL EFFECTS & PARTICLES (effects.js)
 * ===================================================================
 */

const EffectsEngine = (function () {
  let canvas, ctx;
  let particles = [];
  let confettiList = [];
  let animationFrameId = null;
  let width, height;

  function init() {
    canvas = document.getElementById("bg-canvas");
    if (!canvas) return;
    ctx = canvas.getContext("2d");
    resize();
    window.addEventListener("resize", resize);

    // Create initial starry particles
    const particleCount = window.innerWidth < 600 ? 35 : 65;
    particles = [];
    for (let i = 0; i < particleCount; i++) {
      particles.push(createParticle());
    }

    animate();
  }

  function resize() {
    if (!canvas) return;
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  }

  function createParticle() {
    return {
      x: Math.random() * (width || window.innerWidth),
      y: Math.random() * (height || window.innerHeight),
      size: Math.random() * 2.5 + 0.8,
      speedX: (Math.random() - 0.5) * 0.4,
      speedY: -Math.random() * 0.5 - 0.2, // Drifting upwards
      opacity: Math.random() * 0.7 + 0.3,
      pulse: Math.random() * 0.05 + 0.01,
      isHeart: Math.random() > 0.85 // 15% are floating hearts
    };
  }

  function drawHeart(x, y, size, opacity) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(size / 10, size / 10);
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.bezierCurveTo(-5, -5, -10, 0, -10, 5);
    ctx.bezierCurveTo(-10, 10, 0, 15, 0, 20);
    ctx.bezierCurveTo(0, 15, 10, 10, 10, 5);
    ctx.bezierCurveTo(10, 0, 5, -5, 0, 0);
    ctx.fillStyle = `rgba(255, 214, 235, ${opacity})`;
    ctx.fill();
    ctx.restore();
  }

  function animate() {
    ctx.clearRect(0, 0, width, height);

    // Update and draw floating particles
    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];
      p.x += p.speedX;
      p.y += p.speedY;
      p.opacity += Math.sin(Date.now() * p.pulse * 0.05) * 0.02;

      // Wrap around
      if (p.y < -20) {
        p.y = height + 20;
        p.x = Math.random() * width;
      }
      if (p.x < -20) p.x = width + 20;
      if (p.x > width + 20) p.x = -20;

      const safeOpacity = Math.max(0.1, Math.min(0.9, p.opacity));

      if (p.isHeart) {
        drawHeart(p.x, p.y, p.size * 3.5, safeOpacity);
      } else {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 243, 232, ${safeOpacity})`;
        ctx.shadowBlur = 8;
        ctx.shadowColor = "rgba(247, 37, 184, 0.7)";
        ctx.fill();
        ctx.shadowBlur = 0; // reset
      }
    }

    // Update and draw confetti bursts
    if (confettiList.length > 0) {
      for (let i = confettiList.length - 1; i >= 0; i--) {
        const c = confettiList[i];
        c.x += c.vx;
        c.y += c.vy;
        c.vy += c.gravity;
        c.rotation += c.rotSpeed;
        c.opacity -= 0.007;

        if (c.opacity <= 0 || c.y > height + 50) {
          confettiList.splice(i, 1);
          continue;
        }

        ctx.save();
        ctx.translate(c.x, c.y);
        ctx.rotate(c.rotation);
        ctx.fillStyle = c.color;
        ctx.globalAlpha = Math.max(0, c.opacity);

        if (c.isHeart) {
          drawHeart(0, 0, c.size, c.opacity);
        } else {
          ctx.fillRect(-c.size / 2, -c.size / 2, c.size, c.size * 1.5);
        }
        ctx.restore();
      }
    }

    animationFrameId = requestAnimationFrame(animate);
  }

  // Trigger Romantic Confetti Burst
  function triggerConfettiBurst(originX, originY) {
    const colors = [
      "#c90091", // Magenta
      "#f725b8", // Hot Pink
      "#ffd6eb", // Soft Pink
      "#fff3e8", // Champagne
      "#ffd700", // Gold
      "#ffffff"  // Pure White
    ];

    const count = 120;
    const startX = originX || (width ? width / 2 : window.innerWidth / 2);
    const startY = originY || (height ? height / 2 : window.innerHeight / 2);

    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = Math.random() * 12 + 4;

      confettiList.push({
        x: startX,
        y: startY,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 5,
        gravity: 0.28,
        size: Math.random() * 8 + 6,
        color: colors[Math.floor(Math.random() * colors.length)],
        rotation: Math.random() * Math.PI,
        rotSpeed: (Math.random() - 0.5) * 0.25,
        opacity: 1,
        isHeart: Math.random() > 0.6
      });
    }
  }

  return {
    init,
    triggerConfettiBurst
  };
})();

// Auto-init effects when DOM is loaded
if (typeof document !== "undefined") {
  document.addEventListener("DOMContentLoaded", EffectsEngine.init);
}