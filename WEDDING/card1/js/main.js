/**
 * ============================================================================
 * WITH LOVE — WEDDING INVITATION INTERACTIVE APPLICATION
 * ============================================================================
 */

(function () {
  "use strict";

  const CONFIG = window.WEDDING_CONFIG || {};
  const REDUCED_MOTION = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const HAS_HOVER = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  // --------------------------------------------------------------------------
  // UTILITIES
  // --------------------------------------------------------------------------
  const qs = (sel, parent = document) => parent.querySelector(sel);
  const qsa = (sel, parent = document) => Array.from(parent.querySelectorAll(sel));

  let toastTimer = null;
  function showToast(message) {
    const toast = qs("#toast");
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.classList.remove("is-visible");
    }, 4200);
  }

  function createEl(tag, className, text) {
    const el = document.createElement(tag);
    if (className) el.className = className;
    if (text !== undefined) el.textContent = text;
    return el;
  }

  function refreshIcons() {
    if (window.lucide && typeof window.lucide.createIcons === "function") {
      window.lucide.createIcons();
    }
  }

  // --------------------------------------------------------------------------
  // 1. HYDRATE CONFIGURATION INTO DOM
  // --------------------------------------------------------------------------
  function hydrateConfig() {
    const { couple = {}, date = {}, music = {}, venue = {}, images = {} } = CONFIG;

    const map = {
      brideName: couple.brideName,
      groomName: couple.groomName,
      brideRole: couple.brideRole,
      groomRole: couple.groomRole,
      brideParents: couple.brideParents,
      groomParents: couple.groomParents,
      brideBio: couple.brideBio,
      groomBio: couple.groomBio,
      monogram: couple.monogram,
      hashtag: couple.hashtag,
      displayDate: date.displayDate,
      displayYear: date.displayYear,
      locationShort: date.locationShort,
      trackTitle: music.trackTitle,
    };

    qsa("[data-config]").forEach((el) => {
      const key = el.getAttribute("data-config");
      if (map[key] !== undefined && map[key] !== null) {
        el.textContent = map[key];
      }
    });

    // Core portraits & hero
    const heroImg = qs("#heroImg");
    if (heroImg && images.hero) heroImg.src = images.hero;

    const brideImg = qs("#brideImg");
    if (brideImg && images.bride) brideImg.src = images.bride;

    const groomImg = qs("#groomImg");
    if (groomImg && images.groom) groomImg.src = images.groom;

    // Venue section
    const venueImg = qs("#venueImg");
    if (venueImg && venue.image) venueImg.src = venue.image;

    const venueName = qs("#venueName");
    if (venueName && venue.name) venueName.textContent = venue.name;

    const venueAddr1 = qs("#venueAddress1");
    if (venueAddr1 && venue.addressLine1) venueAddr1.textContent = venue.addressLine1;

    const venueAddr2 = qs("#venueAddress2");
    if (venueAddr2 && venue.addressLine2) venueAddr2.textContent = venue.addressLine2;

    const venueConcierge = qs("#venueConcierge");
    if (venueConcierge && venue.conciergeNote) venueConcierge.textContent = venue.conciergeNote;

    const venueDirectionsBtn = qs("#venueDirectionsBtn");
    if (venueDirectionsBtn && venue.mapsDirectionsUrl) {
      venueDirectionsBtn.href = venue.mapsDirectionsUrl;
    }

    const venueMapFrame = qs("#venueMapFrame");
    if (venueMapFrame && venue.mapsQuery) {
      const query = encodeURIComponent(venue.mapsQuery);
      venueMapFrame.src = `https://maps.google.com/maps?q=${query}&t=&z=13&ie=UTF8&iwloc=&output=embed`;
    }

    renderStory();
    renderEvents();
    renderGallery();
    renderDressCode();
    renderRsvpEvents();
    refreshIcons();
  }

  function renderStory() {
    const container = qs("#storyTimeline");
    if (!container || !Array.isArray(CONFIG.story)) return;

    CONFIG.story.forEach((item, idx) => {
      const article = createEl("article", "timeline-item reveal-up");

      const node = createEl("div", "timeline-item__node");
      const heartIcon = createEl("i");
      heartIcon.setAttribute("data-lucide", idx === CONFIG.story.length - 1 ? "infinity" : "heart");
      heartIcon.setAttribute("aria-hidden", "true");
      node.appendChild(heartIcon);

      const media = createEl("div", "timeline-item__media");
      const mediaInner = createEl("div", "timeline-item__media-inner");
      const img = createEl("img", "timeline-item__img");
      img.src = item.image;
      img.alt = item.alt || item.title;
      img.loading = "lazy";
      mediaInner.appendChild(img);
      media.appendChild(mediaInner);

      const content = createEl("div", "timeline-item__content");
      content.appendChild(createEl("div", "timeline-item__chapter", item.milestone));
      content.appendChild(createEl("h3", "timeline-item__title", item.title));
      content.appendChild(createEl("div", "timeline-item__date", item.date));
      content.appendChild(createEl("p", "timeline-item__desc", item.description));

      article.append(media, node, content);
      container.appendChild(article);
    });
  }

  function renderEvents() {
    const grid = qs("#eventsGrid");
    if (!grid || !Array.isArray(CONFIG.events)) return;

    CONFIG.events.forEach((ev) => {
      const card = createEl("article", "event-card reveal-up");
      if (HAS_HOVER && !REDUCED_MOTION) {
        card.setAttribute("data-tilt", "true");
      }

      const media = createEl("div", "event-card__media");
      const img = createEl("img", "event-card__img");
      img.src = ev.image;
      img.alt = `${ev.name} celebration atmosphere`;
      img.loading = "lazy";

      const badge = createEl("span", "event-card__badge", ev.tag);

      const iconWrap = createEl("div", "event-card__icon");
      iconWrap.setAttribute("aria-hidden", "true");
      const iconEl = createEl("i");
      iconEl.setAttribute("data-lucide", ev.icon || "sparkles");
      iconWrap.appendChild(iconEl);

      media.append(img, badge, iconWrap);

      const body = createEl("div", "event-card__body");
      body.appendChild(createEl("h3", "event-card__title", ev.name));
      body.appendChild(createEl("p", "event-card__desc", ev.description));

      const details = createEl("ul", "event-card__details");

      const liDate = createEl("li", "event-card__detail");
      const calIcon = createEl("i");
      calIcon.setAttribute("data-lucide", "calendar");
      calIcon.setAttribute("aria-hidden", "true");
      liDate.append(calIcon, createEl("span", "", `${ev.date} · ${ev.time}`));

      const liVenue = createEl("li", "event-card__detail");
      const pinIcon = createEl("i");
      pinIcon.setAttribute("data-lucide", "map-pin");
      pinIcon.setAttribute("aria-hidden", "true");
      liVenue.append(pinIcon, createEl("span", "", ev.venue));

      const liAttire = createEl("li", "event-card__detail");
      const shirtIcon = createEl("i");
      shirtIcon.setAttribute("data-lucide", "sparkles");
      shirtIcon.setAttribute("aria-hidden", "true");
      liAttire.append(shirtIcon, createEl("span", "", `Attire: ${ev.attire}`));

      details.append(liDate, liVenue, liAttire);

      const mapBtn = createEl("a", "btn btn--outline btn--sm");
      mapBtn.href = ev.mapsUrl || (CONFIG.venue && CONFIG.venue.mapsDirectionsUrl) || "#venue";
      mapBtn.target = "_blank";
      mapBtn.rel = "noopener noreferrer";
      const navIcon = createEl("i");
      navIcon.setAttribute("data-lucide", "navigation");
      navIcon.setAttribute("aria-hidden", "true");
      mapBtn.append(navIcon, createEl("span", "", "Google Maps"));

      body.append(details, mapBtn);
      card.append(media, body);
      grid.appendChild(card);
    });
  }

  function renderGallery() {
    const grid = qs("#galleryGrid");
    if (!grid || !Array.isArray(CONFIG.gallery)) return;

    CONFIG.gallery.forEach((item, index) => {
      const card = createEl("figure", "gallery-item reveal-up");
      card.setAttribute("tabindex", "0");
      card.setAttribute("role", "button");
      card.setAttribute("aria-label", `View photo: ${item.caption}`);
      card.dataset.index = String(index);

      const frame = createEl("div", "gallery-item__frame");
      const img = createEl("img", "gallery-item__img");
      img.src = item.src;
      img.alt = item.alt || item.caption;
      img.loading = "lazy";

      const overlay = createEl("figcaption", "gallery-item__overlay");
      overlay.appendChild(createEl("span", "gallery-item__caption", item.caption));

      const zoom = createEl("span", "gallery-item__zoom");
      zoom.setAttribute("aria-hidden", "true");
      const zoomIcon = createEl("i");
      zoomIcon.setAttribute("data-lucide", "maximize-2");
      zoom.appendChild(zoomIcon);

      overlay.appendChild(zoom);
      frame.append(img, overlay);
      card.appendChild(frame);
      grid.appendChild(card);
    });
  }

  function renderDressCode() {
    const { dressCode } = CONFIG;
    if (!dressCode) return;

    const swatchesEl = qs("#dressSwatches");
    if (swatchesEl && Array.isArray(dressCode.swatches)) {
      dressCode.swatches.forEach((swatch) => {
        const card = createEl("div", "swatch-card");
        const circle = createEl("div", "swatch-circle");
        circle.style.backgroundColor = swatch.hex;
        circle.setAttribute("title", `${swatch.name} (${swatch.hex})`);

        card.append(
          circle,
          createEl("span", "swatch-card__name", swatch.name),
          createEl("span", "swatch-card__role", swatch.role)
        );
        swatchesEl.appendChild(card);
      });
    }

    const headline = qs("#dressHeadline");
    if (headline && dressCode.headlineNote) {
      headline.textContent = dressCode.headlineNote;
    }

    const suggestionsEl = qs("#dressSuggestions");
    if (suggestionsEl && Array.isArray(dressCode.suggestions)) {
      dressCode.suggestions.forEach((group, idx) => {
        const card = createEl("div", "dress-card");
        const iconWrap = createEl("div", "dress-card__icon");
        iconWrap.setAttribute("aria-hidden", "true");
        const icon = createEl("i");
        icon.setAttribute("data-lucide", idx === 0 ? "flower" : "award");
        iconWrap.appendChild(icon);

        card.append(
          iconWrap,
          createEl("h3", "dress-card__title", group.title),
          createEl("p", "dress-card__text", group.items)
        );
        suggestionsEl.appendChild(card);
      });
    }
  }

  function renderRsvpEvents() {
    const container = qs("#rsvpEventChecks");
    if (!container || !Array.isArray(CONFIG.events)) return;

    CONFIG.events.forEach((ev) => {
      const label = createEl("label", "check-chip");
      const input = document.createElement("input");
      input.type = "checkbox";
      input.name = "events";
      input.value = ev.name;
      input.checked = true;

      const span = createEl("span", "", ev.name);
      label.append(input, span);
      container.appendChild(label);
    });
  }

  // --------------------------------------------------------------------------
  // 2. FLOATING PETALS & SPARKLES
  // --------------------------------------------------------------------------
  function populateParticles(containerSel, count, type = "petal") {
    if (REDUCED_MOTION) return;
    const container = qs(containerSel);
    if (!container) return;

    const variants = ["petal--rose", "petal--ivory", "petal--gold"];

    for (let i = 0; i < count; i += 1) {
      if (type === "petal") {
        const petal = createEl("span", `petal ${variants[i % variants.length]}`);
        petal.style.left = `${(Math.random() * 100).toFixed(2)}%`;
        petal.style.width = `${(10 + Math.random() * 10).toFixed(1)}px`;
        petal.style.height = `${(14 + Math.random() * 12).toFixed(1)}px`;
        petal.style.animationDuration = `${(9 + Math.random() * 9).toFixed(2)}s`;
        petal.style.animationDelay = `${(-Math.random() * 14).toFixed(2)}s`;
        petal.style.setProperty("--drift", `${(-65 + Math.random() * 130).toFixed(0)}px`);
        petal.style.setProperty("--rot", `${(180 + Math.random() * 240).toFixed(0)}deg`);
        container.appendChild(petal);
      } else {
        const sparkle = createEl("span", "sparkle");
        sparkle.style.left = `${(Math.random() * 100).toFixed(2)}%`;
        sparkle.style.top = `${(Math.random() * 100).toFixed(2)}%`;
        sparkle.style.animationDuration = `${(2.4 + Math.random() * 2.8).toFixed(2)}s`;
        sparkle.style.animationDelay = `${(Math.random() * 3).toFixed(2)}s`;
        container.appendChild(sparkle);
      }
    }
  }

  // --------------------------------------------------------------------------
  // 3. CINEMATIC WELCOME ENVELOPE SEQUENCE
  // --------------------------------------------------------------------------
  function initWelcomeScreen(musicController) {
    const overlay = qs("#welcomeOverlay");
    const envelopeTrigger = qs("#envelopeTrigger");
    const openBtn = qs("#openInvitationBtn");
    const musicToggle = qs("#welcomeMusicToggle");

    if (!overlay) {
      document.body.classList.remove("is-locked");
      return;
    }

    let isOpening = false;

    function finishEntry() {
      overlay.classList.add("is-hidden");
      overlay.setAttribute("aria-hidden", "true");
      document.body.classList.remove("is-locked");
      if (window.ScrollTrigger) {
        window.ScrollTrigger.refresh();
      }
      playHeroEntrance();
    }

    function openInvitation() {
      if (isOpening) return;
      isOpening = true;

      if (musicToggle && musicToggle.checked && musicController) {
        musicController.play();
      }

      if (REDUCED_MOTION || !window.gsap) {
        finishEntry();
        return;
      }

      const tl = window.gsap.timeline({
        onComplete: finishEntry,
      });

      tl.to("#waxSeal", {
        scale: 1.18,
        opacity: 0,
        duration: 0.42,
        ease: "power2.out",
      })
        .to(
          "#envelopeFlap",
          {
            rotateX: -180,
            zIndex: 1,
            duration: 0.72,
            ease: "power3.inOut",
          },
          "-=0.15"
        )
        .to(
          "#envelopeLetter",
          {
            y: -58,
            scale: 1.04,
            duration: 0.7,
            ease: "power3.out",
          },
          "-=0.35"
        )
        .to(
          ".welcome-stage",
          {
            scale: 1.03,
            opacity: 0,
            y: -20,
            duration: 0.55,
            ease: "power2.in",
          },
          "+=0.15"
        )
        .to(
          overlay,
          {
            opacity: 0,
            duration: 0.55,
            ease: "power2.out",
          },
          "-=0.3"
        );
    }

    if (openBtn) openBtn.addEventListener("click", openInvitation);
    if (envelopeTrigger) {
      envelopeTrigger.addEventListener("click", openInvitation);
      envelopeTrigger.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          openInvitation();
        }
      });
    }
  }

  function playHeroEntrance() {
    if (REDUCED_MOTION || !window.gsap) return;

    window.gsap.fromTo(
      ".hero-stagger",
      { y: 26, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.95,
        stagger: 0.11,
        ease: "power3.out",
        clearProps: "transform",
      }
    );

    window.gsap.fromTo(
      "#heroImg",
      { scale: 1.16 },
      {
        scale: 1.06,
        duration: 3.4,
        ease: "power2.out",
      }
    );
  }

  // --------------------------------------------------------------------------
  // 4. NAVIGATION & MOBILE DRAWER
  // --------------------------------------------------------------------------
  function initNavigation() {
    const nav = qs("#siteNav");
    const toggleBtn = qs("#mobileMenuBtn");
    const drawer = qs("#mobileDrawer");
    const closeBtn = qs("#mobileDrawerClose");
    const drawerLinks = qsa(".mobile-drawer__link, .mobile-drawer__cta");

    function onScroll() {
      if (!nav) return;
      nav.classList.toggle("is-scrolled", window.scrollY > 48);
    }

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    function setDrawer(open) {
      if (!drawer || !toggleBtn) return;
      drawer.classList.toggle("is-open", open);
      drawer.setAttribute("aria-hidden", String(!open));
      toggleBtn.setAttribute("aria-expanded", String(open));
      if (open && closeBtn) closeBtn.focus();
    }

    if (toggleBtn) toggleBtn.addEventListener("click", () => setDrawer(true));
    if (closeBtn) closeBtn.addEventListener("click", () => setDrawer(false));
    drawerLinks.forEach((link) => {
      link.addEventListener("click", () => setDrawer(false));
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && drawer && drawer.classList.contains("is-open")) {
        setDrawer(false);
        if (toggleBtn) toggleBtn.focus();
      }
    });
  }

  // --------------------------------------------------------------------------
  // 5. GSAP + SCROLLTRIGGER SEQUENTIAL ANIMATIONS & 3D HOVER
  // --------------------------------------------------------------------------
  function initAnimations() {
    if (REDUCED_MOTION || !window.gsap || !window.ScrollTrigger) return;

    const gsap = window.gsap;
    const ScrollTrigger = window.ScrollTrigger;
    gsap.registerPlugin(ScrollTrigger);

    // Subtle Hero Parallax
    if (qs("#heroImg")) {
      gsap.to("#heroImg", {
        yPercent: 14,
        ease: "none",
        scrollTrigger: {
          trigger: "#hero",
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });
    }

    // 1) Sequential Section Headings (eyebrow -> heading -> copy -> accent)
    qsa(".section-head, .blessing-note").forEach((head) => {
      const eyebrow = qs(".eyebrow", head);
      const title = qs(".section-title", head);
      const copy = qs(".section-copy", head);
      const sign = qs(".blessing-note__sign", head);

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: head,
          start: "top 86%",
          once: true,
        },
      });

      if (eyebrow) {
        tl.from(eyebrow, {
          y: 20,
          opacity: 0,
          duration: 0.72,
          ease: "power2.out",
          clearProps: "transform",
        });
      }
      if (title) {
        tl.from(
          title,
          {
            y: 26,
            opacity: 0,
            duration: 0.85,
            ease: "power3.out",
            clearProps: "transform",
          },
          eyebrow ? "-=0.52" : 0
        );
      }
      if (copy) {
        tl.from(
          copy,
          {
            y: 22,
            opacity: 0,
            duration: 0.82,
            ease: "power2.out",
            clearProps: "transform",
          },
          "-=0.58"
        );
      }
      if (sign) {
        tl.from(
          sign,
          {
            y: 20,
            opacity: 0,
            duration: 0.8,
            ease: "power2.out",
            clearProps: "transform",
          },
          "-=0.52"
        );
      }
    });

    // 2) Bride & Groom Sequential Showcase (Bride -> Crest -> Groom)
    const coupleGrid = qs(".couple-grid");
    if (coupleGrid) {
      const cards = qsa(".person-card", coupleGrid);
      const brideCard = cards[0];
      const groomCard = cards[1];
      const connector = qs(".couple-connector", coupleGrid);
      const florals = qsa(".couple-float-floral");

      const coupleTl = gsap.timeline({
        scrollTrigger: {
          trigger: coupleGrid,
          start: "top 82%",
          once: true,
        },
      });

      if (florals.length) {
        coupleTl.from(florals, {
          y: 22,
          opacity: 0,
          duration: 0.85,
          stagger: 0.16,
          ease: "power2.out",
          clearProps: "transform",
        });
      }

      if (brideCard) {
        const bridePortrait = qs(".portrait-medallion", brideCard);
        const brideText = qsa(
          ".person-card__role, .person-card__name, .person-card__parents, .person-card__bio",
          brideCard
        );

        if (bridePortrait) {
          coupleTl.from(
            bridePortrait,
            {
              y: 28,
              scale: 0.97,
              opacity: 0,
              duration: 0.9,
              ease: "power3.out",
              clearProps: "transform",
            },
            florals.length ? "-=0.65" : 0
          );
        }
        if (brideText.length) {
          coupleTl.from(
            brideText,
            {
              y: 20,
              opacity: 0,
              duration: 0.75,
              stagger: 0.12,
              ease: "power2.out",
              clearProps: "transform",
            },
            "-=0.55"
          );
        }
      }

      if (connector) {
        coupleTl.from(
          connector,
          {
            y: 20,
            scale: 0.97,
            opacity: 0,
            duration: 0.75,
            ease: "power2.out",
            clearProps: "transform",
          },
          "-=0.6"
        );
      }

      if (groomCard) {
        const groomPortrait = qs(".portrait-medallion", groomCard);
        const groomText = qsa(
          ".person-card__role, .person-card__name, .person-card__parents, .person-card__bio",
          groomCard
        );

        if (groomPortrait) {
          coupleTl.from(
            groomPortrait,
            {
              y: 28,
              scale: 0.97,
              opacity: 0,
              duration: 0.9,
              ease: "power3.out",
              clearProps: "transform",
            },
            "-=0.45"
          );
        }
        if (groomText.length) {
          coupleTl.from(
            groomText,
            {
              y: 20,
              opacity: 0,
              duration: 0.75,
              stagger: 0.12,
              ease: "power2.out",
              clearProps: "transform",
            },
            "-=0.55"
          );
        }
      }
    }

    // 3) Love Story Timeline (Spine scrub + sequential item reveal)
    if (qs("#timelineSpineFill") && qs("#storyTimeline")) {
      gsap.to("#timelineSpineFill", {
        scaleY: 1,
        ease: "none",
        scrollTrigger: {
          trigger: "#storyTimeline",
          start: "top 72%",
          end: "bottom 78%",
          scrub: 0.5,
        },
      });
    }

    qsa(".timeline-item").forEach((item) => {
      const node = qs(".timeline-item__node", item);
      const media = qs(".timeline-item__media", item);
      const contentItems = qsa(
        ".timeline-item__chapter, .timeline-item__title, .timeline-item__date, .timeline-item__desc",
        item
      );

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: item,
          start: "top 84%",
          once: true,
        },
      });

      if (node) {
        tl.from(node, {
          scale: 0.9,
          opacity: 0,
          duration: 0.7,
          ease: "power2.out",
          clearProps: "transform",
        });
      }
      if (media) {
        tl.from(
          media,
          {
            y: 26,
            scale: 0.97,
            opacity: 0,
            duration: 0.85,
            ease: "power3.out",
            clearProps: "transform",
          },
          "-=0.5"
        );
      }
      if (contentItems.length) {
        tl.from(
          contentItems,
          {
            y: 20,
            opacity: 0,
            duration: 0.75,
            stagger: 0.12,
            ease: "power2.out",
            clearProps: "transform",
          },
          "-=0.58"
        );
      }
    });

    // 4) Flip-Clock Countdown (Staggered left-to-right cards + status)
    const flipClock = qs(".flip-clock");
    if (flipClock) {
      const units = qsa(".flip-unit", flipClock);
      const status = qs("#countdownStatus");

      const clockTl = gsap.timeline({
        scrollTrigger: {
          trigger: flipClock,
          start: "top 85%",
          once: true,
        },
      });

      if (units.length) {
        clockTl.from(units, {
          y: 26,
          scale: 0.97,
          opacity: 0,
          duration: 0.8,
          stagger: 0.15,
          ease: "power3.out",
          clearProps: "transform",
        });
      }
      if (status) {
        clockTl.from(
          status,
          {
            y: 18,
            opacity: 0,
            duration: 0.72,
            ease: "power2.out",
            clearProps: "transform",
          },
          "-=0.4"
        );
      }
    }

    // 5) Wedding Events (Sequential left-to-right batch stagger per row)
    const eventCards = qsa(".event-card");
    if (eventCards.length) {
      gsap.set(eventCards, { opacity: 0, y: 28, scale: 0.97 });
      ScrollTrigger.batch(eventCards, {
        start: "top 86%",
        once: true,
        onEnter: (batch) => {
          gsap.to(batch, {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.85,
            stagger: 0.16,
            ease: "power3.out",
            clearProps: "transform",
          });
        },
      });
    }

    // 6) Photo Gallery (Sequential scale & fade batch stagger)
    const galleryItems = qsa(".gallery-item");
    if (galleryItems.length) {
      gsap.set(galleryItems, { opacity: 0, y: 24, scale: 0.97 });
      ScrollTrigger.batch(galleryItems, {
        start: "top 88%",
        once: true,
        onEnter: (batch) => {
          gsap.to(batch, {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.82,
            stagger: 0.14,
            ease: "power2.out",
            clearProps: "transform",
          });
        },
      });
    }

    // 7) Dress Code (Swatches left-to-right -> headline -> Her/Him cards)
    const dressSwatches = qs("#dressSwatches");
    if (dressSwatches) {
      const swatches = qsa(".swatch-card", dressSwatches);
      const headline = qs("#dressHeadline");
      const dressCards = qsa("#dressSuggestions .dress-card");

      const dressTl = gsap.timeline({
        scrollTrigger: {
          trigger: dressSwatches,
          start: "top 86%",
          once: true,
        },
      });

      if (swatches.length) {
        dressTl.from(swatches, {
          y: 22,
          scale: 0.97,
          opacity: 0,
          duration: 0.75,
          stagger: 0.12,
          ease: "power2.out",
          clearProps: "transform",
        });
      }
      if (headline) {
        dressTl.from(
          headline,
          {
            y: 20,
            opacity: 0,
            duration: 0.75,
            ease: "power2.out",
            clearProps: "transform",
          },
          "-=0.4"
        );
      }
      if (dressCards.length) {
        dressTl.from(
          dressCards,
          {
            y: 26,
            scale: 0.97,
            opacity: 0,
            duration: 0.82,
            stagger: 0.18,
            ease: "power3.out",
            clearProps: "transform",
          },
          "-=0.42"
        );
      }
    }

    // 8) Venue Showcase (Photo -> Details -> inner items)
    const venueShowcase = qs(".venue-showcase");
    if (venueShowcase) {
      const venuePhoto = qs(".venue-photo-card", venueShowcase);
      const venueDetails = qs(".venue-details-card", venueShowcase);
      const detailChildren = venueDetails
        ? Array.from(venueDetails.children)
        : [];

      const venueTl = gsap.timeline({
        scrollTrigger: {
          trigger: venueShowcase,
          start: "top 84%",
          once: true,
        },
      });

      if (venuePhoto) {
        venueTl.from(venuePhoto, {
          y: 28,
          scale: 0.97,
          opacity: 0,
          duration: 0.9,
          ease: "power3.out",
          clearProps: "transform",
        });
      }
      if (venueDetails) {
        venueTl.from(
          venueDetails,
          {
            y: 26,
            opacity: 0,
            duration: 0.85,
            ease: "power3.out",
            clearProps: "transform",
          },
          "-=0.62"
        );
      }
      if (detailChildren.length) {
        venueTl.from(
          detailChildren,
          {
            y: 18,
            opacity: 0,
            duration: 0.72,
            stagger: 0.14,
            ease: "power2.out",
            clearProps: "transform",
          },
          "-=0.55"
        );
      }
    }

    // 9) RSVP Card (Card -> form groups & actions sequentially)
    const rsvpCard = qs(".rsvp-card");
    if (rsvpCard) {
      const formGroups = qsa("#rsvpForm > .rsvp-row, #rsvpForm > .field-group, #rsvpForm > .rsvp-actions", rsvpCard);

      const rsvpTl = gsap.timeline({
        scrollTrigger: {
          trigger: rsvpCard,
          start: "top 85%",
          once: true,
        },
      });

      rsvpTl.from(rsvpCard, {
        y: 28,
        scale: 0.98,
        opacity: 0,
        duration: 0.85,
        ease: "power3.out",
        clearProps: "transform",
      });

      if (formGroups.length) {
        rsvpTl.from(
          formGroups,
          {
            y: 20,
            opacity: 0,
            duration: 0.72,
            stagger: 0.13,
            ease: "power2.out",
            clearProps: "transform",
          },
          "-=0.55"
        );
      }
    }

    // 10) Final Thank You Section (Wreath -> eyebrow -> title -> names -> date -> hashtag)
    const thankYou = qs(".thank-you__inner");
    if (thankYou) {
      const items = qsa(
        ".thank-you__wreath, .eyebrow, .thank-you__title, .thank-you__names, .thank-you__date, .thank-you__hashtag",
        thankYou
      );
      if (items.length) {
        gsap.from(items, {
          y: 24,
          opacity: 0,
          duration: 0.82,
          stagger: 0.14,
          ease: "power3.out",
          clearProps: "transform",
          scrollTrigger: {
            trigger: thankYou,
            start: "top 85%",
            once: true,
          },
        });
      }
    }

    // Subtle 3D Pointer Tilt on Event Cards
    if (HAS_HOVER) {
      qsa('[data-tilt="true"]').forEach((card) => {
        card.addEventListener("mousemove", (e) => {
          const rect = card.getBoundingClientRect();
          const x = (e.clientX - rect.left) / rect.width - 0.5;
          const y = (e.clientY - rect.top) / rect.height - 0.5;
          card.style.transform = `perspective(900px) rotateX(${(-y * 4.5).toFixed(2)}deg) rotateY(${(x * 5.5).toFixed(2)}deg) translateY(-6px)`;
        });
        card.addEventListener("mouseleave", () => {
          card.style.transform = "";
        });
      });
    }
  }

  // --------------------------------------------------------------------------
  // 6. REAL-TIME FLIP-CLOCK COUNTDOWN
  // --------------------------------------------------------------------------
  function initCountdown() {
    const rawISO = (CONFIG.date && CONFIG.date.weddingDateISO) || "";
    const statusEl = qs("#countdownStatus");

    const cards = {
      days: qs("#flipDays"),
      hours: qs("#flipHours"),
      minutes: qs("#flipMinutes"),
      seconds: qs("#flipSeconds"),
    };

    const prevValues = { days: null, hours: null, minutes: null, seconds: null };

    function setCardValue(key, rawValue) {
      const card = cards[key];
      if (!card) return;
      const formatted = String(rawValue).padStart(2, "0");
      if (prevValues[key] === formatted) return;

      const topSpan = qs(".flip-card__half--top span", card);
      const bottomSpan = qs(".flip-card__half--bottom span", card);
      if (topSpan) topSpan.textContent = formatted;
      if (bottomSpan) bottomSpan.textContent = formatted;

      if (prevValues[key] !== null && !REDUCED_MOTION) {
        card.classList.remove("is-flipping");
        // Force reflow so rapid second ticks re-trigger animation cleanly
        void card.offsetWidth;
        card.classList.add("is-flipping");
      }
      prevValues[key] = formatted;
    }

    const parsedDate = rawISO ? new Date(rawISO) : null;
    if (!parsedDate || Number.isNaN(parsedDate.getTime())) {
      setCardValue("days", 0);
      setCardValue("hours", 0);
      setCardValue("minutes", 0);
      setCardValue("seconds", 0);
      if (statusEl) {
        statusEl.textContent =
          "Countdown will begin automatically once weddingDateISO is configured in js/config.js.";
      }
      return;
    }

    if (statusEl && CONFIG.date && CONFIG.date.displayDate) {
      statusEl.textContent = `Counting every moment to ${CONFIG.date.displayDate}`;
    }

    function tick() {
      const now = Date.now();
      const diff = parsedDate.getTime() - now;

      if (diff <= 0) {
        setCardValue("days", 0);
        setCardValue("hours", 0);
        setCardValue("minutes", 0);
        setCardValue("seconds", 0);
        if (statusEl) {
          statusEl.textContent = "Celebrating Our Forever · Today Is The Day";
        }
        return false;
      }

      const totalSeconds = Math.floor(diff / 1000);
      const days = Math.floor(totalSeconds / 86400);
      const hours = Math.floor((totalSeconds % 86400) / 3600);
      const minutes = Math.floor((totalSeconds % 3600) / 60);
      const seconds = totalSeconds % 60;

      setCardValue("days", days);
      setCardValue("hours", hours);
      setCardValue("minutes", minutes);
      setCardValue("seconds", seconds);
      return true;
    }

    if (tick()) {
      const interval = setInterval(() => {
        if (!tick()) clearInterval(interval);
      }, 1000);
    }
  }

  // --------------------------------------------------------------------------
  // 7. GALLERY LIGHTBOX VIEWER
  // --------------------------------------------------------------------------
  function initLightbox() {
    const lightbox = qs("#lightbox");
    const imgEl = qs("#lightboxImg");
    const captionEl = qs("#lightboxCaption");
    const counterEl = qs("#lightboxCounter");
    const closeBtn = qs("#lightboxClose");
    const prevBtn = qs("#lightboxPrev");
    const nextBtn = qs("#lightboxNext");
    const items = Array.isArray(CONFIG.gallery) ? CONFIG.gallery : [];

    if (!lightbox || !items.length) return;

    let currentIndex = 0;
    let lastFocused = null;
    let touchStartX = 0;

    function updateSlide(idx) {
      currentIndex = (idx + items.length) % items.length;
      const item = items[currentIndex];
      if (imgEl) {
        imgEl.src = item.src;
        imgEl.alt = item.alt || item.caption;
      }
      if (captionEl) captionEl.textContent = item.caption || "";
      if (counterEl) counterEl.textContent = `${currentIndex + 1} / ${items.length}`;
    }

    function openLightbox(idx, triggerEl) {
      lastFocused = triggerEl || document.activeElement;
      updateSlide(idx);
      lightbox.classList.add("is-open");
      lightbox.setAttribute("aria-hidden", "false");
      if (closeBtn) closeBtn.focus();
    }

    function closeLightbox() {
      lightbox.classList.remove("is-open");
      lightbox.setAttribute("aria-hidden", "true");
      if (lastFocused && typeof lastFocused.focus === "function") {
        lastFocused.focus();
      }
    }

    qsa(".gallery-item").forEach((card) => {
      const idx = Number(card.dataset.index || 0);
      card.addEventListener("click", () => openLightbox(idx, card));
      card.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          openLightbox(idx, card);
        }
      });
    });

    if (closeBtn) closeBtn.addEventListener("click", closeLightbox);
    if (prevBtn) prevBtn.addEventListener("click", () => updateSlide(currentIndex - 1));
    if (nextBtn) nextBtn.addEventListener("click", () => updateSlide(currentIndex + 1));

    lightbox.addEventListener("click", (e) => {
      if (e.target === lightbox) closeLightbox();
    });

    lightbox.addEventListener(
      "touchstart",
      (e) => {
        touchStartX = e.changedTouches[0].screenX;
      },
      { passive: true }
    );

    lightbox.addEventListener("touchend", (e) => {
      const delta = e.changedTouches[0].screenX - touchStartX;
      if (Math.abs(delta) > 45) {
        updateSlide(delta > 0 ? currentIndex - 1 : currentIndex + 1);
      }
    });

    document.addEventListener("keydown", (e) => {
      if (!lightbox.classList.contains("is-open")) return;
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft") updateSlide(currentIndex - 1);
      if (e.key === "ArrowRight") updateSlide(currentIndex + 1);
    });
  }

  // --------------------------------------------------------------------------
  // 8. INTERACTIVE RSVP & WHATSAPP INTEGRATION
  // --------------------------------------------------------------------------
  function initRSVP() {
    const form = qs("#rsvpForm");
    const confirmation = qs("#rsvpConfirmation");
    const confirmTitle = qs("#rsvpConfirmTitle");
    const confirmMsg = qs("#rsvpConfirmMsg");
    const errorEl = qs("#rsvpError");
    const minusBtn = qs("#guestsMinus");
    const plusBtn = qs("#guestsPlus");
    const countDisplay = qs("#guestsDisplay");
    const countInput = qs("#guestCount");
    const whatsappBtn = qs("#whatsappRsvpBtn");
    const confirmWhatsappBtn = qs("#rsvpConfirmWhatsapp");
    const editBtn = qs("#rsvpConfirmEdit");
    const eventsGroup = qs("#rsvpEventsGroup");

    if (!form) return;

    const STORAGE_KEY = "wedding_rsvp_v1";

    function updateGuests(val) {
      const clamped = Math.max(1, Math.min(10, val));
      if (countDisplay) countDisplay.textContent = String(clamped);
      if (countInput) countInput.value = String(clamped);
    }

    if (minusBtn) {
      minusBtn.addEventListener("click", () => updateGuests(Number(countInput.value) - 1));
    }
    if (plusBtn) {
      plusBtn.addEventListener("click", () => updateGuests(Number(countInput.value) + 1));
    }

    qsa('input[name="attendance"]', form).forEach((radio) => {
      radio.addEventListener("change", () => {
        if (!eventsGroup) return;
        const declining = radio.value === "Regretfully Declines" && radio.checked;
        eventsGroup.style.display = declining ? "none" : "";
      });
    });

    function collectFormData() {
      const name = (qs("#guestName").value || "").trim();
      const guests = Number(countInput.value || 1);
      const attendanceRadio = qs('input[name="attendance"]:checked', form);
      const attendance = attendanceRadio ? attendanceRadio.value : "Joyfully Accepts";
      const selectedEvents = qsa('input[name="events"]:checked', form).map((c) => c.value);
      const note = (qs("#guestNote").value || "").trim();
      return { name, guests, attendance, selectedEvents, note };
    }

    function showConfirmation(data) {
      form.style.display = "none";
      confirmation.classList.add("is-visible");
      if (confirmTitle) {
        confirmTitle.textContent =
          data.attendance === "Joyfully Accepts"
            ? `We Can't Wait to Celebrate, ${data.name}!`
            : `Thank You for Letting Us Know, ${data.name}`;
      }
      if (confirmMsg) {
        confirmMsg.textContent =
          data.attendance === "Joyfully Accepts"
            ? `Your RSVP for ${data.guests} ${data.guests === 1 ? "guest" : "guests"} is lovingly noted. Sending warm hugs until the festivities begin.`
            : "You will be deeply missed at the celebrations, and we thank you sincerely for your warm blessings.";
      }
    }

    function triggerWhatsApp() {
      const data = collectFormData();
      if (!data.name) {
        if (errorEl) errorEl.textContent = "Please enter your name before sending your WhatsApp RSVP.";
        qs("#guestName").focus();
        return;
      }
      if (errorEl) errorEl.textContent = "";

      const rawPhone = (CONFIG.rsvp && CONFIG.rsvp.whatsappPhone) || "";
      const digitsOnly = rawPhone.replace(/\D/g, "");

      if (!digitsOnly || rawPhone.includes("X") || digitsOnly.length < 8) {
        showToast("Please replace 91XXXXXXXXXX in js/config.js with your real WhatsApp number.");
        return;
      }

      const coupleNames = `${CONFIG.couple.brideName} & ${CONFIG.couple.groomName}`;
      const lines = [
        `Namaste! Wedding RSVP for ${coupleNames}`,
        `Guest Name: ${data.name}`,
        `Status: ${data.attendance}`,
      ];

      if (data.attendance === "Joyfully Accepts") {
        lines.push(`Number of Guests: ${data.guests}`);
        if (data.selectedEvents.length) {
          lines.push(`Events Attending: ${data.selectedEvents.join(", ")}`);
        }
      }
      if (data.note) {
        lines.push(`Note: ${data.note}`);
      }

      const url = `https://wa.me/${digitsOnly}?text=${encodeURIComponent(lines.join("\n"))}`;
      window.open(url, "_blank", "noopener,noreferrer");
    }

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const data = collectFormData();
      if (!data.name) {
        if (errorEl) errorEl.textContent = "Kindly enter your full name to confirm your RSVP.";
        qs("#guestName").focus();
        return;
      }
      if (errorEl) errorEl.textContent = "";

      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
      } catch (_) {
        // Ignore storage errors in private browsing
      }

      showConfirmation(data);
      showToast("Your wedding RSVP has been recorded with love.");
    });

    if (whatsappBtn) whatsappBtn.addEventListener("click", triggerWhatsApp);
    if (confirmWhatsappBtn) confirmWhatsappBtn.addEventListener("click", triggerWhatsApp);

    if (editBtn) {
      editBtn.addEventListener("click", (e) => {
        e.preventDefault();
        confirmation.classList.remove("is-visible");
        form.style.display = "grid";
      });
    }

    // Restore saved RSVP if present
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed && parsed.name) {
          qs("#guestName").value = parsed.name;
          updateGuests(Number(parsed.guests || 2));
          if (parsed.note) qs("#guestNote").value = parsed.note;
          showConfirmation(parsed);
        }
      }
    } catch (_) {
      // Ignore storage parse error
    }
  }

  // --------------------------------------------------------------------------
  // 9. ROMANTIC BACKGROUND MUSIC (HTML5 AUDIO OR WEB AUDIO AMBIENT FALLBACK)
  // --------------------------------------------------------------------------
  function initMusic() {
    const btn = qs("#musicControl");
    const label = qs("#musicStateLabel");
    const audioEl = qs("#bgMusicAudio");
    const audioUrl = (CONFIG.music && CONFIG.music.audioUrl) || "";

    if (!btn) return null;

    let isPlaying = false;
    let audioCtx = null;
    let synthInterval = null;
    let masterGain = null;

    // Gentle acoustic harp-like arpeggio notes in F major (Fmaj7 -> Cmaj7 -> Dm9 -> Bbmaj7)
    const chords = [
      [174.61, 220.0, 261.63, 329.63, 440.0],
      [130.81, 196.0, 246.94, 329.63, 392.0],
      [146.83, 220.0, 261.63, 329.63, 349.23],
      [116.54, 174.61, 220.0, 293.66, 349.23],
    ];
    let step = 0;

    function triggerNote(freq, time, duration = 2.6) {
      if (!audioCtx || !masterGain) return;
      const osc = audioCtx.createOscillator();
      const noteGain = audioCtx.createGain();
      const filter = audioCtx.createBiquadFilter();

      osc.type = "triangle";
      osc.frequency.setValueAtTime(freq, time);

      filter.type = "lowpass";
      filter.frequency.setValueAtTime(1150, time);

      noteGain.gain.setValueAtTime(0.0001, time);
      noteGain.gain.exponentialRampToValueAtTime(0.14, time + 0.08);
      noteGain.gain.exponentialRampToValueAtTime(0.0001, time + duration);

      osc.connect(filter);
      filter.connect(noteGain);
      noteGain.connect(masterGain);

      osc.start(time);
      osc.stop(time + duration + 0.05);
    }

    function startAmbientSynth() {
      const AudioContextClass = window.AudioContext || window.webkitAudioContext;
      if (!AudioContextClass) return false;

      if (!audioCtx) {
        audioCtx = new AudioContextClass();
        masterGain = audioCtx.createGain();
        masterGain.gain.value = 0.28;
        masterGain.connect(audioCtx.destination);
      }

      if (audioCtx.state === "suspended") {
        audioCtx.resume();
      }

      if (synthInterval) clearInterval(synthInterval);

      const playStep = () => {
        if (!isPlaying || !audioCtx) return;
        const chordIdx = Math.floor(step / 5) % chords.length;
        const noteIdx = step % 5;
        triggerNote(chords[chordIdx][noteIdx], audioCtx.currentTime + 0.03, 2.8);
        step += 1;
      };

      playStep();
      synthInterval = setInterval(playStep, 620);
      return true;
    }

    function stopAmbientSynth() {
      if (synthInterval) {
        clearInterval(synthInterval);
        synthInterval = null;
      }
      if (audioCtx && audioCtx.state === "running") {
        audioCtx.suspend();
      }
    }

    function syncUI() {
      btn.classList.toggle("is-playing", isPlaying);
      btn.setAttribute("aria-pressed", String(isPlaying));
      btn.setAttribute(
        "aria-label",
        isPlaying ? "Pause romantic background music" : "Play romantic background music"
      );
      if (label) {
        label.textContent = isPlaying ? "Music · Playing" : "Music · Paused";
      }
    }

    function play() {
      if (isPlaying) return;
      if (audioUrl && audioEl) {
        if (!audioEl.src) audioEl.src = audioUrl;
        audioEl.volume = 0.55;
        audioEl
          .play()
          .then(() => {
            isPlaying = true;
            syncUI();
          })
          .catch(() => {
            if (startAmbientSynth()) {
              isPlaying = true;
              syncUI();
            }
          });
      } else if (startAmbientSynth()) {
        isPlaying = true;
        syncUI();
      }
    }

    function pause() {
      if (!isPlaying) return;
      if (audioEl && !audioEl.paused) {
        audioEl.pause();
      }
      stopAmbientSynth();
      isPlaying = false;
      syncUI();
    }

    btn.addEventListener("click", () => {
      if (isPlaying) pause();
      else play();
    });

    return { play, pause };
  }

  // --------------------------------------------------------------------------
  // 10. FLOATING BACK TO TOP BUTTON
  // --------------------------------------------------------------------------
  function initBackToTop() {
    const btn = qs("#backToTop");
    if (!btn) return;

    function updateVisibility() {
      const shouldShow =
        !document.body.classList.contains("is-locked") && window.scrollY >= 400;
      btn.classList.toggle("is-visible", shouldShow);
      btn.setAttribute("aria-hidden", String(!shouldShow));
    }

    window.addEventListener("scroll", updateVisibility, { passive: true });
    updateVisibility();

    btn.addEventListener("click", () => {
      window.scrollTo({
        top: 0,
        behavior: REDUCED_MOTION ? "auto" : "smooth",
      });
    });
  }

  // --------------------------------------------------------------------------
  // BOOTSTRAP
  // --------------------------------------------------------------------------
  document.addEventListener("DOMContentLoaded", () => {
    hydrateConfig();
    populateParticles("#welcomePetals", 16, "petal");
    populateParticles("#welcomeSparkles", 18, "sparkle");
    populateParticles("#heroPetals", 14, "petal");
    populateParticles("#thankYouPetals", 16, "petal");
    populateParticles("#thankYouSparkles", 16, "sparkle");

    const musicController = initMusic();
    initWelcomeScreen(musicController);
    initNavigation();
    initBackToTop();
    initCountdown();
    initLightbox();
    initRSVP();
    initAnimations();
  });
})();
