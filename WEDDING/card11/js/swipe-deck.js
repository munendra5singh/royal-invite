/**
 * ============================================================================
 * REUSABLE SWIPEABLE REVEAL CARD DECK ENGINE
 * - Mathematically centers the active card on every screen size (360px - 1440px+)
 * - Balances previous & next neighboring card previews
 * - Smooth pointer/touch drag with vertical scroll detection
 * - Drag-vs-Tap guard + keyboard arrows + ResizeObserver re-centering
 * ============================================================================
 */
(function () {
  window.createSwipeDeck = function createSwipeDeck(rootEl, options) {
    if (!rootEl) return null;

    const viewport = rootEl.querySelector(".swipe-viewport");
    const track = rootEl.querySelector(".swipe-track");
    const slides = Array.from(rootEl.querySelectorAll(".swipe-card"));
    const prevBtn = rootEl.querySelector("[data-deck-prev]");
    const nextBtn = rootEl.querySelector("[data-deck-next]");
    const dotsWrap = rootEl.querySelector("[data-deck-dots]");
    const counterEl = rootEl.querySelector("[data-deck-counter]");

    if (!viewport || !track || !slides.length) return null;

    let activeIndex = Math.max(0, Math.min(options?.initialIndex || 0, slides.length - 1));
    let isDragging = false;
    let dragAxis = null;
    let startX = 0;
    let startY = 0;
    let currentDx = 0;
    let startTime = 0;
    let didDragMove = false;

    const pad = (n) => String(n).padStart(2, "0");

    if (dotsWrap) {
      dotsWrap.innerHTML = slides
        .map(
          (_, idx) =>
            `<button type="button" class="swipe-dot ${idx === activeIndex ? "is-active" : ""}" data-dot-idx="${idx}" aria-label="Go to card ${idx + 1} of ${slides.length}"></button>`
        )
        .join("");

      dotsWrap.onclick = (e) => {
        const dot = e.target.closest("[data-dot-idx]");
        if (dot) goTo(Number(dot.dataset.dotIdx));
      };
    }

    function getMetrics() {
      const first = slides[0];
      const cardWidth = first ? first.offsetWidth : 300;
      const trackStyle = window.getComputedStyle(track);
      const gap = parseFloat(trackStyle.columnGap || trackStyle.gap || "16") || 16;
      const viewportWidth = viewport.clientWidth || window.innerWidth;
      const centerOffset = (viewportWidth - cardWidth) / 2;
      return { cardWidth, gap, step: cardWidth + gap, centerOffset };
    }

    function applyClasses() {
      slides.forEach((slide, idx) => {
        slide.classList.remove("is-active", "is-prev", "is-next", "is-far");
        if (idx === activeIndex) {
          slide.classList.add("is-active");
          slide.setAttribute("aria-hidden", "false");
        } else if (idx === activeIndex - 1) {
          slide.classList.add("is-prev");
          slide.setAttribute("aria-hidden", "true");
        } else if (idx === activeIndex + 1) {
          slide.classList.add("is-next");
          slide.setAttribute("aria-hidden", "true");
        } else {
          slide.classList.add("is-far");
          slide.setAttribute("aria-hidden", "true");
        }
      });

      if (prevBtn) prevBtn.disabled = activeIndex === 0;
      if (nextBtn) nextBtn.disabled = activeIndex === slides.length - 1;
      if (counterEl) counterEl.textContent = `${pad(activeIndex + 1)} / ${pad(slides.length)}`;

      if (dotsWrap) {
        dotsWrap.querySelectorAll(".swipe-dot").forEach((dot, idx) => {
          dot.classList.toggle("is-active", idx === activeIndex);
          dot.setAttribute("aria-current", idx === activeIndex ? "true" : "false");
        });
      }
    }

    function updatePosition(dragOffsetPx, animate) {
      const { step, centerOffset } = getMetrics();
      const baseX = centerOffset - activeIndex * step;
      const totalX = baseX + (dragOffsetPx || 0);
      track.style.transition = animate
        ? "transform 0.54s cubic-bezier(0.22, 1.12, 0.36, 1)"
        : "none";
      track.style.transform = `translate3d(${Math.round(totalX)}px, 0, 0)`;
    }

    function goTo(index, animate = true) {
      const clamped = Math.max(0, Math.min(index, slides.length - 1));
      activeIndex = clamped;
      applyClasses();
      updatePosition(0, animate);
      if (typeof options?.onChange === "function") {
        options.onChange(activeIndex, slides[activeIndex]);
      }
    }

    if (prevBtn) prevBtn.onclick = () => goTo(activeIndex - 1);
    if (nextBtn) nextBtn.onclick = () => goTo(activeIndex + 1);

    const onStart = (x, y, target) => {
      if (target && target.closest("input, textarea, select, option, label, button, a")) {
        return false;
      }
      isDragging = true;
      dragAxis = null;
      startX = x;
      startY = y;
      currentDx = 0;
      startTime = Date.now();
      didDragMove = false;
      return true;
    };

    const onMove = (x, y, cancelableEvent) => {
      if (!isDragging) return;
      const dx = x - startX;
      const dy = y - startY;

      if (!dragAxis) {
        if (Math.abs(dx) > 7 || Math.abs(dy) > 7) {
          dragAxis = Math.abs(dx) >= Math.abs(dy) ? "x" : "y";
        } else {
          return;
        }
      }

      if (dragAxis === "y") {
        isDragging = false;
        return;
      }

      if (cancelableEvent && cancelableEvent.cancelable) {
        cancelableEvent.preventDefault();
      }

      didDragMove = Math.abs(dx) > 8;
      const atStart = activeIndex === 0 && dx > 0;
      const atEnd = activeIndex === slides.length - 1 && dx < 0;
      currentDx = atStart || atEnd ? dx * 0.32 : dx;
      updatePosition(currentDx, false);
    };

    const onEnd = () => {
      if (!isDragging) return;
      isDragging = false;

      if (dragAxis !== "x") {
        updatePosition(0, true);
        return;
      }

      const elapsed = Math.max(1, Date.now() - startTime);
      const velocity = currentDx / elapsed;
      const { step } = getMetrics();
      const threshold = Math.min(68, step * 0.17);

      if (currentDx < -threshold || velocity < -0.32) {
        goTo(activeIndex + 1);
      } else if (currentDx > threshold || velocity > 0.32) {
        goTo(activeIndex - 1);
      } else {
        goTo(activeIndex);
      }

      window.setTimeout(() => {
        didDragMove = false;
      }, 60);
    };

    // Guard against re-binding multiple listeners if deck is re-initialized (e.g. Gallery filter)
    if (!viewport.dataset.deckBound) {
      viewport.dataset.deckBound = "1";

      viewport.addEventListener(
        "touchstart",
        (e) => {
          if (e.touches.length === 1) {
            onStart(e.touches[0].clientX, e.touches[0].clientY, e.target);
          }
        },
        { passive: true }
      );

      viewport.addEventListener(
        "touchmove",
        (e) => {
          if (e.touches.length === 1) {
            onMove(e.touches[0].clientX, e.touches[0].clientY, e);
          }
        },
        { passive: false }
      );

      viewport.addEventListener("touchend", onEnd, { passive: true });
      viewport.addEventListener("touchcancel", onEnd, { passive: true });

      viewport.addEventListener("mousedown", (e) => {
        if (e.button !== 0) return;
        if (onStart(e.clientX, e.clientY, e.target)) {
          viewport.classList.add("is-grabbing");
        }
      });

      window.addEventListener("mousemove", (e) => {
        if (isDragging) onMove(e.clientX, e.clientY, e);
      });

      window.addEventListener("mouseup", () => {
        if (isDragging) {
          viewport.classList.remove("is-grabbing");
          onEnd();
        }
      });

      viewport.addEventListener(
        "click",
        (e) => {
          if (didDragMove) {
            e.preventDefault();
            e.stopPropagation();
          }
        },
        true
      );
    }

    rootEl.onkeydown = (e) => {
      if (e.target && e.target.closest("input, textarea, select")) return;
      if (e.key === "ArrowRight") {
        e.preventDefault();
        goTo(activeIndex + 1);
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        goTo(activeIndex - 1);
      }
    };

    if ("ResizeObserver" in window && !viewport._deckRO) {
      viewport._deckRO = new ResizeObserver(() => {
        if (typeof viewport._deckRefresh === "function") viewport._deckRefresh();
      });
      viewport._deckRO.observe(viewport);
    }
    viewport._deckRefresh = () => updatePosition(0, false);

    applyClasses();
    window.requestAnimationFrame(() => updatePosition(0, false));

    return {
      goTo,
      refresh: () => updatePosition(0, false),
      getActiveIndex: () => activeIndex
    };
  };
})();
