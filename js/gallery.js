/**
 * ===================================================================
 * 📸 SPECIAL BIRTHDAY EXPERIENCE - JOURNEY GALLERY (gallery.js)
 * ===================================================================
 */

const GalleryModule = (function () {
  let gridContainer, lightboxModal, lightboxImg, lightboxCaption, lightboxClose;

  function init(journeyItems) {
    gridContainer = document.getElementById("journey-grid");
    lightboxModal = document.getElementById("lightbox-modal");
    lightboxImg = document.getElementById("lightbox-img");
    lightboxCaption = document.getElementById("lightbox-caption");
    lightboxClose = document.getElementById("lightbox-close");

    renderGallery(journeyItems);
    bindLightboxEvents();
  }

  function renderGallery(items) {
    if (!gridContainer || !items) return;
    gridContainer.innerHTML = "";

    items.forEach((item, index) => {
      const wrapper = document.createElement("div");
      wrapper.className = "journey-item";
      
      const rotation = item.rotation !== undefined ? item.rotation : (index % 2 === 0 ? -2.5 : 2.5);

      wrapper.innerHTML = `
        <div class="journey-polaroid" style="transform: rotate(${rotation}deg);">
          <div class="washi-tape"></div>
          <div class="journey-img-box">
            <img src="${item.image}" alt="${item.caption}" loading="lazy">
          </div>
          <div class="journey-footer">
            <div class="journey-caption">${item.caption}</div>
            <div class="journey-date">${item.date || ""}</div>
          </div>
        </div>
      `;

      wrapper.querySelector(".journey-polaroid").addEventListener("click", function () {
        openLightbox(item);
      });

      gridContainer.appendChild(wrapper);
    });
  }

  function bindLightboxEvents() {
    if (!lightboxModal) return;

    if (lightboxClose) {
      lightboxClose.addEventListener("click", closeLightbox);
    }

    lightboxModal.addEventListener("click", function (e) {
      if (e.target === lightboxModal) {
        closeLightbox();
      }
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && lightboxModal.classList.contains("active")) {
        closeLightbox();
      }
    });
  }

  function openLightbox(item) {
    if (!lightboxModal || !lightboxImg) return;
    lightboxImg.src = item.image;
    lightboxImg.alt = item.caption;
    if (lightboxCaption) {
      lightboxCaption.textContent = item.caption;
    }
    lightboxModal.classList.add("active");
    document.body.style.overflow = "hidden";
  }

  function closeLightbox() {
    if (!lightboxModal) return;
    lightboxModal.classList.remove("active");
    document.body.style.overflow = "";
  }

  return {
    init,
    openLightbox,
    closeLightbox
  };
})();