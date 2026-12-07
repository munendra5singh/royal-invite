/**
 * ============================================================================
 * MAIN APPLICATION BOOTSTRAP & SWIPEABLE CARD DECK ORCHESTRATOR
 * ============================================================================
 */
(function () {
  "use strict";

  const config = window.WEDDING_DATA || window.WEDDING_CONFIG;
  if (!config) {
    console.error("WEDDING_DATA not found.");
    return;
  }

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function attachImageFallback(root) {
    (root || document).querySelectorAll("img[data-fallback]").forEach((img) => {
      img.addEventListener(
        "error",
        () => {
          const fb = img.getAttribute("data-fallback");
          if (fb && img.getAttribute("src") !== fb) img.src = fb;
        },
        { once: true }
      );
    });
  }

  let toastTimer = null;
  function showToast(message) {
    const toast = document.getElementById("toast");
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("is-shown");
    if (toastTimer) window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => toast.classList.remove("is-shown"), 3400);
  }

  function hydrateMetaAndHero() {
    if (config.meta?.title) document.title = config.meta.title;
    const setText = (id, val) => {
      const el = document.getElementById(id);
      if (el && val !== undefined) el.textContent = val;
    };

    setText("introSanskrit", "The Royal Wedding Invitation");
    setText("introNames", config.couple.displayNames);
    setText("introDate", config.wedding.displayDate);

    const navBrand = document.getElementById("navBrand");
    if (navBrand) {
      navBrand.textContent =
        config.couple.monogram && config.couple.monogram !== "✦"
          ? `${config.couple.monogram} · Wedding`
          : config.couple.displayNames;
    }

    setText("heroSanskrit", config.wedding.sanskritBlessing);
    setText("heroBrideName", config.couple.bride.firstName);
    setText("heroGroomName", config.couple.groom.firstName);
    setText("heroDate", config.wedding.displayDate);
    setText("heroVenue", config.wedding.venueHeadline);

    const heroImg = document.getElementById("heroPosterImg");
    if (heroImg && config.media?.heroFallbackImage) heroImg.src = config.media.heroFallbackImage;

    setText("footerMonogram", config.couple.monogram || "✦");
    setText("footerMeta", `${config.couple.displayNames} · ${config.wedding.displayDate}`);
    setText("audioTrackTitle", config.media?.music?.title || "Raag Yaman · Royal Ambient");

    const modeNote = document.getElementById("rsvpModeNote");
    if (modeNote && config.rsvp?.deadline) {
      modeNote.dataset.deadline = config.rsvp.deadline;
    }
  }

  /* --------------------------------------------------------------------------
     SECTION 2: BRIDE & GROOM REVEAL CARDS (SWIPEABLE DECK)
     -------------------------------------------------------------------------- */
  function renderCoupleDeck() {
    const track = document.getElementById("coupleTrack");
    const section = document.getElementById("couple");
    if (!track || !section) return;

    const people = [
      { data: config.couple.bride, cls: "couple-reveal-card--bride" },
      { data: config.couple.groom, cls: "couple-reveal-card--groom" }
    ];

    track.innerHTML = people
      .map(
        ({ data, cls }) => `
        <article class="swipe-card couple-reveal-card ${cls}">
          <div class="couple-reveal-card__media">
            <div class="couple-reveal-card__arch">
              <img
                class="swipe-card__img"
                src="${escapeHtml(data.portrait)}"
                data-fallback="${escapeHtml(data.fallbackPortrait || "assets/images/couple-hero.jpg")}"
                alt="${escapeHtml(data.fullName)}"
              />
            </div>
            <span class="couple-reveal-card__badge">${escapeHtml(data.title)}</span>
          </div>
          <div class="couple-reveal-card__body">
            <h3 class="couple-reveal-card__name">${escapeHtml(data.fullName)}</h3>
            <p class="couple-reveal-card__meta">${escapeHtml(data.hometown)} · ${escapeHtml(data.educationOrCraft)}</p>
            <p class="couple-reveal-card__bio">${escapeHtml(data.bio)}</p>
            <div class="couple-reveal-card__lineage">${escapeHtml(data.lineage)}</div>
          </div>
        </article>`
      )
      .join("");

    attachImageFallback(track);
    window.createSwipeDeck(section);
  }

  /* --------------------------------------------------------------------------
     SECTION 3: WEDDING FESTIVITIES SWIPE CARDS
     -------------------------------------------------------------------------- */
  function renderEventsDeck() {
    const track = document.getElementById("eventsTrack");
    const section = document.getElementById("events");
    if (!track || !section) return;

    const defaultMap = (config.venue?.googleMapsDirectionsUrl || "").trim();

    track.innerHTML = (config.events || [])
      .map((ev) => {
        const swatches = (ev.palette || [])
          .map((hex) => `<i style="background:${escapeHtml(hex)}"></i>`)
          .join("");
        const eventMap = (ev.mapUrl || defaultMap).trim();

        return `
        <article class="swipe-card event-swipe-card event-swipe-card--${escapeHtml(ev.id)}">
          <div class="event-swipe-card__media">
            <img
              class="swipe-card__img"
              src="${escapeHtml(ev.image)}"
              data-fallback="${escapeHtml(ev.fallbackImage || "assets/images/couple-hero.jpg")}"
              alt="${escapeHtml(ev.name)}"
            />
            <span class="event-swipe-card__pill">${escapeHtml(ev.tag)}</span>
          </div>
          <div class="event-swipe-card__body">
            <h3 class="event-swipe-card__title">${escapeHtml(ev.name)}</h3>
            <div class="event-swipe-card__info">
              <span><strong>Date:</strong> ${escapeHtml(ev.date)}</span>
              <span><strong>Time:</strong> ${escapeHtml(ev.time)}</span>
              <span><strong>Venue:</strong> ${escapeHtml(ev.venue)}</span>
            </div>
            <p class="event-swipe-card__desc">${escapeHtml(ev.description)}</p>
            <div class="event-swipe-card__dress">
              <span><strong>Dress:</strong> ${escapeHtml(ev.dressCode)}</span>
              ${swatches ? `<div class="event-swatches" aria-hidden="true">${swatches}</div>` : ""}
            </div>
            <div class="share-actions" style="margin-top:0;">
              ${
                eventMap
                  ? `<a class="btn btn--gold btn--sm" href="${escapeHtml(eventMap)}" target="_blank" rel="noopener noreferrer">Map ↗</a>`
                  : `<a class="btn btn--gold btn--sm" href="#venue">Venue ↓</a>`
              }
              <a class="btn btn--burgundy btn--sm" href="#rsvp">RSVP</a>
            </div>
          </div>
        </article>`;
      })
      .join("");

    attachImageFallback(track);
    window.createSwipeDeck(section);
  }

  /* --------------------------------------------------------------------------
     SECTION 4: LOVE STORY MEMORY CARDS (VARIED COMPOSITIONS)
     -------------------------------------------------------------------------- */
  function renderStoryDeck() {
    const track = document.getElementById("storyTrack");
    const section = document.getElementById("story");
    if (!track || !section) return;

    const stories = config.story || [];
    const styles = ["polaroid", "fullbleed", "postcard", "fullbleed", "polaroid", "postcard"];

    track.innerHTML = stories
      .map((item, idx) => {
        const comp = styles[idx % styles.length];
        return `
        <article
          class="swipe-card story-swipe-card story-swipe-card--${comp}"
          tabindex="0"
          role="button"
          data-story-idx="${idx}"
          aria-label="Open memory ${escapeHtml(item.title)}"
        >
          <div class="story-swipe-card__media">
            <img
              class="swipe-card__img"
              src="${escapeHtml(item.image)}"
              data-fallback="${escapeHtml(item.fallbackImage || "assets/images/couple-hero.jpg")}"
              alt="${escapeHtml(item.title)}"
            />
          </div>
          <div class="story-swipe-card__body">
            <p class="story-swipe-card__meta">${escapeHtml(item.step)} · ${escapeHtml(item.phase)} · ${escapeHtml(item.date)}</p>
            <h3 class="story-swipe-card__title">${escapeHtml(item.title)}</h3>
            <p class="story-swipe-card__desc">${escapeHtml(item.description)}</p>
            <span class="story-swipe-card__more">Tap to reveal memory →</span>
          </div>
        </article>`;
      })
      .join("");

    attachImageFallback(track);
    window.createSwipeDeck(section);

    // Interactive story modal
    const modal = document.getElementById("storyModal");
    const closeBtn = document.getElementById("storyModalClose");
    const modalImg = document.getElementById("storyModalImg");
    const modalMeta = document.getElementById("storyModalMeta");
    const modalTitle = document.getElementById("storyModalTitle");
    const modalLoc = document.getElementById("storyModalLoc");
    const modalDesc = document.getElementById("storyModalDesc");
    let lastTrigger = null;

    const openStory = (idx, trigger) => {
      const item = stories[idx];
      if (!item || !modal) return;
      lastTrigger = trigger || document.activeElement;
      if (modalImg) {
        modalImg.src = item.image;
        modalImg.alt = item.title;
      }
      if (modalMeta) modalMeta.textContent = `${item.step} · ${item.phase} · ${item.date}`;
      if (modalTitle) modalTitle.textContent = item.title;
      if (modalLoc) modalLoc.textContent = item.location;
      if (modalDesc) modalDesc.textContent = item.description;
      modal.classList.add("is-open");
      modal.setAttribute("aria-hidden", "false");
      document.body.style.overflow = "hidden";
      if (closeBtn) closeBtn.focus();
    };

    const closeStory = () => {
      if (!modal) return;
      modal.classList.remove("is-open");
      modal.setAttribute("aria-hidden", "true");
      document.body.style.overflow = "";
      if (lastTrigger && typeof lastTrigger.focus === "function") lastTrigger.focus();
    };

    track.addEventListener("click", (e) => {
      const card = e.target.closest("[data-story-idx]");
      if (card) openStory(Number(card.dataset.storyIdx), card);
    });

    track.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        const card = e.target.closest("[data-story-idx]");
        if (card) {
          e.preventDefault();
          openStory(Number(card.dataset.storyIdx), card);
        }
      }
    });

    if (closeBtn) closeBtn.addEventListener("click", closeStory);
    if (modal) modal.addEventListener("click", (e) => { if (e.target === modal) closeStory(); });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && modal && modal.classList.contains("is-open")) closeStory();
    });
  }

  /* --------------------------------------------------------------------------
     SECTION 6: FAMILY INTRODUCTION REVEAL CARDS
     -------------------------------------------------------------------------- */
  function renderFamiliesDeck() {
    const track = document.getElementById("familiesTrack");
    const section = document.getElementById("families");
    if (!track || !section) return;

    const fam = config.families || {};
    const cards = [
      {
        dark: false,
        tag: fam.brideFamily?.houseTitle || "Bride's Family",
        title: fam.brideFamily?.parents || "[Bride's Parents]",
        line1: fam.brideFamily?.elders || "",
        line2: fam.brideFamily?.siblingsAndKin || ""
      },
      {
        dark: true,
        tag: fam.groomFamily?.houseTitle || "Groom's Family",
        title: fam.groomFamily?.parents || "[Groom's Parents]",
        line1: fam.groomFamily?.elders || "",
        line2: fam.groomFamily?.siblingsAndKin || ""
      },
      {
        dark: false,
        tag: "Traditional Invitation",
        title: "With Joyful Hearts",
        line1: fam.traditionalMessage || "",
        line2: ""
      },
      {
        dark: true,
        tag: "Elders' Blessings",
        title: "Eternal Grace",
        line1: fam.blessingsNote || "",
        line2: "Your presence completes our celebration."
      }
    ];

    track.innerHTML = cards
      .map(
        (c) => `
        <article class="swipe-card family-swipe-card ${c.dark ? "family-swipe-card--dark" : ""}">
          <span class="family-swipe-card__tag">${escapeHtml(c.tag)}</span>
          <h3>${escapeHtml(c.title)}</h3>
          <p>${escapeHtml(c.line1)}</p>
          ${c.line2 ? `<p style="opacity:0.86">${escapeHtml(c.line2)}</p>` : ""}
        </article>`
      )
      .join("");

    window.createSwipeDeck(section);
  }

  /* --------------------------------------------------------------------------
     SECTION 7: WEDDING VENUE LOCATION SWIPE CARDS
     -------------------------------------------------------------------------- */
  function renderVenueDeck() {
    const track = document.getElementById("venueTrack");
    const section = document.getElementById("venue");
    if (!track || !section) return;

    const v = config.venue || {};
    const hasDir = Boolean(v.googleMapsDirectionsUrl && v.googleMapsDirectionsUrl.trim());
    const embedUrl = (v.googleMapsEmbedUrl || "").trim();

    const mainCard = `
      <article class="swipe-card venue-swipe-card">
        <div class="venue-swipe-card__media">
          <img class="swipe-card__img" src="${escapeHtml(v.image)}" data-fallback="${escapeHtml(v.fallbackImage || "assets/images/couple-engagement.jpg")}" alt="${escapeHtml(v.name)}" />
        </div>
        <div class="venue-swipe-card__body">
          <h3>${escapeHtml(v.name)}</h3>
          <p><strong>Address:</strong> ${escapeHtml(v.fullAddress)}</p>
          <p>${escapeHtml(v.arrivalNote)}</p>
          <div style="margin-top:auto;">
            ${
              hasDir
                ? `<a class="btn btn--burgundy btn--sm" href="${escapeHtml(v.googleMapsDirectionsUrl)}" target="_blank" rel="noopener noreferrer">Get Directions ↗</a>`
                : `<button type="button" class="btn btn--burgundy btn--sm" id="venueDirHintBtn">Get Directions ↗</button>`
            }
          </div>
        </div>
      </article>`;

    const mapCard = `
      <article class="swipe-card venue-swipe-card">
        <div class="venue-map-wrap">
          ${
            embedUrl
              ? `<iframe title="Google Maps for ${escapeHtml(v.name)}" src="${escapeHtml(embedUrl)}" loading="lazy" allowfullscreen></iframe>`
              : `<div class="venue-map-placeholder">
                  <div class="venue-map-placeholder__crest" aria-hidden="true">⌖</div>
                  <h3 style="margin:0 0 6px;font-family:var(--font-display);color:var(--burgundy);">Google Maps Integration</h3>
                  <p style="margin:0 0 10px;font-size:0.88rem;">${escapeHtml(v.name)}<br/>${escapeHtml(v.fullAddress)}</p>
                  <small style="color:var(--soft-rose-dark);">Set <code>venue.googleMapsEmbedUrl</code> in <code>config/wedding.config.js</code> for live map navigation.</small>
                </div>`
          }
        </div>
      </article>`;

    const logisticsCard = `
      <article class="swipe-card venue-swipe-card" style="padding:22px 20px;justify-content:center;">
        <span class="family-swipe-card__tag">Arrivals &amp; Transfers</span>
        <h3 style="font-family:var(--font-display);color:var(--burgundy);margin:0 0 12px;font-size:1.5rem;">Travel Logistics</h3>
        ${(v.travelLogistics || [])
          .map((t) => `<p style="margin:0 0 10px;"><strong>${escapeHtml(t.label)}:</strong> ${escapeHtml(t.detail)}</p>`)
          .join("")}
      </article>`;

    const staysCard = `
      <article class="swipe-card venue-swipe-card" style="padding:22px 20px;justify-content:center;">
        <span class="family-swipe-card__tag">Accommodations</span>
        <h3 style="font-family:var(--font-display);color:var(--burgundy);margin:0 0 12px;font-size:1.5rem;">Nearby Stays</h3>
        ${(v.nearbyStays || [])
          .slice(0, 3)
          .map((s) => `<p style="margin:0 0 8px;"><strong>${escapeHtml(s.name)}</strong> (${escapeHtml(s.distance)})<br/><small>${escapeHtml(s.note)}</small></p>`)
          .join("")}
      </article>`;

    track.innerHTML = mainCard + mapCard + logisticsCard + staysCard;
    attachImageFallback(track);
    window.createSwipeDeck(section);

    const dirHint = document.getElementById("venueDirHintBtn");
    if (dirHint) {
      dirHint.addEventListener("click", () => {
        showToast("Set venue.googleMapsDirectionsUrl in config/wedding.config.js to open Google Maps.");
      });
    }
  }

  /* --------------------------------------------------------------------------
     SECTION 8: SPECIAL MOMENTS, WISHES & GUEST KIT SWIPE DECK
     -------------------------------------------------------------------------- */
  function renderMomentsDeck() {
    const track = document.getElementById("momentsTrack");
    const section = document.getElementById("moments");
    if (!track || !section) return;

    const STORAGE_KEY = "royal_wedding_guest_wishes_v1";
    const gx = config.guestExperience || {};

    const loadWishes = () => {
      const defaults = gx.initialWishes || [];
      try {
        const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
        return Array.isArray(saved) && saved.length ? [...saved, ...defaults] : defaults;
      } catch (_) {
        return defaults;
      }
    };

    const buildCards = () => {
      const wishes = loadWishes();
      const wishCards = wishes
        .slice(0, 4)
        .map(
          (w, idx) => `
          <article class="swipe-card moment-swipe-card ${idx % 2 === 1 ? "moment-swipe-card--blush" : ""}">
            <div>
              <span class="family-swipe-card__tag">Wedding Blessing</span>
              <p class="moment-swipe-card__quote">“${escapeHtml(w.message)}”</p>
            </div>
            <div class="moment-swipe-card__author">— ${escapeHtml(w.name)}${w.relation ? ` · ${escapeHtml(w.relation)}` : ""}</div>
          </article>`
        )
        .join("");

      const composeCard = `
        <article class="swipe-card moment-swipe-card">
          <span class="family-swipe-card__tag">Write a Blessing</span>
          <form id="wishForm" novalidate style="display:grid;gap:8px;">
            <input type="text" id="wishName" placeholder="Your Name *" required style="padding:9px 11px;border-radius:10px;border:1px solid var(--border-rose);background:var(--blush-light);" />
            <input type="text" id="wishRelation" placeholder="Relation / City" style="padding:9px 11px;border-radius:10px;border:1px solid var(--border-rose);background:var(--blush-light);" />
            <textarea id="wishMessage" rows="2" placeholder="Your heartfelt blessing *" required style="padding:9px 11px;border-radius:10px;border:1px solid var(--border-rose);background:var(--blush-light);"></textarea>
            <button type="submit" class="btn btn--burgundy btn--sm">Add Blessing ✦</button>
          </form>
        </article>`;

      const shareCard = `
        <article class="swipe-card moment-swipe-card moment-swipe-card--blush">
          <div>
            <span class="family-swipe-card__tag">Guest Toolkit</span>
            <h3 style="font-family:var(--font-display);font-size:1.5rem;color:var(--burgundy);margin:4px 0 8px;">Share &amp; Save Invite</h3>
            <p style="font-size:0.86rem;margin:0 0 10px;">Send this invitation via WhatsApp, copy the link, save PDF, or add to calendar.</p>
          </div>
          <div class="share-actions">
            <button type="button" class="btn btn--burgundy btn--sm" id="shareWhatsappBtn">WhatsApp ↗</button>
            <button type="button" class="btn btn--gold btn--sm" id="copyLinkBtn">Copy Link</button>
            <button type="button" class="btn btn--outline btn--sm" id="downloadInviteBtn">Print / PDF</button>
            <button type="button" class="btn btn--outline btn--sm" id="downloadCalendarBtn">Calendar (.ics)</button>
          </div>
        </article>`;

      track.innerHTML = composeCard + wishCards + shareCard;
      const deck = window.createSwipeDeck(section);

      // Wire wish form & share buttons
      const wishForm = document.getElementById("wishForm");
      if (wishForm) {
        wishForm.addEventListener("submit", (e) => {
          e.preventDefault();
          const name = (document.getElementById("wishName")?.value || "").trim();
          const relation = (document.getElementById("wishRelation")?.value || "").trim();
          const message = (document.getElementById("wishMessage")?.value || "").trim();
          if (name.length < 2 || message.length < 3) {
            showToast("Please enter your name and a blessing.");
            return;
          }
          try {
            const existing = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
            const next = Array.isArray(existing) ? existing : [];
            next.unshift({ name, relation, message, createdAt: new Date().toISOString() });
            localStorage.setItem(STORAGE_KEY, JSON.stringify(next.slice(0, 20)));
          } catch (_) {}
          buildCards();
          showToast("Your wedding blessing has been added!");
          if (deck) deck.goTo(1);
        });
      }

      const shareWa = document.getElementById("shareWhatsappBtn");
      if (shareWa) {
        shareWa.addEventListener("click", () => {
          const shareUrl = config.meta?.siteUrl || window.location.href;
          const msg = `You are invited to the Royal Wedding of ${config.couple.displayNames} (${config.wedding.displayDate}). ${shareUrl}`;
          window.open(`https://wa.me/?text=${encodeURIComponent(msg)}`, "_blank", "noopener,noreferrer");
        });
      }

      const copyBtn = document.getElementById("copyLinkBtn");
      if (copyBtn) {
        copyBtn.addEventListener("click", async () => {
          const shareUrl = config.meta?.siteUrl || window.location.href;
          try {
            await navigator.clipboard.writeText(shareUrl);
            showToast("Invitation link copied!");
          } catch (_) {
            showToast("Copy from browser address bar.");
          }
        });
      }

      const pdfBtn = document.getElementById("downloadInviteBtn");
      if (pdfBtn) pdfBtn.addEventListener("click", () => window.print());

      const calBtn = document.getElementById("downloadCalendarBtn");
      if (calBtn) {
        calBtn.addEventListener("click", () => {
          const iso = (config.wedding?.ceremonyDateISO || "").trim();
          const start =
            iso && !Number.isNaN(new Date(iso).getTime())
              ? new Date(iso)
              : new Date(Date.now() + 60 * 24 * 60 * 60 * 1000);
          const end = new Date(start.getTime() + 4 * 60 * 60 * 1000);
          const fmt = (d) => d.toISOString().replace(/[-:]/g, "").split(".")[0] + "Z";
          const ics = [
            "BEGIN:VCALENDAR",
            "VERSION:2.0",
            "BEGIN:VEVENT",
            `DTSTART:${fmt(start)}`,
            `DTEND:${fmt(end)}`,
            `SUMMARY:Royal Wedding — ${config.couple.displayNames}`,
            `LOCATION:${config.venue?.name || ""}, ${config.venue?.fullAddress || ""}`,
            "END:VEVENT",
            "END:VCALENDAR"
          ].join("\r\n");
          const blob = new Blob([ics], { type: "text/calendar;charset=utf-8" });
          const url = URL.createObjectURL(blob);
          const a = document.createElement("a");
          a.href = url;
          a.download = "royal-wedding-save-the-date.ics";
          document.body.appendChild(a);
          a.click();
          document.body.removeChild(a);
          URL.revokeObjectURL(url);
          showToast("Calendar invite downloaded!");
        });
      }
    };

    const printEl = document.getElementById("printInvite");
    if (printEl) {
      printEl.innerHTML = `
        <p>${escapeHtml(config.wedding.sanskritBlessing)}</p>
        <h1 style="font-size:38px;margin:14px 0 8px;">${escapeHtml(config.couple.displayNames)}</h1>
        <p>${escapeHtml(config.wedding.displayDate)} · ${escapeHtml(config.venue?.name)}</p>
        <p>${escapeHtml(config.wedding.invitationVerse)}</p>
      `;
    }

    buildCards();
  }

  /* --------------------------------------------------------------------------
     CHROME, SCROLL NAV, AUDIO & AMBIENT PARTICLES
     -------------------------------------------------------------------------- */
  function initChromeAndAudio(audioEngine) {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const progressEl = document.getElementById("scrollProgress");
    const navEl = document.getElementById("royalNav");
    const navLinks = Array.from(document.querySelectorAll(".royal-nav__links a"));

    const onScroll = () => {
      const top = window.scrollY || document.documentElement.scrollTop;
      const docH = document.documentElement.scrollHeight - window.innerHeight;
      if (progressEl && docH > 0) progressEl.style.width = `${Math.min(100, (top / docH) * 100)}%`;

      const introOverlay = document.getElementById("introOverlay");
      const introGone = !introOverlay || introOverlay.classList.contains("is-dismissed");
      if (navEl) navEl.classList.toggle("is-visible", introGone || top > 60);

      let currentId = "";
      navLinks.forEach((link) => {
        const target = document.querySelector(link.getAttribute("href"));
        if (target && target.getBoundingClientRect().top <= 140) currentId = link.getAttribute("href");
      });
      navLinks.forEach((link) => link.classList.toggle("is-active", link.getAttribute("href") === currentId));
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    const menuToggle = document.getElementById("navMenuToggle");
    const navList = document.getElementById("navLinks");
    if (menuToggle && navList) {
      menuToggle.addEventListener("click", () => {
        const open = navList.classList.toggle("is-open");
        menuToggle.setAttribute("aria-expanded", String(open));
      });
      navList.addEventListener("click", (e) => {
        if (e.target.tagName === "A") {
          navList.classList.remove("is-open");
          menuToggle.setAttribute("aria-expanded", "false");
        }
      });
    }

    const audioDock = document.getElementById("audioDock");
    const audioDockBtn = document.getElementById("audioDockBtn");
    const navAudioBtn = document.getElementById("navAudioToggle");

    const syncAudioUI = (playing) => {
      if (audioDock) audioDock.classList.toggle("is-playing", playing);
      if (audioDockBtn) {
        audioDockBtn.textContent = playing ? "❚❚" : "▶";
        audioDockBtn.setAttribute("aria-pressed", String(playing));
      }
      if (navAudioBtn) {
        navAudioBtn.textContent = playing ? "♪ Pause" : "♪ Music";
        navAudioBtn.setAttribute("aria-pressed", String(playing));
      }
    };

    audioEngine.onStateChange = syncAudioUI;
    syncAudioUI(false);

    if (audioDockBtn) audioDockBtn.addEventListener("click", () => audioEngine.toggle());
    if (navAudioBtn) navAudioBtn.addEventListener("click", () => audioEngine.toggle());

    const canvas = document.getElementById("ambientCanvas");
    if (canvas && !reducedMotion) {
      const ctx = canvas.getContext("2d");
      if (ctx) {
        let w = (canvas.width = window.innerWidth);
        let h = (canvas.height = window.innerHeight);
        const pts = Array.from({ length: w < 700 ? 12 : 22 }, () => ({
          x: Math.random() * w,
          y: Math.random() * h,
          r: 0.8 + Math.random() * 1.4,
          vy: -0.15 - Math.random() * 0.25,
          a: 0.16 + Math.random() * 0.3
        }));
        window.addEventListener("resize", () => { w = canvas.width = window.innerWidth; h = canvas.height = window.innerHeight; }, { passive: true });
        const draw = () => {
          ctx.clearRect(0, 0, w, h);
          for (const p of pts) {
            p.y += p.vy;
            if (p.y < -10) { p.y = h + 10; p.x = Math.random() * w; }
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(223, 192, 139, ${p.a})`;
            ctx.fill();
          }
          window.requestAnimationFrame(draw);
        };
        window.requestAnimationFrame(draw);
      }
    }
  }

  function boot() {
    hydrateMetaAndHero();
    renderCoupleDeck();
    renderEventsDeck();
    renderStoryDeck();
    renderFamiliesDeck();
    renderVenueDeck();
    renderMomentsDeck();

    const audioEngine = new window.RoyalAudioEngine(config.media?.music || {});

    if (typeof window.initCountdown === "function") window.initCountdown(config);
    if (typeof window.initGallery === "function") window.initGallery(config);
    if (typeof window.initRSVP === "function") window.initRSVP(config, showToast);

    initChromeAndAudio(audioEngine);

    if (typeof window.initCinematicIntro === "function") {
      window.initCinematicIntro({
        config,
        audioEngine,
        onIntroFinished: () => {
          const navEl = document.getElementById("royalNav");
          if (navEl) navEl.classList.add("is-visible");
        }
      });
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();
