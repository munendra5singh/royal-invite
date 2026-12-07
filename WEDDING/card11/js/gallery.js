/**
 * ============================================================================
 * SECTION 5: 3D FLOATING MAGAZINE GALLERY & INTERACTIVE READER
 * - 3D floating cover with 6 tilted depth cards + central featured card
 * - Smooth EXPLORE outward dispersion & reveal transition
 * - 6 category filters (All, Couple, Ceremonies, Palace, Family, Celebrations)
 * - Centered SwipeDeck + Prev/Next + Keyboard + Fullscreen Zoomable Lightbox
 * ============================================================================
 */
(function () {
  window.initGallery = function initGallery(config) {
    const photos = config.gallery?.photos || [];
    const videos = config.media?.videos || [];

    const magStage = document.getElementById("galleryMagStage");
    const floatingGrid = document.getElementById("magFloatingGrid");
    const exploreBtn = document.getElementById("galleryExploreBtn");
    const readerEl = document.getElementById("galleryReader");
    const readerHeader = document.getElementById("galleryReaderHeader");
    const backCoverBtn = document.getElementById("galleryBackCoverBtn");
    const closeReaderBtn = document.getElementById("galleryCloseReaderBtn");

    const filtersWrap = document.getElementById("galleryFilters");
    const trackEl = document.getElementById("galleryTrack");
    const videoWrap = document.getElementById("videoGalleryCards");

    const lightbox = document.getElementById("galleryLightbox");
    const lbImg = document.getElementById("lightboxImg");
    const lbCaption = document.getElementById("lightboxCaption");
    const lbClose = document.getElementById("lightboxClose");
    const lbZoom = document.getElementById("lightboxZoom");
    const lbPrev = document.getElementById("lightboxPrev");
    const lbNext = document.getElementById("lightboxNext");

    if (!trackEl) return;

    let activeFilter = "all";
    let filteredPhotos = photos.slice();
    let lbIndex = 0;
    let isZoomed = false;
    let lastFocusedCard = null;
    let deckInstance = null;
    let isTransitioning = false;

    const renderPhotos = () => {
      filteredPhotos =
        activeFilter === "all" ? photos : photos.filter((p) => p.category === activeFilter);

      trackEl.innerHTML = filteredPhotos
        .map(
          (item, idx) => `
          <figure class="swipe-card swipe-card--wide gallery-swipe-card" tabindex="0" role="button" aria-label="View ${escapeHtml(item.title)} full screen" data-photo-idx="${idx}">
            <img class="swipe-card__img" src="${escapeHtml(item.src)}" data-fallback="${escapeHtml(item.fallbackSrc || "assets/images/couple-hero.jpg")}" alt="${escapeHtml(item.title)} — ${escapeHtml(item.caption)}" decoding="async" />
            <span class="gallery-swipe-card__zoom" aria-hidden="true">⊕</span>
            <figcaption class="gallery-swipe-card__caption">
              <strong>${escapeHtml(item.title)}</strong>
              <span>${escapeHtml(item.caption)}</span>
            </figcaption>
          </figure>`
        )
        .join("");

      trackEl.querySelectorAll("img[data-fallback]").forEach((img) => {
        img.addEventListener(
          "error",
          () => {
            const fb = img.getAttribute("data-fallback");
            if (fb && img.getAttribute("src") !== fb) img.src = fb;
          },
          { once: true }
        );
      });

      if (readerEl && !readerEl.hidden && typeof window.createSwipeDeck === "function") {
        deckInstance = window.createSwipeDeck(readerEl, { initialIndex: 0 });
      }
    };

    const renderVideos = () => {
      if (!videoWrap) return;
      videoWrap.innerHTML = videos
        .map(
          (vid) => `
          <article class="video-card">
            <video controls playsinline preload="metadata" poster="${escapeHtml(vid.poster || "")}" aria-label="${escapeHtml(vid.title)}">
              <source src="${escapeHtml(vid.src)}" type="video/mp4" />
            </video>
            <div class="video-card__body">
              <h4>${escapeHtml(vid.title)}</h4>
              <p>${escapeHtml(vid.description)}</p>
            </div>
          </article>`
        )
        .join("");
    };

    // Subtle 3D perspective tilt on desktop hover
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (magStage && floatingGrid && !reducedMotion && window.matchMedia("(pointer: fine)").matches) {
      magStage.addEventListener("mousemove", (e) => {
        if (magStage.classList.contains("is-exploring")) return;
        const rect = magStage.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width - 0.5;
        const y = (e.clientY - rect.top) / rect.height - 0.5;
        floatingGrid.style.transform = `rotateY(${(x * 7).toFixed(2)}deg) rotateX(${(-y * 5).toFixed(2)}deg)`;
      });
      magStage.addEventListener("mouseleave", () => {
        floatingGrid.style.transform = "";
      });
    }

    // EXPLORE Transition: 3D Cover -> Interactive Gallery Reader
    const openMagazineReader = () => {
      if (!magStage || !readerEl || isTransitioning) return;
      isTransitioning = true;
      magStage.classList.add("is-exploring");
      if (floatingGrid) floatingGrid.style.transform = "";

      const delay = reducedMotion ? 20 : 480;
      window.setTimeout(() => {
        magStage.hidden = true;
        readerEl.hidden = false;
        if (readerHeader) readerHeader.hidden = false;

        if (typeof window.createSwipeDeck === "function") {
          deckInstance = window.createSwipeDeck(readerEl, { initialIndex: 0 });
        }

        window.requestAnimationFrame(() => {
          readerEl.classList.add("is-revealed");
          if (deckInstance) deckInstance.refresh();
          isTransitioning = false;
        });
      }, delay);
    };

    const returnToCover = () => {
      if (!magStage || !readerEl || isTransitioning) return;
      isTransitioning = true;
      readerEl.classList.remove("is-revealed");

      window.setTimeout(() => {
        readerEl.hidden = true;
        if (readerHeader) readerHeader.hidden = true;
        magStage.hidden = false;
        window.requestAnimationFrame(() => {
          magStage.classList.remove("is-exploring");
          isTransitioning = false;
        });
      }, reducedMotion ? 20 : 280);
    };

    if (exploreBtn) exploreBtn.addEventListener("click", openMagazineReader);
    if (backCoverBtn) backCoverBtn.addEventListener("click", returnToCover);
    if (closeReaderBtn) closeReaderBtn.addEventListener("click", returnToCover);

    // Lightbox logic
    const updateLightbox = () => {
      const item = filteredPhotos[lbIndex];
      if (!item || !lbImg || !lbCaption) return;
      isZoomed = false;
      lbImg.classList.remove("is-zoomed");
      lbImg.src = item.src;
      lbImg.alt = item.title;
      lbCaption.textContent = `${item.title} — ${item.caption} (${lbIndex + 1} of ${filteredPhotos.length})`;
      if (lbZoom) lbZoom.setAttribute("aria-pressed", "false");
    };

    const openLightbox = (idx, triggerEl) => {
      if (!lightbox || !filteredPhotos.length) return;
      lastFocusedCard = triggerEl || document.activeElement;
      lbIndex = idx;
      updateLightbox();
      lightbox.classList.add("is-open");
      lightbox.setAttribute("aria-hidden", "false");
      document.body.style.overflow = "hidden";
      if (lbClose) lbClose.focus();
    };

    const closeLightbox = () => {
      if (!lightbox) return;
      lightbox.classList.remove("is-open");
      lightbox.setAttribute("aria-hidden", "true");
      document.body.style.overflow = "";
      isZoomed = false;
      if (lbImg) lbImg.classList.remove("is-zoomed");
      if (lastFocusedCard && typeof lastFocusedCard.focus === "function") {
        lastFocusedCard.focus();
      }
    };

    const stepLightbox = (delta) => {
      if (!filteredPhotos.length) return;
      lbIndex = (lbIndex + delta + filteredPhotos.length) % filteredPhotos.length;
      updateLightbox();
      if (deckInstance) deckInstance.goTo(lbIndex);
    };

    const toggleZoom = () => {
      if (!lbImg) return;
      isZoomed = !isZoomed;
      lbImg.classList.toggle("is-zoomed", isZoomed);
      if (lbZoom) lbZoom.setAttribute("aria-pressed", String(isZoomed));
    };

    if (filtersWrap) {
      filtersWrap.addEventListener("click", (e) => {
        const pill = e.target.closest("[data-filter]");
        if (!pill) return;
        activeFilter = pill.dataset.filter;
        filtersWrap.querySelectorAll(".filter-pill").forEach((b) => {
          b.classList.toggle("is-active", b === pill);
        });
        renderPhotos();
      });
    }

    trackEl.addEventListener("click", (e) => {
      const card = e.target.closest("[data-photo-idx]");
      if (!card) return;
      openLightbox(Number(card.dataset.photoIdx), card);
    });

    trackEl.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        const card = e.target.closest("[data-photo-idx]");
        if (card) {
          e.preventDefault();
          openLightbox(Number(card.dataset.photoIdx), card);
        }
      }
    });

    if (lbClose) lbClose.addEventListener("click", closeLightbox);
    if (lbZoom) lbZoom.addEventListener("click", toggleZoom);
    if (lbImg) lbImg.addEventListener("click", toggleZoom);
    if (lbPrev) lbPrev.addEventListener("click", () => stepLightbox(-1));
    if (lbNext) lbNext.addEventListener("click", () => stepLightbox(1));

    if (lightbox) {
      lightbox.addEventListener("click", (e) => {
        if (e.target === lightbox) closeLightbox();
      });

      let startX = 0;
      lightbox.addEventListener("touchstart", (e) => {
        startX = e.changedTouches[0].clientX;
      }, { passive: true });
      lightbox.addEventListener("touchend", (e) => {
        const dx = e.changedTouches[0].clientX - startX;
        if (Math.abs(dx) > 48 && !isZoomed) {
          stepLightbox(dx < 0 ? 1 : -1);
        }
      }, { passive: true });
    }

    document.addEventListener("keydown", (e) => {
      if (!lightbox || !lightbox.classList.contains("is-open")) return;
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft") stepLightbox(-1);
      if (e.key === "ArrowRight") stepLightbox(1);
    });

    renderPhotos();
    renderVideos();
  };

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }
})();
