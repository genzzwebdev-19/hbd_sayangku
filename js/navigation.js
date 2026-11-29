/**
 * ===================================================================
 * 🧭 SPECIAL BIRTHDAY EXPERIENCE - NAVIGATION CONTROLLER (navigation.js)
 * ===================================================================
 */

const Navigation = (function () {
  let currentSectionId = "section-envelope";
  const allSectionIds = [
    "section-envelope",
    "section-reveal",
    "section-surprises",
    "section-journey",
    "section-moment",
    "section-playlist",
    "section-gift"
  ];

  function init() {
    bindSectionTransitions();
  }

  function goToSection(sectionName) {
    const targetId = sectionName.startsWith("section-")
      ? sectionName
      : `section-${sectionName}`;

    if (!allSectionIds.includes(targetId)) return;

    allSectionIds.forEach((id) => {
      const sec = document.getElementById(id);
      if (sec) {
        if (id === targetId) {
          sec.classList.add("active");
        } else {
          sec.classList.remove("active");
        }
      }
    });

    currentSectionId = targetId;
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function bindSectionTransitions() {
    // ✉️ Section 1 Envelope Click
    const envelopeWrapper = document.getElementById("envelope-wrapper");
    const envelopeInstruction = document.querySelector(".envelope-instruction");

    function openEnvelopeAndStartMusic() {
      if (!envelopeWrapper || envelopeWrapper.classList.contains("open")) return;
      envelopeWrapper.classList.add("open");

      // 🎵 Mulai putar musik otomatis saat amplop dibuka (karena sudah ada interaksi klik pengguna)
      if (typeof MusicPlayer !== "undefined") {
        MusicPlayer.play();
      }

      // Subtle confetti spark
      if (typeof EffectsEngine !== "undefined") {
        const rect = envelopeWrapper.getBoundingClientRect();
        EffectsEngine.triggerConfettiBurst(
          rect.left + rect.width / 2,
          rect.top + rect.height / 2
        );
      }

      setTimeout(() => {
        goToSection("reveal");
      }, 1300);
    }

    if (envelopeWrapper) {
      envelopeWrapper.addEventListener("click", openEnvelopeAndStartMusic);
    }

    if (envelopeInstruction) {
      envelopeInstruction.style.cursor = "pointer";
      envelopeInstruction.addEventListener("click", openEnvelopeAndStartMusic);
    }

    // 🎂 Section 2 Reveal Button Click
    const btnToSurprises = document.getElementById("btn-to-surprises");
    if (btnToSurprises) {
      btnToSurprises.addEventListener("click", function () {
        goToSection("surprises");
      });
    }

    // 🌟 Section 3 Surprises Menu Cards
    const menuCards = document.querySelectorAll(".surprise-menu-card");
    menuCards.forEach((card) => {
      card.addEventListener("click", function () {
        const target = this.getAttribute("data-target");
        if (target) {
          goToSection(target);
        }
      });
    });

    // 🔙 Back Buttons
    const backButtons = document.querySelectorAll(".btn-back-nav");
    backButtons.forEach((btn) => {
      btn.addEventListener("click", function () {
        goToSection("surprises");
      });
    });

    // 🎁 Section 7 Interactive Gift Box
    const giftBox = document.getElementById("gift-box-wrapper");
    const finalModal = document.getElementById("final-modal");
    const btnReplay = document.getElementById("btn-replay-story");

    if (giftBox) {
      giftBox.addEventListener("click", function () {
        if (giftBox.classList.contains("opened")) return;

        // Shake animation
        const container = giftBox.querySelector(".gift-box-container");
        if (container) {
          container.classList.add("box-shake");
        }

        setTimeout(() => {
          giftBox.classList.add("opened");

          // Grand Confetti Explosion!
          if (typeof EffectsEngine !== "undefined") {
            const rect = giftBox.getBoundingClientRect();
            const cx = rect.left + rect.width / 2;
            const cy = rect.top + rect.height / 2;
            EffectsEngine.triggerConfettiBurst(cx, cy);
            setTimeout(() => EffectsEngine.triggerConfettiBurst(cx, cy), 300);
            setTimeout(() => EffectsEngine.triggerConfettiBurst(cx, cy), 600);
          }

          // Show Final Message Modal
          setTimeout(() => {
            if (finalModal) {
              finalModal.classList.add("active");
            }
          }, 900);
        }, 700);
      });
    }

    // 🔄 Replay Story Button
    if (btnReplay) {
      btnReplay.addEventListener("click", function () {
        if (finalModal) finalModal.classList.remove("active");
        if (giftBox) {
          giftBox.classList.remove("opened");
          const container = giftBox.querySelector(".gift-box-container");
          if (container) container.classList.remove("box-shake");
        }

        if (envelopeWrapper) {
          envelopeWrapper.classList.remove("open");
        }

        // Siapkan kembali lagu dari awal agar otomatis berputar saat amplop dibuka kembali
        if (typeof MusicPlayer !== "undefined") {
          MusicPlayer.loadTrack(0, false);
        }

        goToSection("envelope");
      });
    }
  }

  return {
    init,
    goToSection,
    getCurrentSection: () => currentSectionId
  };
})();