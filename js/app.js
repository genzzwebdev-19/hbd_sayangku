/**
 * ===================================================================
 * 🚀 SPECIAL BIRTHDAY EXPERIENCE - MAIN APPLICATION (app.js)
 * ===================================================================
 */

document.addEventListener("DOMContentLoaded", function () {
  const cfg = window.birthdayConfig || {};

  // 1. Populate Envelope Section
  if (cfg.envelope) {
    setText("envelope-title", cfg.envelope.title);
    setText("envelope-subtitle", cfg.envelope.subtitle);
    setText("envelope-instruction-text", cfg.envelope.instruction);
    setText("wax-seal-initial", cfg.envelope.waxSealInitial);
  }
  if (cfg.recipientName) {
    setText("envelope-recipient-name", cfg.recipientName);
  }

  // 2. Populate Birthday Reveal Section
  if (cfg.reveal) {
    setText("reveal-title", cfg.reveal.title);
    setText("reveal-subtitle", cfg.reveal.subtitle);
    setText("reveal-tagline", cfg.reveal.tagline);
    setText("btn-to-surprises-text", cfg.reveal.buttonText);

    if (Array.isArray(cfg.reveal.cards)) {
      const revealPhotos = document.querySelectorAll(".reveal-scrapbook-photos .polaroid-card");
      cfg.reveal.cards.forEach((card, idx) => {
        if (revealPhotos[idx]) {
          const img = revealPhotos[idx].querySelector("img");
          const caption = revealPhotos[idx].querySelector(".polaroid-caption");
          if (img && card.image) img.src = card.image;
          if (caption && card.caption) caption.textContent = card.caption;
          if (card.rotation !== undefined) {
            revealPhotos[idx].style.transform = `rotate(${card.rotation}deg)`;
          }
        }
      });
    }
  }
  if (cfg.birthdayDate) {
    setText("reveal-date-text", cfg.birthdayDate);
  }

  // 3. Populate Surprises Menu
  if (cfg.surprisesMenu) {
    setText("surprises-title", cfg.surprisesMenu.title);
    setText("surprises-subtitle", cfg.surprisesMenu.subtitle);
  }

  // 4. Initialize Journey Gallery
  if (cfg.journey) {
    setText("journey-title", cfg.journey.title);
    setText("journey-subtitle", cfg.journey.subtitle);
    setText("journey-back-text", cfg.journey.backButton);
    if (typeof GalleryModule !== "undefined") {
      GalleryModule.init(cfg.journey.items);
    }
  }

  // 5. Populate Moment (Letter) Section
  if (cfg.moment) {
    setText("moment-title", cfg.moment.title);
    setText("moment-back-text", cfg.moment.backButton);
    setText("letter-heading-text", cfg.moment.letterHeading);

    const letterBody = document.getElementById("letter-body-content");
    if (letterBody && Array.isArray(cfg.moment.paragraphs)) {
      letterBody.innerHTML = cfg.moment.paragraphs
        .map((p) => `<p>${escapeHtml(p)}</p>`)
        .join("");
    }

    setText("letter-sign-text", cfg.moment.signature);
    setText("letter-sender-text", cfg.moment.sender || cfg.senderName);
  }

  // 6. Initialize Playlist & Music Player
  if (cfg.playlist) {
    setText("playlist-title", cfg.playlist.title);
    setText("playlist-subtitle", cfg.playlist.subtitle);
    setText("playlist-back-text", cfg.playlist.backButton);
    if (typeof MusicPlayer !== "undefined") {
      MusicPlayer.init(cfg.playlist.songs);
    }
  }

  // 7. Populate Gift Section
  if (cfg.gift) {
    setText("gift-title", cfg.gift.title);
    setText("gift-subtitle", cfg.gift.subtitle);
    setText("gift-instruction-text", cfg.gift.instruction);
    setText("btn-replay-text", cfg.gift.replayButton);

    if (cfg.gift.finalLetter) {
      setText("final-card-badge", cfg.gift.finalLetter.badge);
      setText("final-card-title", cfg.gift.finalLetter.title);
      setText("final-card-message", cfg.gift.finalLetter.message);
      setText("final-card-quote", cfg.gift.finalLetter.quote);
      setText("final-card-sign", cfg.gift.finalLetter.signature);
    }
  }

  // Initialize Navigation Controller
  if (typeof Navigation !== "undefined") {
    Navigation.init();
  }

  // Helper utility functions
  function setText(id, text) {
    if (!text) return;
    const elem = document.getElementById(id);
    if (elem) elem.textContent = text;
  }

  function escapeHtml(text) {
    const div = document.createElement("div");
    div.textContent = text;
    return div.innerHTML;
  }
});