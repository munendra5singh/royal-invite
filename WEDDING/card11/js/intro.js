/**
 * Section 1: Cinematic Introduction & 6-Phase Video-to-Invitation Choreography
 * - Plays intro video on Enter Celebration
 * - Detects actual video `ended` event and runs a 7-second 6-phase transition:
 *   1) Freeze final frame, slow zoom, dim brightness, radial vignette
 *   2) Champagne gold particles & golden light bloom
 *   3) Blur video, warm ivory/blush/burgundy wash & diagonal light sweep
 *   4) 3D Royal Invitation Card arrival from depth
 *   5) Seamless fullscreen ivory/blush expansion
 *   6) Staggered sequential text reveal (Sanskrit -> Bride -> Groom -> Date -> Message -> CTA)
 * - Uses GSAP timeline when available, with synchronized Web Animations API fallback
 */
(function () {
  window.initCinematicIntro = function initCinematicIntro({ config, audioEngine, onIntroFinished }) {
    const overlay = document.getElementById("introOverlay");
    const curtain = document.getElementById("introCurtain");
    const enterBtn = document.getElementById("enterCelebrationBtn");
    const skipBtn = document.getElementById("skipIntroBtn");
    const video = document.getElementById("introVideo");
    const backdrop = document.getElementById("introBackdrop");
    const loader = document.getElementById("introLoader");
    const controls = document.getElementById("introControls");
    const progressBar = document.getElementById("introProgressBar");
    const muteBtn = document.getElementById("introMuteBtn");
    const skipPlayingBtn = document.getElementById("introSkipPlayingBtn");
    const errorBox = document.getElementById("introError");
    const errorContinueBtn = document.getElementById("introErrorContinueBtn");
    const replayButtons = document.querySelectorAll("[data-replay-intro]");

    // Cinematic Transition Elements
    const cineVignette = document.getElementById("introCineVignette");
    const goldenBloom = document.getElementById("introGoldenBloom");
    const colorWash = document.getElementById("introColorWash");
    const lightSweep = document.getElementById("introLightSweep");
    const particleCanvas = document.getElementById("introCineParticles");
    const stage3d = document.getElementById("intro3dStage");
    const expandBg3d = document.getElementById("intro3dExpandBg");
    const card3d = document.getElementById("intro3dCard");
    const cineEnterBtn = document.getElementById("cineEnterBtn");
    const revealItems = Array.from(document.querySelectorAll(".cine-reveal-item"));

    if (!overlay || !video) {
      if (typeof onIntroFinished === "function") onIntroFinished();
      return;
    }

    // Hydrate Phase 6 Invitation Card from centralized config
    const setTxt = (id, val) => {
      const el = document.getElementById(id);
      if (el && val !== undefined) el.textContent = val;
    };
    setTxt("cineSanskrit", config.wedding?.sanskritBlessing || "ॐ श्री गणेशाय नमः · शुभ विवाह");
    setTxt("cineBride", config.couple?.bride?.fullName || "Aanya Sharma");
    const groomEl = document.getElementById("cineGroom");
    if (groomEl) {
      groomEl.innerHTML = `<em>&amp;</em> ${escapeHtml(config.couple?.groom?.fullName || "Aarav Mehta")}`;
    }
    setTxt(
      "cineDate",
      `${config.wedding?.displayDate || ""} · ${config.venue?.name || ""}, ${config.venue?.city || ""}`
    );
    setTxt("cineMessage", config.wedding?.invitationVerse || "");

    const posterPath = config.media?.introPoster || config.media?.heroFallbackImage;
    if (posterPath) {
      video.poster = posterPath;
      if (backdrop) backdrop.style.backgroundImage = `url("${posterPath}")`;
    }

    let hasFinished = false;
    let hasEndedTransitionPlayed = false;
    let videoFailed = false;
    let activeTimeline = null;
    let particleRaf = null;

    const showLoader = (visible) => {
      if (loader) loader.classList.toggle("is-active", visible);
    };

    const stopParticles = () => {
      if (particleRaf) {
        window.cancelAnimationFrame(particleRaf);
        particleRaf = null;
      }
      if (particleCanvas) {
        const ctx = particleCanvas.getContext("2d");
        if (ctx) ctx.clearRect(0, 0, particleCanvas.width, particleCanvas.height);
      }
    };

    const startGoldenParticles = () => {
      if (!particleCanvas) return;
      const ctx = particleCanvas.getContext("2d");
      if (!ctx) return;
      stopParticles();

      const w = (particleCanvas.width = window.innerWidth);
      const h = (particleCanvas.height = window.innerHeight);
      const count = w < 700 ? 28 : 52;
      const sparks = Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: h * (0.25 + Math.random() * 0.75),
        r: 1 + Math.random() * 2.6,
        vx: (Math.random() - 0.5) * 0.45,
        vy: -0.3 - Math.random() * 0.65,
        alpha: 0.25 + Math.random() * 0.65,
        phase: Math.random() * Math.PI * 2
      }));

      const renderFrame = () => {
        ctx.clearRect(0, 0, w, h);
        for (const p of sparks) {
          p.x += p.vx;
          p.y += p.vy;
          p.phase += 0.035;
          if (p.y < -12) {
            p.y = h + 12;
            p.x = Math.random() * w;
          }
          const glowAlpha = p.alpha * (0.65 + 0.35 * Math.sin(p.phase));
          const grad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r * 3.2);
          grad.addColorStop(0, `rgba(255, 246, 224, ${glowAlpha})`);
          grad.addColorStop(0.5, `rgba(223, 192, 139, ${glowAlpha * 0.65})`);
          grad.addColorStop(1, "rgba(223, 192, 139, 0)");
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r * 3.2, 0, Math.PI * 2);
          ctx.fillStyle = grad;
          ctx.fill();
        }
        particleRaf = window.requestAnimationFrame(renderFrame);
      };
      particleRaf = window.requestAnimationFrame(renderFrame);
    };

    const resetCinematicStage = () => {
      hasEndedTransitionPlayed = false;
      stopParticles();
      if (activeTimeline && typeof activeTimeline.kill === "function") {
        activeTimeline.kill();
        activeTimeline = null;
      }
      if (window.gsap) {
        window.gsap.set([video, cineVignette, goldenBloom, colorWash, lightSweep, particleCanvas, expandBg3d, card3d, ...revealItems], {
          clearProps: "all"
        });
      }
      [video, cineVignette, goldenBloom, colorWash, lightSweep, particleCanvas, expandBg3d, card3d, ...revealItems].forEach((el) => {
        if (el && typeof el.getAnimations === "function") {
          el.getAnimations().forEach((a) => a.cancel());
        }
        if (el) el.style.cssText = "";
      });
      if (stage3d) {
        stage3d.classList.remove("is-active");
        stage3d.setAttribute("aria-hidden", "true");
      }
    };

    const dismissIntro = (startMusic) => {
      if (hasFinished) return;
      hasFinished = true;
      showLoader(false);
      video.pause();
      stopParticles();
      if (controls) controls.classList.remove("is-visible");
      overlay.classList.add("is-dismissed");
      overlay.setAttribute("aria-hidden", "true");
      document.body.style.overflow = "";

      if (startMusic && config.media?.music?.autoPlayAfterIntro) {
        audioEngine.play();
      }
      if (typeof onIntroFinished === "function") {
        onIntroFinished();
      }
    };

    const runCinematicEndSequence = () => {
      if (hasEndedTransitionPlayed || hasFinished) return;
      hasEndedTransitionPlayed = true;

      if (controls) controls.classList.remove("is-visible");
      showLoader(false);

      const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (reducedMotion) {
        if (stage3d) {
          stage3d.classList.add("is-active");
          stage3d.setAttribute("aria-hidden", "false");
        }
        if (expandBg3d) {
          expandBg3d.style.opacity = "1";
          expandBg3d.style.transform = "scale(1)";
        }
        if (card3d) {
          card3d.style.opacity = "1";
          card3d.style.transform = "none";
        }
        revealItems.forEach((el) => {
          el.style.opacity = "1";
          el.style.transform = "none";
        });
        return;
      }

      if (config.media?.music?.autoPlayAfterIntro) {
        audioEngine.play();
      }
      startGoldenParticles();

      if (stage3d) {
        stage3d.classList.add("is-active");
        stage3d.setAttribute("aria-hidden", "false");
      }

      // Use GSAP Timeline (~7.1 seconds total) when loaded, otherwise synchronized WAAPI fallback
      if (window.gsap) {
        const tl = window.gsap.timeline();
        activeTimeline = tl;

        // Phase 1 (0.0s - 1.8s): Freeze final frame, slow zoom, dim & vignette
        tl.to(video, { scale: 1.12, filter: "brightness(0.55) blur(0px)", duration: 1.8, ease: "power2.out" }, 0)
          .to(cineVignette, { opacity: 0.9, duration: 1.6, ease: "power2.out" }, 0)

          // Phase 2 (1.0s - 3.0s): Golden particles & warm bloom behind couple
          .to(particleCanvas, { opacity: 1, duration: 1.4, ease: "power1.out" }, 1.0)
          .to(goldenBloom, { opacity: 0.95, scale: 1.12, duration: 1.8, ease: "sine.inOut" }, 1.0)

          // Phase 3 (2.1s - 4.0s): Blur background, ivory/blush/burgundy wash & light sweep
          .to(video, { filter: "brightness(0.45) blur(18px)", scale: 1.16, duration: 1.9, ease: "power2.inOut" }, 2.1)
          .to(colorWash, { opacity: 0.9, duration: 1.8, ease: "power2.inOut" }, 2.2)
          .to(lightSweep, { opacity: 0.85, x: "130%", duration: 1.7, ease: "power2.inOut" }, 2.4)

          // Phase 4 (3.0s - 5.0s): 3D Royal Invitation Card glides forward from depth
          .fromTo(
            card3d,
            { opacity: 0, z: -420, scale: 0.28, rotationX: 15, rotationY: -9 },
            { opacity: 1, z: 36, scale: 0.95, rotationX: 0, rotationY: 0, duration: 2.0, ease: "power3.out" },
            3.0
          )

          // Phase 5 (4.7s - 6.0s): Seamless fullscreen expansion into invitation world
          .to(expandBg3d, { opacity: 1, scale: 1.04, borderRadius: "0px", duration: 1.35, ease: "power2.inOut" }, 4.75)
          .to(card3d, { scale: 1, z: 0, rotationX: 0, rotationY: 0, rotationZ: 0, duration: 1.2, ease: "power2.out" }, 4.9)

          // Phase 6 (5.3s - 7.1s): Sequential typography reveal
          .to(revealItems, { opacity: 1, y: 0, duration: 0.75, stagger: 0.26, ease: "power3.out" }, 5.3);
      } else {
        // Synchronized Web Animations API Fallback (offline / zero-CDN safe)
        const wa = (el, keyframes, duration, delay = 0, easing = "cubic-bezier(0.22, 1, 0.36, 1)") => {
          if (!el || typeof el.animate !== "function") return;
          el.animate(keyframes, { duration, delay, easing, fill: "forwards" });
        };

        wa(video, [
          { transform: "scale(1)", filter: "brightness(1) blur(0px)" },
          { transform: "scale(1.12)", filter: "brightness(0.55) blur(0px)", offset: 0.45 },
          { transform: "scale(1.16)", filter: "brightness(0.45) blur(18px)" }
        ], 4000, 0);

        wa(cineVignette, [{ opacity: 0 }, { opacity: 0.9 }], 1600, 0);
        wa(particleCanvas, [{ opacity: 0 }, { opacity: 1 }], 1400, 1000);
        wa(goldenBloom, [{ opacity: 0, transform: "scale(0.9)" }, { opacity: 0.95, transform: "scale(1.12)" }], 1800, 1000);
        wa(colorWash, [{ opacity: 0 }, { opacity: 0.9 }], 1800, 2200);
        wa(lightSweep, [{ opacity: 0.85, transform: "translateX(-120%)" }, { opacity: 0.85, transform: "translateX(130%)" }], 1700, 2400);

        wa(card3d, [
          { opacity: 0, transform: "translate3d(0,0,-420px) scale(0.28) rotateX(15deg) rotateY(-9deg)" },
          { opacity: 1, transform: "translate3d(0,0,36px) scale(0.95) rotateX(0deg) rotateY(0deg)", offset: 0.75 },
          { opacity: 1, transform: "translate3d(0,0,0) scale(1) rotateX(0deg) rotateY(0deg)" }
        ], 2900, 3000);

        wa(expandBg3d, [
          { opacity: 0, transform: "scale(0.32)", borderRadius: "36px" },
          { opacity: 1, transform: "scale(1.04)", borderRadius: "0px" }
        ], 1350, 4750);

        revealItems.forEach((el, idx) => {
          wa(el, [{ opacity: 0, transform: "translateY(16px)" }, { opacity: 1, transform: "translateY(0)" }], 750, 5300 + idx * 260);
        });
      }
    };

    const updateMuteUI = () => {
      if (!muteBtn) return;
      muteBtn.textContent = video.muted ? "🔇 Unmute Video" : "🔊 Video Sound On";
      muteBtn.setAttribute("aria-pressed", String(!video.muted));
    };

    const startPlayback = async () => {
      hasFinished = false;
      videoFailed = false;
      resetCinematicStage();
      if (errorBox) errorBox.classList.remove("is-visible");
      if (curtain) curtain.classList.add("is-hidden");
      showLoader(true);

      if (progressBar) progressBar.style.width = "0%";
      video.currentTime = 0;
      video.muted = false;
      updateMuteUI();

      try {
        await video.play();
        showLoader(false);
        video.classList.add("is-ready");
        if (controls) controls.classList.add("is-visible");
      } catch (err) {
        try {
          video.muted = true;
          updateMuteUI();
          await video.play();
          showLoader(false);
          video.classList.add("is-ready");
          if (controls) controls.classList.add("is-visible");
        } catch (err2) {
          videoFailed = true;
          showLoader(false);
          if (errorBox) errorBox.classList.add("is-visible");
          else dismissIntro(false);
        }
      }
    };

    document.body.style.overflow = "hidden";

    video.addEventListener("waiting", () => {
      if (!hasFinished && !videoFailed && !hasEndedTransitionPlayed) showLoader(true);
    });

    video.addEventListener("canplay", () => showLoader(false));

    video.addEventListener("playing", () => {
      showLoader(false);
      video.classList.add("is-ready");
    });

    video.addEventListener("timeupdate", () => {
      if (!video.duration || !progressBar) return;
      const pct = Math.min(100, (video.currentTime / video.duration) * 100);
      progressBar.style.width = `${pct}%`;
    });

    // Trigger 6-phase cinematic choreography ONLY on actual video `ended` event
    video.addEventListener("ended", runCinematicEndSequence);

    video.addEventListener("error", () => {
      if (curtain && curtain.classList.contains("is-hidden") && !hasFinished) {
        videoFailed = true;
        showLoader(false);
        if (errorBox) errorBox.classList.add("is-visible");
      }
    });

    if (enterBtn) {
      enterBtn.addEventListener("click", () => {
        if (audioEngine.isPlaying) audioEngine.pause();
        startPlayback();
      });
    }

    if (skipBtn) skipBtn.addEventListener("click", () => dismissIntro(true));
    if (skipPlayingBtn) skipPlayingBtn.addEventListener("click", () => dismissIntro(true));
    if (errorContinueBtn) errorContinueBtn.addEventListener("click", () => dismissIntro(true));
    if (cineEnterBtn) cineEnterBtn.addEventListener("click", () => dismissIntro(true));

    if (muteBtn) {
      muteBtn.addEventListener("click", () => {
        video.muted = !video.muted;
        updateMuteUI();
      });
    }

    replayButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
        if (audioEngine.isPlaying) audioEngine.pause();
        overlay.classList.remove("is-dismissed");
        overlay.setAttribute("aria-hidden", "false");
        document.body.style.overflow = "hidden";
        startPlayback();
      });
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && !overlay.classList.contains("is-dismissed")) {
        dismissIntro(false);
      }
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
