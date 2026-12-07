/**
 * Section 5: Live Real-Time Wedding Countdown
 * Computes Days, Hours, Minutes, and Seconds from config.wedding.ceremonyDateISO.
 * Falls back to a live 60-day preview timer when ceremonyDateISO is unconfigured.
 */
(function () {
  window.initCountdown = function initCountdown(config) {
    const daysEl = document.getElementById("cdDays");
    const hoursEl = document.getElementById("cdHours");
    const minsEl = document.getElementById("cdMinutes");
    const secsEl = document.getElementById("cdSeconds");
    const statusEl = document.getElementById("cdStatus");

    if (!daysEl || !hoursEl || !minsEl || !secsEl) return;

    const rawIso = (config.wedding?.ceremonyDateISO || "").trim();
    const parsedTime = rawIso ? new Date(rawIso).getTime() : NaN;
    const isPreview = Number.isNaN(parsedTime);

    // If no ISO date is configured yet, provide a live 60-day preview countdown
    const targetTime = isPreview
      ? Date.now() + 60 * 24 * 60 * 60 * 1000 + 6 * 60 * 60 * 1000
      : parsedTime;

    const pad = (n) => String(Math.max(0, n)).padStart(2, "0");

    const tick = () => {
      const now = Date.now();
      const diff = targetTime - now;

      if (diff <= 0) {
        daysEl.textContent = "00";
        hoursEl.textContent = "00";
        minsEl.textContent = "00";
        secsEl.textContent = "00";
        if (statusEl) {
          statusEl.textContent = "The royal celebrations have begun — Welcome!";
        }
        return false;
      }

      const days = Math.floor(diff / (1000 * 60 * 60 * 24));
      const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
      const mins = Math.floor((diff / (1000 * 60)) % 60);
      const secs = Math.floor((diff / 1000) % 60);

      daysEl.textContent = pad(days);
      hoursEl.textContent = pad(hours);
      minsEl.textContent = pad(mins);
      secsEl.textContent = pad(secs);

      if (statusEl) {
        statusEl.textContent = isPreview
          ? "Preview Countdown · Set ceremonyDateISO in config"
          : `${config.wedding.displayDate} · ${config.wedding.city}`;
      }
      return true;
    };

    if (tick()) {
      const timer = window.setInterval(() => {
        if (!tick()) clearInterval(timer);
      }, 1000);
    }
  };
})();
