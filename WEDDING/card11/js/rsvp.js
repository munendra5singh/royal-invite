/**
 * Section 10: RSVP System
 * - Full client-side validation & clear field error messages
 * - Direct WhatsApp RSVP message composer (with graceful preview if number is not yet configured)
 * - Optional REST/Webhook backend integration (Formspree / Google Apps Script / custom API)
 * - Honest UX: never pretends data is saved remotely unless rsvp.apiEndpoint returns HTTP 2xx
 */
(function () {
  window.initRSVP = function initRSVP(config, showToast) {
    const form = document.getElementById("rsvpForm");
    if (!form) return;

    const nameInput = document.getElementById("rsvpName");
    const phoneInput = document.getElementById("rsvpPhone");
    const guestsInput = document.getElementById("rsvpGuests");
    const attendanceInput = document.getElementById("rsvpAttendance");
    const messageInput = document.getElementById("rsvpMessage");
    const eventsWrap = document.getElementById("rsvpEventsWrap");
    const submitBtn = document.getElementById("rsvpSubmitBtn");
    const whatsappBtn = document.getElementById("rsvpWhatsappBtn");
    const feedbackEl = document.getElementById("rsvpFeedback");
    const modeNoteEl = document.getElementById("rsvpModeNote");

    // Populate event checkboxes dynamically from config.events
    if (eventsWrap && Array.isArray(config.events)) {
      eventsWrap.innerHTML = config.events
        .map(
          (ev) => `
          <label class="check-chip">
            <input type="checkbox" name="rsvpEvents" value="${escapeHtml(ev.name)}" checked />
            <span>${escapeHtml(ev.name)}</span>
          </label>`
        )
        .join("");
    }

    const hasBackend = Boolean(config.rsvp?.apiEndpoint && config.rsvp.apiEndpoint.trim());
    const targetPhone = (config.rsvp?.whatsappNumber || "").replace(/\D/g, "");
    const hasWhatsAppNumber = targetPhone.length >= 7;

    if (modeNoteEl) {
      if (hasBackend) {
        modeNoteEl.textContent =
          "Connected to the Wedding RSVP Server. You may also send an instant WhatsApp copy.";
      } else if (hasWhatsAppNumber) {
        modeNoteEl.textContent =
          "WhatsApp & Local Confirmation Mode: No remote backend is configured (set rsvp.apiEndpoint in config/wedding.config.js to store submissions remotely). Submitting validates your details and prepares your instant WhatsApp confirmation.";
      } else {
        modeNoteEl.textContent =
          "Demo Mode: Submissions are validated and stored locally on this device (set rsvp.apiEndpoint or rsvp.whatsappNumber in config/weddingData.js for live delivery).";
      }
    }

    const setFieldError = (input, errId, msg) => {
      const errEl = document.getElementById(errId);
      if (input) input.classList.toggle("is-invalid", Boolean(msg));
      if (errEl) errEl.textContent = msg || "";
    };

    const getSelectedEvents = () =>
      Array.from(form.querySelectorAll('input[name="rsvpEvents"]:checked')).map((el) => el.value);

    const validate = () => {
      let valid = true;
      const nameVal = (nameInput.value || "").trim();
      const phoneVal = (phoneInput.value || "").trim();
      const guestsVal = Number(guestsInput.value);
      const attendanceVal = attendanceInput.value;
      const events = getSelectedEvents();

      if (nameVal.length < 2) {
        setFieldError(nameInput, "errRsvpName", "Please enter your full name.");
        valid = false;
      } else {
        setFieldError(nameInput, "errRsvpName", "");
      }

      const digitsOnly = phoneVal.replace(/\D/g, "");
      if (digitsOnly.length < 7 || digitsOnly.length > 15) {
        setFieldError(phoneInput, "errRsvpPhone", "Please enter a valid phone or WhatsApp number.");
        valid = false;
      } else {
        setFieldError(phoneInput, "errRsvpPhone", "");
      }

      if (attendanceVal === "attending" && (!guestsVal || guestsVal < 1 || guestsVal > 20)) {
        setFieldError(guestsInput, "errRsvpGuests", "Please select between 1 and 20 guests.");
        valid = false;
      } else {
        setFieldError(guestsInput, "errRsvpGuests", "");
      }

      if (!attendanceVal) {
        setFieldError(attendanceInput, "errRsvpAttendance", "Please confirm your attendance.");
        valid = false;
      } else {
        setFieldError(attendanceInput, "errRsvpAttendance", "");
      }

      const eventsErr = document.getElementById("errRsvpEvents");
      if (attendanceVal === "attending" && events.length === 0) {
        if (eventsErr) eventsErr.textContent = "Please select at least one ceremony you plan to attend.";
        valid = false;
      } else if (eventsErr) {
        eventsErr.textContent = "";
      }

      return valid;
    };

    const buildPayload = () => ({
      name: nameInput.value.trim(),
      phone: phoneInput.value.trim(),
      guests: attendanceInput.value === "declining" ? 0 : Number(guestsInput.value || 1),
      attendance: attendanceInput.value,
      events: attendanceInput.value === "declining" ? [] : getSelectedEvents(),
      message: (messageInput.value || "").trim(),
      submittedAt: new Date().toISOString()
    });

    const buildMessageText = (payload) => {
      const statusText =
        payload.attendance === "attending"
          ? `Joyfully Attending (${payload.guests} ${payload.guests === 1 ? "Guest" : "Guests"})`
          : "Regretfully Unable to Attend";

      return [
        `*Royal Wedding RSVP — ${config.couple.displayNames}*`,
        `Guest Name: ${payload.name}`,
        `Phone: ${payload.phone}`,
        `Status: ${statusText}`,
        payload.events.length ? `Events: ${payload.events.join(", ")}` : null,
        payload.message ? `Message: ${payload.message}` : null
      ]
        .filter(Boolean)
        .join("\n");
    };

    const buildWhatsAppUrl = (text) =>
      hasWhatsAppNumber
        ? `https://wa.me/${targetPhone}?text=${encodeURIComponent(text)}`
        : `https://wa.me/?text=${encodeURIComponent(text)}`;

    const showFeedback = (type, html) => {
      if (!feedbackEl) return;
      feedbackEl.className = `rsvp-feedback ${type === "success" ? "is-success" : "is-error"}`;
      feedbackEl.innerHTML = html;

      const copyBtn = feedbackEl.querySelector("[data-copy-rsvp]");
      if (copyBtn) {
        copyBtn.addEventListener("click", async () => {
          const raw = copyBtn.getAttribute("data-copy-rsvp") || "";
          try {
            await navigator.clipboard.writeText(raw);
            if (showToast) showToast("RSVP message copied to clipboard!");
          } catch (_) {
            if (showToast) showToast("Please copy the RSVP summary text above.");
          }
        });
      }
    };

    if (attendanceInput) {
      attendanceInput.addEventListener("change", () => {
        const isDeclining = attendanceInput.value === "declining";
        if (guestsInput) guestsInput.disabled = isDeclining;
      });
    }

    if (whatsappBtn) {
      whatsappBtn.addEventListener("click", () => {
        if (!validate()) {
          showFeedback("error", "Please complete the highlighted fields before sending via WhatsApp.");
          return;
        }
        const payload = buildPayload();
        const msgText = buildMessageText(payload);
        const waUrl = buildWhatsAppUrl(msgText);
        if (!hasWhatsAppNumber && showToast) {
          showToast("Opening WhatsApp — configure rsvp.whatsappNumber for direct routing.");
        }
        window.open(waUrl, "_blank", "noopener,noreferrer");
      });
    }

    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      if (!validate()) {
        showFeedback("error", "Please fix the highlighted fields above and try again.");
        return;
      }

      const payload = buildPayload();
      const msgText = buildMessageText(payload);
      const waUrl = buildWhatsAppUrl(msgText);

      if (hasBackend) {
        submitBtn.disabled = true;
        submitBtn.textContent = "Sending RSVP...";
        try {
          const res = await fetch(config.rsvp.apiEndpoint, {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              Accept: "application/json"
            },
            body: JSON.stringify(payload)
          });

          if (!res.ok) {
            throw new Error(`Server responded with ${res.status}`);
          }

          showFeedback(
            "success",
            `<strong>Thank you, ${escapeHtml(payload.name)}!</strong> Your RSVP has been recorded by our hospitality server. <a href="${waUrl}" target="_blank" rel="noopener noreferrer" style="text-decoration:underline;font-weight:600;">Send a copy on WhatsApp →</a>`
          );
          if (showToast) showToast("RSVP recorded with gratitude!");
          form.reset();
          if (guestsInput) guestsInput.disabled = false;
        } catch (err) {
          showFeedback(
            "error",
            `We could not reach the RSVP server right now (${escapeHtml(err.message)}). You can still confirm immediately via <a href="${waUrl}" target="_blank" rel="noopener noreferrer" style="text-decoration:underline;font-weight:600;">WhatsApp RSVP →</a>`
          );
        } finally {
          submitBtn.disabled = false;
          submitBtn.textContent = "Confirm RSVP";
        }
        return;
      }

      // Honest local + WhatsApp mode when no backend endpoint is configured
      try {
        localStorage.setItem("royal_wedding_last_rsvp", JSON.stringify(payload));
      } catch (_) {}

      const hostNotice = hasWhatsAppNumber
        ? "Because no remote backend endpoint is configured yet, tap below to send your confirmation directly to our hospitality desk on WhatsApp:"
        : "Demo Mode: Your RSVP has been validated and saved locally on this device. You can copy or send your formatted RSVP below:";

      showFeedback(
        "success",
        `<strong>Thank you, ${escapeHtml(payload.name)}!</strong><br/>${hostNotice}
        <pre class="rsvp-preview-box">${escapeHtml(msgText)}</pre>
        <div class="share-actions" style="margin-top:12px;">
          <a class="btn btn--burgundy btn--sm" href="${waUrl}" target="_blank" rel="noopener noreferrer">${hasWhatsAppNumber ? "Send RSVP via WhatsApp ↗" : "Open in WhatsApp ↗"}</a>
          <button type="button" class="btn btn--gold btn--sm" data-copy-rsvp="${escapeHtml(msgText)}">Copy RSVP Text</button>
        </div>`
      );
      if (showToast) showToast("RSVP validated and ready to send!");
    });
  };

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }
})();
