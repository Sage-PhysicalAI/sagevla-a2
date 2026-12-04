/* ==========================================================================
   SageVLA-A2 — Left-Aligned Monograph Interactive Logic
   ========================================================================== */

const SITE_CONFIG = {
  // Clean view enabled by default for harmonious presentation.
  showAuthorDraftHelper: false,
};

const DYN_MODES = {
  direct: {
    textSkipped: true,
    textBadge: "Skipped",
    textBadgeBg: "#eae6df",
    textBadgeInk: "#6e6a63",
    visSkipped: true,
    visBadge: "Skipped",
    visBadgeBg: "#eae6df",
    visBadgeInk: "#6e6a63",
    link1Muted: true,
    link2Muted: true,
    link3Muted: true,
    expName: "Action Expert (825M)",
    expMeta: "Reads Prefix K/V only",
    bracketD: "M 14 68 L 14 75 L 194 75 L 194 68",
    routeD: "M 104 75 L 104 94 L 755 94 L 755 67",
    pillX: 290,
    pillW: 280,
    labelX: 430,
    kvLabel: "Visible K / V \u2192 Expert: Prefix only",
    summary:
      "<strong>w/o Text reasoning (Direct):</strong> Skips autoregressive text and image decoding so the action expert denoises immediately, reducing latency to <strong>128.6 ms</strong> per chunk (<strong>91.1%</strong> on liquid pouring).",
    activeRow: "direct",
  },
  fdm: {
    textSkipped: false,
    textBadge: "Active",
    textBadgeBg: "#f0dfc3",
    textBadgeInk: "#3d2e18",
    visSkipped: true,
    visBadge: "Skipped",
    visBadgeBg: "#eae6df",
    visBadgeInk: "#6e6a63",
    link1Muted: false,
    link2Muted: true,
    link3Muted: true,
    expName: "Action Expert (825M)",
    expMeta: "Reads Prefix + Text K/V",
    bracketD: "M 14 68 L 14 75 L 412 75 L 412 68",
    routeD: "M 213 75 L 213 94 L 755 94 L 755 67",
    pillX: 332,
    pillW: 304,
    labelX: 484,
    kvLabel: "Visible K / V \u2192 Expert: Prefix + Text Reasoning",
    summary:
      "<strong>w/ Text reasoning (Default multi-step):</strong> Generates <em>Memory \u2192 Scene \u2192 Subtask</em> tokens (~70% of the <strong>764.5 ms</strong> chunk time) before action denoising, lifting sandwich assembly from <strong>10.0% to 70.0%</strong>.",
    activeRow: "fdm",
  },
  idm: {
    textSkipped: false,
    textBadge: "Active",
    textBadgeBg: "#f0dfc3",
    textBadgeInk: "#3d2e18",
    visSkipped: false,
    visBadge: "Active",
    visBadgeBg: "#f5cdd5",
    visBadgeInk: "#4d232c",
    link1Muted: false,
    link2Muted: false,
    link3Muted: false,
    expName: "Action Expert (825M)",
    expMeta: "Reads Prefix + Text + Image K/V",
    bracketD: "M 14 68 L 14 75 L 630 75 L 630 68",
    routeD: "M 322 75 L 322 94 L 755 94 L 755 67",
    pillX: 368,
    pillW: 342,
    labelX: 539,
    kvLabel: "Visible K / V \u2192 Expert: Prefix + Text + Future Views",
    summary:
      "<strong>Future-first (IDM):</strong> Decodes discrete IBQ future camera views at <em>t + H</em> before action denoising for on-demand visual subgoal planning, while joint FDM+IDM pre-training strengthens direct inference.",
    activeRow: "",
  },
};

document.addEventListener("DOMContentLoaded", () => {
  initDraftSwitch();
  initRailScrollSpy();
  initHeroShowcase();
  initArchitectureBlueprint();
  initForesightExplorer();
  initDynamicsInstrument();
  initAttentionMaskBoard();
  initSegmentScrubber();
  initRealWorldShowcases();
  initZeroShotFilter();
  initSimulationTabs();
  initZoomAndCopy();
});

function initDraftSwitch() {
  const bar = document.getElementById("draft-bar");
  const btn = document.getElementById("draft-btn");
  const status = document.getElementById("draft-status");

  if (!SITE_CONFIG.showAuthorDraftHelper) {
    document.body.classList.add("release-preview");
    if (bar) bar.style.display = "none";
    return;
  }
  if (!bar || !btn) return;

  btn.addEventListener("click", () => {
    const clean = document.body.classList.toggle("release-preview");
    if (status) status.textContent = clean ? "HINTS: OFF" : "HINTS: ON";
    btn.textContent = clean ? "SHOW HINTS" : "CLEAN VIEW";
  });
}

function initRailScrollSpy() {
  const fill = document.getElementById("rail-fill");
  const pctEl = document.getElementById("rail-pct");
  const links = Array.from(document.querySelectorAll(".rail-link[href^='#']"));
  const sublinks = Array.from(document.querySelectorAll(".rail-sublink[href^='#']"));
  const secs = links.map((l) => document.querySelector(l.getAttribute("href"))).filter(Boolean);
  const subsecs = sublinks.map((l) => document.querySelector(l.getAttribute("href"))).filter(Boolean);

  const onScroll = () => {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const pct = max > 0 ? Math.min(100, Math.max(0, Math.round((window.scrollY / max) * 100))) : 0;
    if (fill) fill.style.width = `${pct}%`;
    if (pctEl) pctEl.textContent = `${pct}%`;

    if (secs.length) {
      let activeSec = secs[0];
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 28) {
        activeSec = secs[secs.length - 1];
      } else {
        for (const s of secs) {
          if (s.getBoundingClientRect().top <= 165) activeSec = s;
        }
      }
      links.forEach((l) => l.classList.toggle("is-active", l.getAttribute("href") === `#${activeSec.id}`));

      let activeSubId = "";
      for (const sub of subsecs) {
        if (activeSec.contains(sub) && sub.getBoundingClientRect().top <= 180) {
          activeSubId = sub.id;
        }
      }
      sublinks.forEach((sl) => sl.classList.toggle("is-active", sl.getAttribute("href") === `#${activeSubId}`));
    }
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
}

function initHeroShowcase() {
  const teaserScene = document.querySelector(".teaser-scene");
  const teaserSticky = document.getElementById("teaser-sticky");
  const teaserPane = document.getElementById("teaser-video-pane");
  const teaserVid = document.getElementById("teaser-video-el");
  const teaserVeil = document.getElementById("teaser-veil");
  const teaserCtrls = document.getElementById("teaser-ctrls");
  const teaserMuteBtn = document.getElementById("teaser-mute-btn");
  const teaserPlayBtn = document.getElementById("teaser-play-btn");
  const enterPaperBtn = document.getElementById("enter-paper-btn");
  const monographStage = document.getElementById("paper");
  const monographShell = monographStage ? monographStage.querySelector(".monograph-shell") : null;
  const docHeader = monographStage ? monographStage.querySelector(".doc-header") : null;

  const overviewPane = document.getElementById("hero-video-pane");
  const overviewVid = document.getElementById("overview-video-el");
  const overviewCover = document.getElementById("overview-cover");
  const overviewPlayTrigger = document.getElementById("overview-play-trigger");

  document.querySelectorAll(".quad-cell[data-quad-video]").forEach((cell) => {
    const src = cell.getAttribute("data-quad-video");
    const vid = cell.querySelector("video");
    if (!src || !vid) return;
    vid.addEventListener(
      "loadeddata",
      () => {
        cell.classList.add("is-ready");
        vid.play().catch(() => {});
      },
      { once: true }
    );
    vid.addEventListener(
      "error",
      () => {
        cell.classList.remove("is-ready");
        vid.removeAttribute("src");
      },
      { once: true }
    );
    vid.src = src;
  });

  let userPausedTeaser = false;
  let teaserCovered = false;
  let teaserEnded = false;

  const syncTeaserIcons = () => {
    if (!teaserVid) return;
    const ended = teaserEnded || teaserVid.ended;
    const paused = teaserVid.paused;
    const muted = teaserVid.muted;

    if (teaserScene) {
      teaserScene.classList.toggle("is-ended", ended);
      teaserScene.classList.toggle("is-paused", !ended && paused && userPausedTeaser);
      teaserScene.classList.toggle("is-sound-on", !muted);
    }
    if (teaserPlayBtn) {
      const icPause = teaserPlayBtn.querySelector(".ic-pause");
      const icPlay = teaserPlayBtn.querySelector(".ic-play");
      const icReplay = teaserPlayBtn.querySelector(".ic-replay");
      if (icPause) icPause.toggleAttribute("hidden", ended || paused);
      if (icPlay) icPlay.toggleAttribute("hidden", ended || !paused);
      if (icReplay) icReplay.toggleAttribute("hidden", !ended);
      teaserPlayBtn.setAttribute(
        "aria-label",
        ended ? "Replay teaser" : paused ? "Play teaser" : "Pause teaser"
      );
      teaserPlayBtn.title = ended ? "Replay teaser" : paused ? "Play teaser" : "Pause teaser";
    }
    if (teaserMuteBtn) {
      const icMuted = teaserMuteBtn.querySelector(".ic-muted");
      const icSound = teaserMuteBtn.querySelector(".ic-sound");
      if (icMuted) icMuted.toggleAttribute("hidden", !muted);
      if (icSound) icSound.toggleAttribute("hidden", muted);
      teaserMuteBtn.setAttribute("aria-label", muted ? "Unmute teaser" : "Mute teaser");
    }
  };

  if (teaserScene && teaserSticky && teaserPane && teaserVid) {
    const teaserSrc = teaserPane.getAttribute("data-teaser-src");
    if (teaserSrc) {
      teaserVid.muted = true;
      teaserVid.loop = false;

      const replayTeaser = () => {
        teaserEnded = false;
        userPausedTeaser = false;
        if (overviewVid && !overviewVid.paused) overviewVid.pause();
        teaserPane.classList.add("is-playing");
        teaserVid.currentTime = 0;
        teaserVid.play().catch(() => {});
        syncTeaserIcons();
      };

      teaserVid.addEventListener(
        "loadeddata",
        () => {
          teaserPane.classList.add("is-ready");
          if (!userPausedTeaser && !teaserCovered && !teaserEnded && (!overviewVid || overviewVid.paused)) {
            teaserVid.play().catch(() => {
              teaserEnded = true;
              syncTeaserIcons();
            });
          }
          syncTeaserIcons();
        },
        { once: true }
      );
      teaserVid.addEventListener("playing", () => {
        teaserEnded = false;
        teaserPane.classList.add("is-playing");
        syncTeaserIcons();
      });
      teaserVid.addEventListener("play", syncTeaserIcons);
      teaserVid.addEventListener("pause", syncTeaserIcons);
      teaserVid.addEventListener("ended", () => {
        teaserEnded = true;
        userPausedTeaser = false;
        syncTeaserIcons();
      });
      teaserVid.addEventListener("volumechange", syncTeaserIcons);
      teaserVid.addEventListener("error", () => {
        teaserPane.classList.remove("is-playing");
      });
      teaserVid.src = teaserSrc;

      const toggleTeaserPlay = () => {
        if (teaserEnded || teaserVid.ended) {
          replayTeaser();
          return;
        }
        if (teaserVid.paused) {
          userPausedTeaser = false;
          if (overviewVid && !overviewVid.paused) overviewVid.pause();
          teaserVid.play().catch(() => {});
        } else {
          userPausedTeaser = true;
          teaserVid.pause();
        }
        syncTeaserIcons();
      };

      teaserVid.addEventListener("click", toggleTeaserPlay);
      if (teaserPlayBtn) {
        teaserPlayBtn.addEventListener("click", (e) => {
          e.stopPropagation();
          toggleTeaserPlay();
        });
      }
      if (teaserMuteBtn) {
        teaserMuteBtn.addEventListener("click", (e) => {
          e.stopPropagation();
          teaserVid.muted = !teaserVid.muted;
          if (!teaserVid.muted) {
            if (overviewVid && !overviewVid.paused) overviewVid.pause();
            if (teaserEnded || teaserVid.ended) {
              replayTeaser();
              return;
            }
            if (teaserVid.paused) {
              userPausedTeaser = false;
              teaserVid.play().catch(() => {});
            }
          }
          syncTeaserIcons();
        });
      }

      /* Velocity-matched cubic Hermite glide + gesture-aware boundary lock:
         - Downward swipe from Teaser ALWAYS lands cleanly on Monograph masthead (#paper),
           absorbing leftover macOS trackpad inertia tail so masthead never overshoots.
         - Upward swipe from inside Monograph ALWAYS catches cleanly at Monograph masthead (#paper),
           requiring a separate deliberate upward swipe from #paper to return to Teaser. */
      let activeGlideCancel = null;
      let isGliding = false;
      let glideDir = 0;

      /* Post-landing inertia shield (absorbs decaying tail of the SAME trackpad flick) */
      let shieldDir = 0; // +1 = absorb downward tail at paperTop, -1 = absorb upward tail at paperTop or 0
      let shieldTargetY = 0;
      let shieldLastAbsDy = 0;
      let shieldQuietTimer = null;
      let shieldMaxTimer = null;

      const clearShield = () => {
        shieldDir = 0;
        shieldLastAbsDy = 0;
        if (shieldQuietTimer) {
          window.clearTimeout(shieldQuietTimer);
          shieldQuietTimer = null;
        }
        if (shieldMaxTimer) {
          window.clearTimeout(shieldMaxTimer);
          shieldMaxTimer = null;
        }
      };

      const startShield = (dir, targetY, maxMs = 900, initialAbsDy = 9999) => {
        clearShield();
        shieldDir = dir;
        shieldTargetY = targetY;
        shieldLastAbsDy = initialAbsDy > 0 ? initialAbsDy : 9999;
        shieldQuietTimer = window.setTimeout(clearShield, 140);
        shieldMaxTimer = window.setTimeout(clearShield, maxMs);
      };

      const smoothGlideTo = (targetY, duration = 740, initVelPxMs = 0, shieldAfterDir = 0) => {
        if (activeGlideCancel) activeGlideCancel();
        clearShield();
        const startY = window.scrollY;
        const delta = targetY - startY;
        if (Math.abs(delta) < 2) {
          if (shieldAfterDir) startShield(shieldAfterDir, targetY);
          return;
        }

        let startTime = null;
        let cancelled = false;
        let lastGlideTailDy = 9999;
        isGliding = true;
        glideDir = delta > 0 ? 1 : -1;

        const signedVel = initVelPxMs * glideDir;
        const rawM0 = signedVel > 0 ? (signedVel * duration) / Math.abs(delta) : 0.45;
        const m0 = Math.min(1.25, Math.max(0.45, rawM0));

        const cleanupListeners = () => {
          window.removeEventListener("wheel", onGlideWheel);
          window.removeEventListener("touchstart", cancelUser);
          window.removeEventListener("pointerdown", cancelUser);
          window.removeEventListener("keydown", cancelUser);
        };

        const cancelUser = () => {
          if (cancelled) return;
          cancelled = true;
          isGliding = false;
          glideDir = 0;
          activeGlideCancel = null;
          cleanupListeners();
        };

        const finishGlide = () => {
          if (cancelled) return;
          cancelled = true;
          isGliding = false;
          glideDir = 0;
          activeGlideCancel = null;
          cleanupListeners();
          if (shieldAfterDir) {
            startShield(shieldAfterDir, targetY, 900, lastGlideTailDy);
          }
        };

        const onGlideWheel = (e) => {
          /* Yield immediately if user deliberately reverses direction */
          if (glideDir > 0 && e.deltaY < -6) {
            cancelUser();
            return;
          }
          if (glideDir < 0 && e.deltaY > 6) {
            cancelUser();
            return;
          }
          lastGlideTailDy = Math.abs(e.deltaY);
          e.preventDefault();
        };

        activeGlideCancel = cancelUser;
        window.addEventListener("wheel", onGlideWheel, { passive: false });
        window.addEventListener("touchstart", cancelUser, { passive: true, once: true });
        window.addEventListener("pointerdown", cancelUser, { passive: true, once: true });
        window.addEventListener("keydown", cancelUser, { passive: true, once: true });

        const step = (ts) => {
          if (cancelled) return;
          if (startTime === null) startTime = ts;
          const t = Math.min(1, (ts - startTime) / duration);
          const t2 = t * t;
          const t3 = t2 * t;
          const s = (t3 - 2 * t2 + t) * m0 + (-2 * t3 + 3 * t2);
          window.scrollTo({
            top: Math.round(startY + delta * s),
            behavior: "instant"
          });
          if (t < 1) {
            window.requestAnimationFrame(step);
          } else {
            finishGlide();
          }
        };
        window.requestAnimationFrame(step);
      };

      if (enterPaperBtn) {
        enterPaperBtn.addEventListener("click", () => {
          enterPaperBtn.blur();
          const targetY = monographStage ? monographStage.offsetTop : window.innerHeight;
          smoothGlideTo(targetY, 780, 0.35, 1);
        });
      }

      const railBrand = document.querySelector(".rail-brand");
      if (railBrand) {
        railBrand.addEventListener("click", (e) => {
          const isSticky = window.getComputedStyle(teaserSticky).position === "sticky";
          if (!isSticky) return;
          e.preventDefault();
          smoothGlideTo(0, 780, -0.35, -1);
        });
      }

      const smoothstep = (edge0, edge1, x) => {
        const t = Math.min(1, Math.max(0, (x - edge0) / (edge1 - edge0)));
        return t * t * (3 - 2 * t);
      };

      let rafPending = false;
      let lastScrollY = window.scrollY;
      let lastScrollTime = performance.now();
      let scrollVelPxMs = 0;
      let lastScrollDir = 1;

      /* Gesture tracking across continuous wheel streams */
      let gestureActive = false;
      let gestureStartY = 0;
      let gestureQuietTimer = null;
      let downPullAccum = 0;
      let upPullAccum = 0;

      const resetGesture = () => {
        gestureActive = false;
        downPullAccum = 0;
        upPullAccum = 0;
        gestureQuietTimer = null;
      };

      const onZoneWheel = (e) => {
        if (isGliding) return;
        const isSticky = window.getComputedStyle(teaserSticky).position === "sticky";
        const paperTop = monographStage ? monographStage.offsetTop : window.innerHeight;
        if (!isSticky || paperTop <= 0) return;

        const y = window.scrollY;
        const dy = e.deltaY;
        const absDy = Math.abs(dy);
        if (absDy < 0.5) return;

        /* 1. Handle active post-landing / boundary-catch inertia shield */
        if (shieldDir !== 0) {
          const sameDir = (shieldDir > 0 && dy > 0) || (shieldDir < 0 && dy < 0);
          if (!sameDir) {
            /* User reversed direction -> break shield immediately */
            clearShield();
          } else {
            /* Detect a deliberate NEW impulse vs decaying inertia tail:
               Only break shield early if deltaY spikes sharply above the decaying tail */
            const isFreshImpulse = shieldLastAbsDy < 9000 && absDy > Math.max(24, shieldLastAbsDy * 2.1);
            if (isFreshImpulse) {
              clearShield();
            } else {
              e.preventDefault();
              shieldLastAbsDy = Math.min(shieldLastAbsDy, absDy);
              if (shieldQuietTimer) window.clearTimeout(shieldQuietTimer);
              shieldQuietTimer = window.setTimeout(clearShield, 150);
              if (Math.abs(window.scrollY - shieldTargetY) > 1) {
                window.scrollTo({ top: shieldTargetY, behavior: "instant" });
              }
              return;
            }
          }
        }

        /* 2. Track where this continuous wheel gesture originated */
        if (!gestureActive) {
          gestureActive = true;
          gestureStartY = y;
          downPullAccum = 0;
          upPullAccum = 0;
        }
        if (gestureQuietTimer) window.clearTimeout(gestureQuietTimer);
        gestureQuietTimer = window.setTimeout(resetGesture, 160);

        /* 3. Scrolling DOWN inside Teaser / dissolve zone:
              Catch early (before big swipes can overshoot) and glide cleanly onto #paper */
        if (dy > 0 && y < paperTop - 4) {
          upPullAccum = 0;
          downPullAccum += dy;
          if (y >= 18 || downPullAccum >= 24 || y + dy >= paperTop - 4) {
            e.preventDefault();
            downPullAccum = 0;
            const remainingFrac = Math.max(0.15, (paperTop - y) / paperTop);
            const dur = Math.round(540 + remainingFrac * 240);
            const initVel = Math.max(0.45, Math.min(1.15, Math.abs(scrollVelPxMs) || dy / 36));
            smoothGlideTo(paperTop, dur, initVel, 1);
          }
          return;
        }

        /* 4. Scrolling UP from inside the Monograph (gesture started below masthead):
              Hard-catch cleanly right at #paper so user can inspect masthead without
              accidentally pulling into the Teaser! */
        if (dy < 0 && gestureStartY > paperTop + 12) {
          if (y + dy <= paperTop + 2) {
            e.preventDefault();
            window.scrollTo({ top: paperTop, behavior: "instant" });
            startShield(-1, paperTop, 900, absDy);
            resetGesture();
          }
          return;
        }

        /* 5. Deliberate NEW upward gesture starting AT or ABOVE the masthead:
              Smoothly return to full-screen Teaser (y = 0) */
        if (dy < 0 && y <= paperTop + 12 && y > 4) {
          downPullAccum = 0;
          upPullAccum += absDy;
          if (paperTop - y >= 42 || upPullAccum >= 48) {
            e.preventDefault();
            upPullAccum = 0;
            const remainingFrac = Math.max(0.15, y / paperTop);
            const dur = Math.round(540 + remainingFrac * 240);
            const initVel = Math.max(0.45, Math.min(1.15, Math.abs(scrollVelPxMs) || absDy / 36));
            smoothGlideTo(0, dur, -initVel, -1);
          }
        }
      };

      window.addEventListener("wheel", onZoneWheel, { passive: false });

      /* Gentle fallback settle only if user dragged scrollbar and released mid-transition */
      let settleTimer = null;
      const scheduleFallbackSettle = () => {
        if (settleTimer) window.clearTimeout(settleTimer);
        if (isGliding || shieldDir !== 0) return;
        const isSticky = window.getComputedStyle(teaserSticky).position === "sticky";
        const paperTop = monographStage ? monographStage.offsetTop : window.innerHeight;
        const y = window.scrollY;
        if (!isSticky || paperTop <= 0 || y <= 8 || y >= paperTop - 8) return;

        settleTimer = window.setTimeout(() => {
          settleTimer = null;
          if (isGliding || shieldDir !== 0) return;
          const curY = window.scrollY;
          const curTop = monographStage ? monographStage.offsetTop : window.innerHeight;
          if (curY <= 8 || curY >= curTop - 8) return;
          const ratio = curY / curTop;
          const targetY = lastScrollDir >= 0 ? (ratio >= 0.08 ? curTop : 0) : ratio <= 0.85 ? 0 : curTop;
          const distFrac = Math.abs(targetY - curY) / Math.max(1, curTop);
          smoothGlideTo(targetY, Math.round(480 + distFrac * 260), 0.35 * (targetY > curY ? 1 : -1));
        }, 140);
      };

      const updateScene = () => {
        rafPending = false;
        const isSticky = window.getComputedStyle(teaserSticky).position === "sticky";
        const paperTop = monographStage ? monographStage.offsetTop : window.innerHeight;
        const y = window.scrollY;
        const now = performance.now();
        const dt = Math.max(1, now - lastScrollTime);

        if (Math.abs(y - lastScrollY) > 0.5) {
          scrollVelPxMs = (y - lastScrollY) / dt;
          lastScrollDir = y > lastScrollY ? 1 : -1;
          lastScrollY = y;
          lastScrollTime = now;
        }

        if (!isSticky || paperTop <= 0) {
          teaserPane.style.transform = "";
          teaserPane.style.filter = "";
          if (teaserVeil) teaserVeil.style.opacity = "";
          if (teaserCtrls) teaserCtrls.style.opacity = "";
          if (monographShell) monographShell.style.opacity = "";
          if (docHeader) docHeader.style.transform = "";
          teaserScene.classList.remove("is-covered");
          return;
        }

        const p = Math.min(1.2, Math.max(0, y / paperTop));
        const veilP = smoothstep(0.06, 0.72, p);
        const blurPx = smoothstep(0.04, 0.72, p) * 14;
        const scale = 1 + smoothstep(0, 0.85, p) * 0.042;
        const shellOpacity = smoothstep(0.22, 0.76, p);
        const liftPx = (1 - smoothstep(0.24, 0.86, p)) * 26;

        if (p <= 0.002) {
          teaserPane.style.transform = "";
          teaserPane.style.filter = "";
          if (teaserVeil) teaserVeil.style.opacity = "0";
          if (teaserCtrls) teaserCtrls.style.opacity = "";
        } else {
          teaserPane.style.transform = `scale(${scale.toFixed(4)})`;
          teaserPane.style.filter = blurPx > 0.15 ? `blur(${blurPx.toFixed(2)}px)` : "";
          if (teaserVeil) teaserVeil.style.opacity = veilP.toFixed(3);
          const uiFade = 1 - smoothstep(0.02, 0.22, p);
          if (teaserCtrls) {
            teaserCtrls.style.opacity = uiFade < 0.99 ? (uiFade * 0.34).toFixed(3) : "";
          }
        }

        if (enterPaperBtn) {
          enterPaperBtn.classList.toggle("is-hidden", p > 0.1);
        }

        if (monographShell) {
          monographShell.style.opacity = p >= 0.86 ? "" : shellOpacity.toFixed(3);
        }
        if (docHeader) {
          docHeader.style.transform = p >= 0.88 ? "" : `translate3d(0, ${liftPx.toFixed(1)}px, 0)`;
        }

        const nowCovered = y >= paperTop + 16;
        if (nowCovered !== teaserCovered) {
          teaserCovered = nowCovered;
          teaserScene.classList.toggle("is-covered", teaserCovered);
          if (teaserCovered) {
            teaserVid.pause();
          } else if (!teaserEnded && !userPausedTeaser && (!overviewVid || overviewVid.paused)) {
            teaserVid.play().catch(() => {});
          }
        }
      };

      const scheduleScene = () => {
        if (!rafPending) {
          rafPending = true;
          window.requestAnimationFrame(updateScene);
        }
        scheduleFallbackSettle();
      };

      window.addEventListener("scroll", scheduleScene, { passive: true });
      window.addEventListener("resize", () => {
        if (!rafPending) {
          rafPending = true;
          window.requestAnimationFrame(updateScene);
        }
      }, { passive: true });
      updateScene();
    }
  }

  if (overviewPane && overviewVid) {
    const overviewSrc = overviewPane.getAttribute("data-overview-src");
    if (overviewSrc) {
      overviewPane.classList.add("is-ready");
      if (!overviewVid.getAttribute("src")) {
        overviewVid.src = overviewSrc;
      }

      const revealVideo = () => {
        overviewPane.classList.remove("is-loading");
        overviewPane.classList.add("is-ready", "has-started");
      };

      overviewVid.addEventListener("playing", () => {
        revealVideo();
        if (teaserVid && !teaserVid.paused) {
          teaserVid.pause();
          syncTeaserIcons();
        }
      });
      overviewVid.addEventListener("play", () => {
        if (teaserVid && !teaserVid.paused) {
          teaserVid.pause();
          syncTeaserIcons();
        }
      });
      overviewVid.addEventListener("error", () => {
        revealVideo();
      });

      const startOverview = () => {
        if (overviewPane.classList.contains("is-loading")) return;
        if (teaserVid && !teaserVid.paused) {
          teaserVid.pause();
          syncTeaserIcons();
        }
        overviewVid.muted = false;
        if (overviewVid.readyState >= 3) {
          revealVideo();
        } else {
          overviewPane.classList.add("is-loading");
        }
        const p = overviewVid.play();
        if (p && typeof p.catch === "function") {
          p.catch(() => {
            revealVideo();
          });
        }
      };

      if (overviewCover) {
        overviewCover.addEventListener("click", startOverview);
      } else if (overviewPlayTrigger) {
        overviewPlayTrigger.addEventListener("click", startOverview);
      }
    }
  }

  document.querySelectorAll("[data-ft-auto]").forEach((card) => {
    const src = card.getAttribute("data-ft-auto");
    const img = card.querySelector("img");
    if (!src || !img) return;
    img.addEventListener(
      "load",
      () => {
        card.classList.add("is-ready");
        card.setAttribute("data-zoom", "");
      },
      { once: true }
    );
    img.addEventListener(
      "error",
      () => {
        card.classList.remove("is-ready");
        img.removeAttribute("src");
      },
      { once: true }
    );
    img.src = src;
  });
}

function initDynamicsInstrument() {
  const tabs = document.querySelectorAll("[data-dyn]");
  const rows = document.querySelectorAll("[data-dyn-pick]");
  const nodeText = document.getElementById("dyn-node-text");
  const nodeVis = document.getElementById("dyn-node-vis");
  const badgeText = document.getElementById("dyn-badge-text");
  const badgeTextBg = document.getElementById("dyn-badge-text-bg");
  const badgeVis = document.getElementById("dyn-badge-vis");
  const badgeVisBg = document.getElementById("dyn-badge-vis-bg");
  const link1 = document.getElementById("dyn-link-1");
  const link2 = document.getElementById("dyn-link-2");
  const link3 = document.getElementById("dyn-link-3");
  const dsExpName = document.getElementById("ds-exp-name");
  const dsExpMeta = document.getElementById("ds-exp-meta");
  const kvBracket = document.getElementById("dyn-kv-bracket");
  const kvRoute = document.getElementById("dyn-kv-route");
  const kvPillBg = document.getElementById("dyn-kv-pill-bg");
  const kvLabel = document.getElementById("dyn-kv-label");
  const summary = document.getElementById("dyn-summary");

  const applyMode = (key) => {
    const m = DYN_MODES[key];
    if (!m) return;
    tabs.forEach((x) => x.classList.toggle("is-active", x.getAttribute("data-dyn") === key));
    rows.forEach((r) => {
      const rKey = r.getAttribute("data-dyn-pick");
      r.classList.toggle("is-selected", rKey === m.activeRow);
      r.classList.toggle("is-dim", Boolean(m.activeRow) && rKey !== m.activeRow);
    });

    if (nodeText) nodeText.classList.toggle("is-skipped", m.textSkipped);
    if (nodeVis) nodeVis.classList.toggle("is-skipped", m.visSkipped);

    if (badgeText) {
      badgeText.textContent = m.textBadge;
      badgeText.setAttribute("fill", m.textBadgeInk);
    }
    if (badgeTextBg) badgeTextBg.setAttribute("fill", m.textBadgeBg);

    if (badgeVis) {
      badgeVis.textContent = m.visBadge;
      badgeVis.setAttribute("fill", m.visBadgeInk);
    }
    if (badgeVisBg) badgeVisBg.setAttribute("fill", m.visBadgeBg);

    if (link1) link1.classList.toggle("is-muted", m.link1Muted);
    if (link2) link2.classList.toggle("is-muted", m.link2Muted);
    if (link3) link3.classList.toggle("is-muted", m.link3Muted);

    if (dsExpName) dsExpName.textContent = m.expName;
    if (dsExpMeta) dsExpMeta.textContent = m.expMeta;

    if (kvBracket) kvBracket.setAttribute("d", m.bracketD);
    if (kvRoute) kvRoute.setAttribute("d", m.routeD);
    if (kvPillBg) {
      kvPillBg.setAttribute("x", String(m.pillX));
      kvPillBg.setAttribute("width", String(m.pillW));
    }
    if (kvLabel) {
      kvLabel.setAttribute("x", String(m.labelX));
      kvLabel.textContent = m.kvLabel;
    }

    if (summary) summary.innerHTML = m.summary;
  };

  tabs.forEach((t) => {
    t.addEventListener("click", () => applyMode(t.getAttribute("data-dyn")));
  });

  rows.forEach((r) => {
    const key = r.getAttribute("data-dyn-pick");
    r.addEventListener("click", () => applyMode(key));
    r.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        applyMode(key);
      }
    });
  });

  applyMode("direct");
}

function initSegmentScrubber() {
  const episodes = window.GROUNDED_EPISODES;
  const root = document.getElementById("grounded-inspector");
  const videoPoolEl = document.getElementById("ge-video-pool");
  if (!root || !videoPoolEl || !Array.isArray(episodes) || !episodes.length) return;

  const epTabs = Array.from(root.querySelectorAll("[data-ge-ep]"));
  const speedBtns = Array.from(root.querySelectorAll("[data-ge-speed]"));
  const prevBtn = document.getElementById("ge-prev");
  const nextBtn = document.getElementById("ge-next");
  const playBtn = document.getElementById("ge-play");
  const loopBtn = document.getElementById("ge-loop-step");
  const playOverlay = document.getElementById("ge-play-overlay");
  const videoWrap = document.getElementById("ge-video-wrap");
  const posterImg = document.getElementById("ge-poster-img");
  const bufferPill = document.getElementById("ge-buffer-pill");
  const bufferText = document.getElementById("ge-buffer-text");
  const liveDot = document.getElementById("ge-live-dot");
  const syncTag = document.getElementById("ge-sync-tag");
  const promptEl = document.getElementById("ge-prompt");
  const srcBadge = document.getElementById("ge-src-badge");
  const durBadge = document.getElementById("ge-dur-badge");
  const frameReadout = document.getElementById("ge-frame-readout");
  const inspectEl = document.getElementById("ge-inspect");
  const stepCounter = document.getElementById("ge-step-counter");
  const intervalEl = document.getElementById("ge-interval");
  const skillPill = document.getElementById("ge-skill-pill");
  const armPill = document.getElementById("ge-arm-pill");
  const outPill = document.getElementById("ge-out-pill");
  const memNote = document.getElementById("ge-mem-note");
  const memEl = document.getElementById("sf-mem");
  const scnEl = document.getElementById("sf-scn");
  const subEl = document.getElementById("sf-sub");
  const capEl = document.getElementById("ge-cap");
  const legendEl = document.getElementById("ge-legend");
  const segTrack = document.getElementById("ge-seg-track");
  const gripSvg = document.getElementById("ge-grip-svg");
  const scrubTip = document.getElementById("ge-scrub-tip");
  const timeAxis = document.getElementById("ge-time-axis");
  const highlightNote = document.getElementById("ge-highlight-note");
  const epRef = document.getElementById("ge-ep-ref");

  const SVG_W = 820;
  const SVG_H = 82;
  const PAD_Y_TOP = 11;
  const PAD_Y_BOT = 70;
  const SVG_NS = "http://www.w3.org/2000/svg";

  // Persistent lazy per-episode <video> cache (zero re-downloading on switch)
  const videoPool = new Map();
  const posterPreloaded = new Set();

  let currentEp = episodes[0];
  let currentSegIdx = 0;
  let currentSpeed = currentEp.defaultSpeed || 1;
  let loopStep = false;
  let userPaused = false;
  let inspectorNearView = false;
  let inspectorInView = false;
  let isScrubbing = false;
  let wasPlayingBeforeScrub = false;
  let pendingDragTime = null;
  let dragRafId = null;
  let rafId = null;
  let bufferTimer = null;
  let hoverPreloadTimer = null;
  let lastReadoutFrame = -1;
  let lockedSegUntil = 0;

  // Dynamic SVG element refs (updated without rebuilding SVG DOM)
  let svgActiveBand = null;
  let svgBufferedGroup = null;
  let svgHoverLine = null;
  let svgPlayLine = null;
  let svgPlayDot = null;

  const armShort = (arm) => {
    if (arm === "Left Arm" || arm === "Left Hand") return "L";
    if (arm === "Right Arm" || arm === "Right Hand") return "R";
    if (arm === "Both Arms" || arm === "Both Hands") return "L+R";
    if (arm === "Single Arm") return "Arm";
    return "";
  };

  const getActiveEntry = () => videoPool.get(currentEp.id) || null;

  const getEntryDuration = (entry, ep) => {
    const v = entry && entry.video;
    if (v && Number.isFinite(v.duration) && v.duration > 0) return v.duration;
    return ep.videoDurationSec || ep.durationSec || 1;
  };

  const frameFromVideoTime = (tSec, entry = getActiveEntry(), ep = currentEp) => {
    const dur = getEntryDuration(entry, ep);
    const frac = Math.max(0, Math.min(1, tSec / Math.max(0.01, dur)));
    return Math.min(ep.totalFrames - 1, Math.max(0, Math.round(frac * (ep.totalFrames - 1))));
  };

  const videoTimeFromFrame = (frame, entry = getActiveEntry(), ep = currentEp) => {
    const dur = getEntryDuration(entry, ep);
    const frac = Math.max(0, Math.min(0.9995, frame / Math.max(1, ep.totalFrames)));
    return frac * dur;
  };

  const segmentSeekTime = (seg, idx, entry = getActiveEntry(), ep = currentEp) => {
    if (idx === 0 || seg.startFrame <= 0) return 0;
    const startSec = videoTimeFromFrame(seg.startFrame, entry, ep);
    const endSec = videoTimeFromFrame(seg.endFrame, entry, ep);
    const span = Math.max(0.02, endSec - startSec);
    return Math.min(endSec - 0.02, startSec + Math.min(0.05, span * 0.12));
  };

  const findSegmentIdx = (frame, ep = currentEp) => {
    const hit = ep.segments.findIndex((s) => frame >= s.startFrame && frame < s.endFrame);
    return hit >= 0 ? hit : ep.segments.length - 1;
  };

  const hideBufferPill = () => {
    if (bufferTimer) {
      clearTimeout(bufferTimer);
      bufferTimer = null;
    }
    if (bufferPill) {
      bufferPill.hidden = true;
      bufferPill.classList.remove("is-error");
    }
  };

  const showBufferPill = (msg, { immediate = false, isError = false } = {}) => {
    if (!bufferPill) return;
    if (bufferTimer) {
      clearTimeout(bufferTimer);
      bufferTimer = null;
    }
    const apply = () => {
      if (bufferText) bufferText.textContent = msg;
      bufferPill.classList.toggle("is-error", isError);
      bufferPill.hidden = false;
    };
    if (immediate) apply();
    else bufferTimer = setTimeout(apply, 180);
  };

  const syncPlayUi = (playing) => {
    if (videoWrap) videoWrap.classList.toggle("is-playing", playing);
    if (liveDot) liveDot.classList.toggle("is-playing", playing);
    if (playBtn) {
      playBtn.classList.toggle("is-playing", playing);
      playBtn.innerHTML = playing ? "&#10074;&#10074; Pause" : "&#9654; Play";
    }
  };

  const syncLoopUi = () => {
    if (loopBtn) {
      loopBtn.classList.toggle("is-active", loopStep);
      loopBtn.setAttribute("aria-pressed", String(loopStep));
    }
    if (syncTag) {
      syncTag.textContent = loopStep
        ? `Loop Step ${currentSegIdx + 1} \u00b7 ${currentSpeed}\u00d7`
        : `3-View Sync \u00b7 ${currentSpeed}\u00d7`;
    }
  };

  const applyPlaybackRate = (entry = getActiveEntry()) => {
    const base = currentEp.baseSpeed || 1;
    const rate = Math.max(0.25, Math.min(8, currentSpeed / base));
    if (entry && entry.video) {
      entry.video.defaultPlaybackRate = rate;
      entry.video.playbackRate = rate;
    }
    speedBtns.forEach((b) => {
      b.classList.toggle("is-active", Number(b.getAttribute("data-ge-speed")) === currentSpeed);
    });
    syncLoopUi();
  };

  const updateBufferedBar = (entry = getActiveEntry()) => {
    if (!svgBufferedGroup) return;
    while (svgBufferedGroup.firstChild) svgBufferedGroup.removeChild(svgBufferedGroup.firstChild);
    if (!entry || !entry.video) return;
    const v = entry.video;
    const dur = getEntryDuration(entry, entry.ep);
    if (!dur || !v.buffered || !v.buffered.length) return;
    for (let i = 0; i < v.buffered.length; i += 1) {
      const s = Math.max(0, Math.min(1, v.buffered.start(i) / dur));
      const e = Math.max(s, Math.min(1, v.buffered.end(i) / dur));
      const rect = document.createElementNS(SVG_NS, "rect");
      rect.setAttribute("x", (s * SVG_W).toFixed(1));
      rect.setAttribute("y", String(SVG_H - 3));
      rect.setAttribute("width", Math.max(1, (e - s) * SVG_W).toFixed(1));
      rect.setAttribute("height", "3");
      rect.setAttribute("fill", "#e5dfd5");
      svgBufferedGroup.appendChild(rect);
    }
  };

  const buildPolylinePoints = (values) => {
    const n = values.length;
    if (!n) return "";
    return values
      .map((v, i) => {
        const x = (i / Math.max(1, n - 1)) * SVG_W;
        const y = PAD_Y_BOT - Math.max(0, Math.min(1, v)) * (PAD_Y_BOT - PAD_Y_TOP);
        return `${x.toFixed(1)},${y.toFixed(1)}`;
      })
      .join(" ");
  };

  const sampleCurveAtFrame = (values, frame, totalFrames) => {
    if (!values || !values.length) return 0.5;
    const pos = (frame / Math.max(1, totalFrames - 1)) * (values.length - 1);
    const i0 = Math.max(0, Math.min(values.length - 1, Math.floor(pos)));
    const i1 = Math.max(0, Math.min(values.length - 1, Math.ceil(pos)));
    const frac = pos - i0;
    return values[i0] * (1 - frac) + values[i1] * frac;
  };

  const buildGripperSvgBase = () => {
    if (!gripSvg) return;
    const ep = currentEp;
    const T = Math.max(1, ep.totalFrames);
    const xOf = (f) => (f / T) * SVG_W;
    const yOf = (v) => PAD_Y_BOT - Math.max(0, Math.min(1, v)) * (PAD_Y_BOT - PAD_Y_TOP);

    let svg = "";
    svg += `<line x1="0" y1="${PAD_Y_TOP}" x2="${SVG_W}" y2="${PAD_Y_TOP}" stroke="#ece8df" stroke-width="1" />`;
    svg += `<line x1="0" y1="${(PAD_Y_TOP + PAD_Y_BOT) / 2}" x2="${SVG_W}" y2="${(PAD_Y_TOP + PAD_Y_BOT) / 2}" stroke="#f2efe8" stroke-width="1" stroke-dasharray="3 3" />`;
    svg += `<line x1="0" y1="${PAD_Y_BOT}" x2="${SVG_W}" y2="${PAD_Y_BOT}" stroke="#ece8df" stroke-width="1" />`;
    svg += `<g id="ge-svg-buffered"></g>`;
    svg += `<rect id="ge-svg-band" x="0" y="0" width="40" height="${SVG_H}" fill="rgba(154, 83, 100, 0.09)" />`;

    ep.segments.forEach((s, i) => {
      if (i === 0) return;
      const bx = xOf(s.startFrame).toFixed(1);
      svg += `<line x1="${bx}" y1="0" x2="${bx}" y2="${SVG_H}" stroke="#c2bbb0" stroke-width="1" stroke-dasharray="2.5 2.5" />`;
    });

    const leftPts = buildPolylinePoints(ep.grippers.left);
    if (ep.grippers.bimanual && ep.grippers.right) {
      const rightPts = buildPolylinePoints(ep.grippers.right);
      svg += `<polyline fill="none" stroke="#9a5364" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" points="${rightPts}" opacity="0.92" />`;
    }
    svg += `<polyline fill="none" stroke="#5b7a62" stroke-width="2" stroke-linejoin="round" stroke-linecap="round" points="${leftPts}" />`;

    ep.segments.forEach((s, i) => {
      if (i === 0) return;
      const bx = xOf(s.startFrame);
      const yl = yOf(sampleCurveAtFrame(ep.grippers.left, s.startFrame, T));
      svg += `<circle cx="${bx.toFixed(1)}" cy="${yl.toFixed(1)}" r="2.4" fill="#ffffff" stroke="#5b7a62" stroke-width="1.3" />`;
      if (ep.grippers.bimanual && ep.grippers.right) {
        const yr = yOf(sampleCurveAtFrame(ep.grippers.right, s.startFrame, T));
        svg += `<circle cx="${bx.toFixed(1)}" cy="${yr.toFixed(1)}" r="2.2" fill="#ffffff" stroke="#9a5364" stroke-width="1.2" />`;
      }
    });

    svg += `<line id="ge-svg-hoverline" x1="0" y1="2" x2="0" y2="${SVG_H - 2}" stroke="#6e675e" stroke-width="1.15" stroke-dasharray="2.5 2.5" opacity="0" />`;
    svg += `<line id="ge-svg-playline" x1="0" y1="2" x2="0" y2="${SVG_H - 2}" stroke="#151513" stroke-width="1.6" opacity="0.86" />`;
    svg += `<circle id="ge-svg-playdot" cx="0" cy="4.5" r="3.2" fill="#151513" />`;

    gripSvg.innerHTML = svg;
    svgActiveBand = document.getElementById("ge-svg-band");
    svgBufferedGroup = document.getElementById("ge-svg-buffered");
    svgHoverLine = document.getElementById("ge-svg-hoverline");
    svgPlayLine = document.getElementById("ge-svg-playline");
    svgPlayDot = document.getElementById("ge-svg-playdot");
  };

  const updateActiveSegProgress = (fracTotal) => {
    if (!segTrack) return;
    const seg = currentEp.segments[currentSegIdx];
    const btn = segTrack.children[currentSegIdx];
    if (!seg || !btn) return;
    const T = Math.max(1, currentEp.totalFrames);
    const sFrac = seg.startFrame / T;
    const eFrac = seg.endFrame / T;
    const local = eFrac > sFrac ? Math.max(0, Math.min(1, (fracTotal - sFrac) / (eFrac - sFrac))) : 0;
    btn.style.setProperty("--ge-seg-prog", `${(local * 100).toFixed(1)}%`);
  };

  const updatePlayheadVisual = (frame, exactFrac = null) => {
    const T = Math.max(1, currentEp.totalFrames);
    const frac = exactFrac !== null ? Math.max(0, Math.min(1, exactFrac)) : frame / T;
    const xPlay = (frac * SVG_W).toFixed(1);
    if (svgPlayLine) {
      svgPlayLine.setAttribute("x1", xPlay);
      svgPlayLine.setAttribute("x2", xPlay);
    }
    if (svgPlayDot) {
      svgPlayDot.setAttribute("cx", xPlay);
    }
    updateActiveSegProgress(frac);

    if (frameReadout && frame !== lastReadoutFrame) {
      lastReadoutFrame = frame;
      const tReal = (frame / currentEp.fps).toFixed(1);
      frameReadout.textContent = `Frame ${frame.toLocaleString()} \u00b7 ${tReal} / ${currentEp.durationSec.toFixed(1)} s`;
    }
    if (gripSvg) {
      gripSvg.setAttribute("aria-valuemin", "0");
      gripSvg.setAttribute("aria-valuemax", String(currentEp.totalFrames - 1));
      gripSvg.setAttribute("aria-valuenow", String(frame));
    }
  };

  const renderSegmentCards = (segIdx, pulse) => {
    const ep = currentEp;
    const seg = ep.segments[segIdx];
    if (!seg) return;
    currentSegIdx = segIdx;

    if (segTrack) {
      Array.from(segTrack.children).forEach((el, i) => {
        const active = i === segIdx;
        el.classList.toggle("is-active", active);
        el.setAttribute("aria-selected", active ? "true" : "false");
        if (!active) el.style.removeProperty("--ge-seg-prog");
      });
    }

    if (svgActiveBand) {
      const T = Math.max(1, ep.totalFrames);
      const xStart = (seg.startFrame / T) * SVG_W;
      const xEnd = (seg.endFrame / T) * SVG_W;
      svgActiveBand.setAttribute("x", xStart.toFixed(1));
      svgActiveBand.setAttribute("width", Math.max(2, xEnd - xStart).toFixed(1));
    }

    if (stepCounter) stepCounter.textContent = `Step ${segIdx + 1} / ${ep.segments.length}`;
    if (intervalEl) {
      const dur = Math.max(0.1, seg.endSec - seg.startSec).toFixed(1);
      intervalEl.textContent = `[${seg.startFrame}, ${seg.endFrame}) \u00b7 ${seg.startSec.toFixed(1)}\u2013${seg.endSec.toFixed(1)} s (${dur} s)`;
    }

    // Deduplicated semantic pills: avoid repeating "Idle | Idle | Idle Interval"
    if (seg.type === "action") {
      if (skillPill) {
        skillPill.hidden = false;
        skillPill.textContent = `Skill: ${seg.skill || seg.shortLabel}`;
        skillPill.className = "ge-pill ge-pill--skill";
      }
      if (armPill) {
        armPill.hidden = false;
        armPill.textContent = seg.arm;
      }
      if (outPill) {
        outPill.hidden = false;
        if (seg.outcome === "success") {
          outPill.textContent = "Outcome: Success \u2713";
          outPill.className = "ge-pill ge-pill--out";
        } else if (seg.outcome === "slip") {
          outPill.textContent = "Outcome: Grasp Slip \u21ba";
          outPill.className = "ge-pill ge-pill--warn";
        } else {
          outPill.textContent = seg.outcome || "Active";
          outPill.className = "ge-pill ge-pill--out-muted";
        }
      }
    } else if (seg.type === "transition") {
      if (skillPill) {
        skillPill.hidden = false;
        skillPill.textContent = "Transition";
        skillPill.className = "ge-pill ge-pill--nonactive";
      }
      if (armPill) {
        armPill.hidden = false;
        armPill.textContent = "Reposition";
      }
      if (outPill) outPill.hidden = true;
    } else {
      if (skillPill) {
        skillPill.hidden = false;
        skillPill.textContent = "Idle Interval";
        skillPill.className = "ge-pill ge-pill--nonactive";
      }
      if (armPill) armPill.hidden = true;
      if (outPill) outPill.hidden = true;
    }

    if (memEl) {
      if (seg.mem) {
        memEl.textContent = `"${seg.mem}"`;
        memEl.classList.remove("is-empty");
      } else {
        memEl.textContent = "Empty: no active manipulation step completed yet.";
        memEl.classList.add("is-empty");
      }
    }
    if (memNote) {
      if (seg.memRetained) {
        memNote.textContent = seg.type === "idle" ? "Retained while idle" : "Retained across transition";
        memNote.classList.add("is-retained");
      } else {
        memNote.textContent = "Last completed active step";
        memNote.classList.remove("is-retained");
      }
    }
    if (scnEl) scnEl.textContent = `"${seg.scn}"`;
    if (subEl) subEl.textContent = `"${seg.sub}"`;
    if (capEl) capEl.textContent = seg.cap;

    if (loopStep) syncLoopUi();

    if (pulse && inspectEl) {
      inspectEl.classList.remove("is-switching");
      void inspectEl.offsetWidth;
      inspectEl.classList.add("is-switching");
    }
  };

  const syncFromFrame = (frame, pulse, exactFrac = null) => {
    updatePlayheadVisual(frame, exactFrac);
    if (performance.now() < lockedSegUntil) return;
    const resolvedIdx = findSegmentIdx(frame);
    if (resolvedIdx !== currentSegIdx) {
      renderSegmentCards(resolvedIdx, pulse);
      updateActiveSegProgress(exactFrac !== null ? exactFrac : frame / Math.max(1, currentEp.totalFrames));
    }
  };

  const stopRafLoop = () => {
    if (rafId !== null) {
      cancelAnimationFrame(rafId);
      rafId = null;
    }
  };

  const startRafLoop = (entry) => {
    if (rafId !== null || !entry) return;
    const tick = () => {
      const active = getActiveEntry();
      if (!active || active !== entry) {
        rafId = null;
        return;
      }
      const v = entry.video;
      if (!isScrubbing) {
        const dur = getEntryDuration(entry, currentEp);
        let t = v.currentTime;

        // Optional segment loop: seamlessly wrap inside active segment
        if (loopStep && !v.paused && performance.now() >= lockedSegUntil) {
          const seg = currentEp.segments[currentSegIdx];
          if (seg) {
            const endSec = videoTimeFromFrame(seg.endFrame, entry, currentEp);
            const startSec = segmentSeekTime(seg, currentSegIdx, entry, currentEp);
            if (t >= endSec - 0.04 || t < startSec - 0.25) {
              lockedSegUntil = performance.now() + 140;
              v.currentTime = startSec;
              t = startSec;
            }
          }
        }

        const frac = Math.max(0, Math.min(1, t / Math.max(0.01, dur)));
        syncFromFrame(frameFromVideoTime(t, entry, currentEp), true, frac);
      }

      if (!v.paused && !v.ended) {
        rafId = requestAnimationFrame(tick);
      } else {
        rafId = null;
      }
    };
    rafId = requestAnimationFrame(tick);
  };

  const applyTimeToEntry = (entry, targetTime) => {
    if (!entry || entry.errored) return;
    const v = entry.video;
    if (v.readyState >= 1) {
      entry.pendingSeekTime = null;
      v.currentTime = targetTime;
    } else {
      entry.pendingSeekTime = targetTime;
    }
  };

  const ensureVideoEntry = (ep, preloadMode = "auto") => {
    if (!posterPreloaded.has(ep.poster)) {
      posterPreloaded.add(ep.poster);
      const img = new Image();
      img.src = ep.poster;
    }

    const existing = videoPool.get(ep.id);
    if (existing) {
      if (preloadMode === "auto" && existing.video.preload !== "auto") {
        existing.video.preload = "auto";
      }
      return existing;
    }

    const v = document.createElement("video");
    v.className = "ge-video";
    v.playsInline = true;
    v.muted = true;
    v.loop = true;
    v.preload = preloadMode;
    v.setAttribute("playsinline", "");
    v.setAttribute("muted", "");

    const entry = {
      ep,
      video: v,
      hasFrame: false,
      errored: false,
      pendingSeekTime: null,
    };
    videoPool.set(ep.id, entry);
    videoPoolEl.appendChild(v);

    const isActive = () => currentEp.id === ep.id;

    v.addEventListener("loadedmetadata", () => {
      if (entry.pendingSeekTime !== null) {
        const target = entry.pendingSeekTime;
        entry.pendingSeekTime = null;
        v.currentTime = target;
      }
      if (isActive()) {
        applyPlaybackRate(entry);
        updateBufferedBar(entry);
      }
    });

    const onFrameReady = () => {
      entry.hasFrame = true;
      entry.errored = false;
      v.classList.add("is-ready");
      if (isActive()) {
        if (videoWrap) videoWrap.classList.remove("is-errored");
        hideBufferPill();
        updateBufferedBar(entry);
      }
    };
    v.addEventListener("loadeddata", onFrameReady);
    v.addEventListener("canplay", onFrameReady);

    v.addEventListener("progress", () => {
      if (isActive()) updateBufferedBar(entry);
    });

    v.addEventListener("waiting", () => {
      if (isActive() && !v.paused && !entry.errored) {
        showBufferPill("Buffering\u2026");
      }
    });

    v.addEventListener("playing", () => {
      if (isActive()) hideBufferPill();
    });

    v.addEventListener("seeked", () => {
      if (isActive()) {
        hideBufferPill();
        if (isScrubbing && pendingDragTime !== null && Math.abs(v.currentTime - pendingDragTime) > 0.04) {
          const nextT = pendingDragTime;
          pendingDragTime = null;
          v.currentTime = nextT;
        }
      }
    });

    v.addEventListener("play", () => {
      if (!isActive()) {
        v.pause();
        return;
      }
      applyPlaybackRate(entry);
      syncPlayUi(true);
      if (v.readyState < 3) showBufferPill("Loading video\u2026");
      startRafLoop(entry);
    });

    v.addEventListener("pause", () => {
      if (!isActive()) return;
      syncPlayUi(false);
      stopRafLoop();
      if (!entry.errored) hideBufferPill();
    });

    v.addEventListener("timeupdate", () => {
      if (!isActive() || isScrubbing || !v.paused) return;
      const dur = getEntryDuration(entry, ep);
      const frac = Math.max(0, Math.min(1, v.currentTime / Math.max(0.01, dur)));
      syncFromFrame(frameFromVideoTime(v.currentTime, entry, ep), false, frac);
    });

    v.addEventListener("error", () => {
      entry.errored = true;
      v.classList.remove("is-ready");
      if (isActive()) {
        syncPlayUi(false);
        stopRafLoop();
        if (videoWrap) videoWrap.classList.add("is-errored");
        showBufferPill("Video unavailable \u00b7 Inspect segments below", {
          immediate: true,
          isError: true,
        });
      }
    });

    v.src = ep.video;
    return entry;
  };

  const playActive = () => {
    const entry = ensureVideoEntry(currentEp, "auto");
    entry.video.classList.add("is-active");
    if (entry.errored) return;
    applyPlaybackRate(entry);
    if (entry.video.readyState < 3) showBufferPill("Loading video\u2026");
    entry.video.play().catch(() => {
      syncPlayUi(false);
      hideBufferPill();
    });
  };

  const pauseAllVideos = () => {
    videoPool.forEach((entry) => {
      if (!entry.video.paused) entry.video.pause();
    });
  };

  const seekToSegment = (idx) => {
    const clampedIdx = Math.max(0, Math.min(currentEp.segments.length - 1, idx));
    const seg = currentEp.segments[clampedIdx];
    const entry = ensureVideoEntry(currentEp, "auto");
    entry.video.classList.add("is-active");
    const targetTime = segmentSeekTime(seg, clampedIdx, entry, currentEp);
    const dur = getEntryDuration(entry, currentEp);
    lockedSegUntil = performance.now() + 260;
    applyTimeToEntry(entry, targetTime);
    renderSegmentCards(clampedIdx, false);
    updatePlayheadVisual(seg.startFrame, targetTime / Math.max(0.01, dur));
  };

  const scheduleDragSeek = (entry, targetTime) => {
    if (!entry || entry.errored) return;
    pendingDragTime = targetTime;
    if (dragRafId !== null) return;
    dragRafId = requestAnimationFrame(() => {
      dragRafId = null;
      const active = getActiveEntry();
      if (!active || active !== entry || pendingDragTime === null) return;
      const v = active.video;
      if (v.readyState >= 1) {
        if (!v.seeking) {
          const nextT = pendingDragTime;
          pendingDragTime = null;
          v.currentTime = nextT;
        }
      } else {
        active.pendingSeekTime = pendingDragTime;
      }
    });
  };

  const renderTrack = () => {
    if (!segTrack) return;
    const ep = currentEp;
    const T = Math.max(1, ep.totalFrames);
    segTrack.innerHTML = "";
    ep.segments.forEach((s, idx) => {
      const pct = ((s.endFrame - s.startFrame) / T) * 100;
      const btn = document.createElement("button");
      btn.type = "button";
      const isAction = s.type === "action";
      const stateCls = !isAction ? "ge-seg-btn--nonactive" : s.outcome === "slip" ? "ge-seg-btn--slip" : "ge-seg-btn--action";
      const widthCls = pct < 4 ? " ge-seg-btn--tiny" : pct < 7.5 ? " ge-seg-btn--narrow" : "";
      btn.className = `ge-seg-btn ${stateCls}${widthCls}${idx === currentSegIdx ? " is-active" : ""}`;
      btn.style.width = `${pct.toFixed(4)}%`;
      btn.setAttribute("role", "tab");
      btn.setAttribute("aria-selected", idx === currentSegIdx ? "true" : "false");
      btn.title = `Step ${idx + 1}: ${s.shortLabel} (${s.startSec.toFixed(1)}\u2013${s.endSec.toFixed(1)} s) \u00b7 ${s.sub}`;
      const shortArm = armShort(s.arm);
      const topTxt = pct < 7.5 ? `${idx + 1}` : shortArm ? `${idx + 1} \u00b7 ${shortArm}` : `${idx + 1}`;
      const lblTxt = s.shortLabel === "Transition" && pct < 14 ? "Trans." : s.shortLabel;
      btn.innerHTML = `<span class="ge-seg-btn__top">${topTxt}</span><span class="ge-seg-btn__lbl">${lblTxt}</span>`;
      btn.addEventListener("click", () => seekToSegment(idx));
      segTrack.appendChild(btn);
    });
  };

  const loadEpisode = (epId, autoStart, { mountVideo = true } = {}) => {
    const found = episodes.find((e) => e.id === epId) || episodes[0];
    currentEp = found;
    currentSegIdx = 0;
    currentSpeed = found.defaultSpeed || 1;
    loopStep = false;
    lastReadoutFrame = -1;
    lockedSegUntil = 0;
    stopRafLoop();
    pauseAllVideos();
    hideBufferPill();

    epTabs.forEach((t) => {
      const active = t.getAttribute("data-ge-ep") === found.id;
      t.classList.toggle("is-active", active);
      t.setAttribute("aria-selected", active ? "true" : "false");
    });

    if (promptEl) promptEl.textContent = `"${found.instruction}"`;
    if (srcBadge) srcBadge.textContent = found.sourceLabel;
    if (durBadge) {
      durBadge.textContent = `${found.durationSec.toFixed(1)} s \u00b7 ${found.totalFrames.toLocaleString()} f @ ${found.fps} Hz`;
    }
    if (highlightNote) highlightNote.textContent = found.highlightNote;
    if (epRef) epRef.textContent = found.episodeRef;

    if (posterImg) {
      posterImg.src = found.poster;
      posterImg.alt = `${found.tabTitle} synchronized three-view robot preview`;
    }
    if (videoWrap) videoWrap.classList.remove("is-errored");

    if (legendEl) {
      if (found.grippers.bimanual) {
        const lName = found.grippers.leftLabel || "Left Gripper";
        const rName = found.grippers.rightLabel || "Right Gripper";
        legendEl.innerHTML =
          `<span class="ge-leg-item"><i class="ge-leg-swatch ge-leg-swatch--l"></i>${lName}</span>` +
          `<span class="ge-leg-item"><i class="ge-leg-swatch ge-leg-swatch--r"></i>${rName}</span>` +
          '<span class="ge-leg-item ge-leg-item--axis">&uparrow; Open / &downarrow; Close</span>';
      } else {
        legendEl.innerHTML =
          '<span class="ge-leg-item"><i class="ge-leg-swatch ge-leg-swatch--l"></i>Franka Gripper</span>' +
          '<span class="ge-leg-item ge-leg-item--axis">&uparrow; Open / &downarrow; Close</span>';
      }
    }

    if (timeAxis) {
      const d = found.durationSec;
      const ticks = [0, 0.25, 0.5, 0.75, 1].map((p) => `${(d * p).toFixed(1)} s`);
      timeAxis.innerHTML = ticks.map((t) => `<span>${t}</span>`).join("");
    }

    renderTrack();
    buildGripperSvgBase();
    renderSegmentCards(0, false);
    updatePlayheadVisual(0, 0);

    // Toggle active class across pooled <video> nodes
    videoPool.forEach((entry, id) => {
      entry.video.classList.toggle("is-active", id === found.id);
    });

    if (mountVideo || videoPool.has(found.id)) {
      const entry = ensureVideoEntry(found, "auto");
      entry.video.classList.add("is-active");
      applyPlaybackRate(entry);
      updateBufferedBar(entry);
      if (entry.errored) {
        if (videoWrap) videoWrap.classList.add("is-errored");
        showBufferPill("Video unavailable \u00b7 Inspect segments below", {
          immediate: true,
          isError: true,
        });
        syncPlayUi(false);
        return;
      }
      applyTimeToEntry(entry, 0);
      if (autoStart && !userPaused) {
        playActive();
      } else {
        syncPlayUi(false);
      }
    } else {
      applyPlaybackRate(null);
      syncPlayUi(false);
    }
  };

  const togglePlay = () => {
    const entry = ensureVideoEntry(currentEp, "auto");
    entry.video.classList.add("is-active");
    if (entry.errored) return;
    if (entry.video.paused) {
      userPaused = false;
      playActive();
    } else {
      userPaused = true;
      entry.video.pause();
    }
  };

  if (videoWrap) {
    videoWrap.addEventListener("click", (e) => {
      if (e.target === playOverlay || (playOverlay && playOverlay.contains(e.target))) return;
      togglePlay();
    });
  }
  if (playOverlay) playOverlay.addEventListener("click", togglePlay);
  if (playBtn) playBtn.addEventListener("click", togglePlay);

  if (loopBtn) {
    loopBtn.addEventListener("click", () => {
      loopStep = !loopStep;
      syncLoopUi();
    });
  }

  if (prevBtn) {
    prevBtn.addEventListener("click", () => {
      const nextIdx = (currentSegIdx - 1 + currentEp.segments.length) % currentEp.segments.length;
      seekToSegment(nextIdx);
    });
  }
  if (nextBtn) {
    nextBtn.addEventListener("click", () => {
      const nextIdx = (currentSegIdx + 1) % currentEp.segments.length;
      seekToSegment(nextIdx);
    });
  }

  speedBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      currentSpeed = Number(btn.getAttribute("data-ge-speed")) || 1;
      applyPlaybackRate();
    });
  });

  // Tab selection + gentle hover-intent pre-warming (140ms dwell debounce)
  epTabs.forEach((tab) => {
    const epId = tab.getAttribute("data-ge-ep");
    tab.addEventListener("click", () => {
      if (hoverPreloadTimer) {
        clearTimeout(hoverPreloadTimer);
        hoverPreloadTimer = null;
      }
      userPaused = false;
      loadEpisode(epId, true, { mountVideo: true });
    });

    const schedulePrewarm = () => {
      if (!inspectorNearView || epId === currentEp.id || videoPool.has(epId)) return;
      if (hoverPreloadTimer) clearTimeout(hoverPreloadTimer);
      hoverPreloadTimer = setTimeout(() => {
        const ep = episodes.find((e) => e.id === epId);
        if (ep) ensureVideoEntry(ep, "auto");
      }, 140);
    };
    tab.addEventListener("pointerenter", schedulePrewarm);
    tab.addEventListener("focus", schedulePrewarm);
    tab.addEventListener("pointerleave", () => {
      if (hoverPreloadTimer) {
        clearTimeout(hoverPreloadTimer);
        hoverPreloadTimer = null;
      }
    });
  });

  // Keyboard shortcuts when focus is inside the grounded inspector
  root.addEventListener("keydown", (e) => {
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      seekToSegment((currentSegIdx - 1 + currentEp.segments.length) % currentEp.segments.length);
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      seekToSegment((currentSegIdx + 1) % currentEp.segments.length);
    } else if (e.key === "l" || e.key === "L") {
      e.preventDefault();
      loopStep = !loopStep;
      syncLoopUi();
    } else if (e.key === " " && (e.target === videoWrap || e.target === gripSvg || e.target === root)) {
      e.preventDefault();
      togglePlay();
    }
  });

  // Hover preview + coalesced drag scrubbing directly on the gripper waveform SVG
  if (gripSvg) {
    const inspectPointer = (clientX) => {
      const rect = gripSvg.getBoundingClientRect();
      if (!rect.width) return null;
      const relX = Math.max(0, Math.min(rect.width, clientX - rect.left));
      const frac = Math.max(0, Math.min(0.999, relX / rect.width));
      const frame = Math.min(currentEp.totalFrames - 1, Math.round(frac * (currentEp.totalFrames - 1)));
      const segIdx = findSegmentIdx(frame);
      const seg = currentEp.segments[segIdx];
      return { rect, relX, frac, frame, segIdx, seg };
    };

    const showHoverIndicator = (info) => {
      if (!info) return;
      if (svgHoverLine) {
        const hx = (info.frac * SVG_W).toFixed(1);
        svgHoverLine.setAttribute("x1", hx);
        svgHoverLine.setAttribute("x2", hx);
        svgHoverLine.setAttribute("opacity", "0.72");
      }
      if (scrubTip && info.seg) {
        const tReal = (info.frame / currentEp.fps).toFixed(1);
        scrubTip.textContent = `Step ${info.segIdx + 1} \u00b7 ${info.seg.shortLabel} \u00b7 ${tReal} s`;
        const clampedX = Math.max(70, Math.min(info.rect.width - 70, info.relX));
        scrubTip.style.left = `${clampedX.toFixed(0)}px`;
        scrubTip.hidden = false;
      }
    };

    const hideHoverIndicator = () => {
      if (svgHoverLine) svgHoverLine.setAttribute("opacity", "0");
      if (scrubTip) scrubTip.hidden = true;
    };

    const applyScrubInfo = (info, isFinal) => {
      if (!info) return;
      const entry = ensureVideoEntry(currentEp, "auto");
      entry.video.classList.add("is-active");
      const dur = getEntryDuration(entry, currentEp);
      const targetTime = info.frac * dur;

      showHoverIndicator(info);
      updatePlayheadVisual(info.frame, info.frac);
      if (info.segIdx !== currentSegIdx) {
        renderSegmentCards(info.segIdx, false);
        updateActiveSegProgress(info.frac);
      }

      if (isFinal) {
        pendingDragTime = null;
        if (dragRafId !== null) {
          cancelAnimationFrame(dragRafId);
          dragRafId = null;
        }
        applyTimeToEntry(entry, targetTime);
      } else {
        scheduleDragSeek(entry, targetTime);
      }
    };

    gripSvg.addEventListener("pointerdown", (e) => {
      const entry = ensureVideoEntry(currentEp, "auto");
      wasPlayingBeforeScrub = !entry.video.paused;
      if (wasPlayingBeforeScrub) entry.video.pause();
      isScrubbing = true;
      lockedSegUntil = 0;
      gripSvg.setPointerCapture(e.pointerId);
      applyScrubInfo(inspectPointer(e.clientX), false);
    });

    gripSvg.addEventListener("pointermove", (e) => {
      const info = inspectPointer(e.clientX);
      if (isScrubbing) {
        applyScrubInfo(info, false);
      } else {
        showHoverIndicator(info);
      }
    });

    gripSvg.addEventListener("pointerleave", () => {
      if (!isScrubbing) hideHoverIndicator();
    });

    const endScrub = (e) => {
      if (!isScrubbing) return;
      const info = inspectPointer(e.clientX);
      isScrubbing = false;
      if (gripSvg.hasPointerCapture(e.pointerId)) {
        gripSvg.releasePointerCapture(e.pointerId);
      }
      if (info) applyScrubInfo(info, true);
      if (wasPlayingBeforeScrub && !userPaused) {
        playActive();
      }
      wasPlayingBeforeScrub = false;
    };

    gripSvg.addEventListener("pointerup", endScrub);
    gripSvg.addEventListener("pointercancel", endScrub);
  }

  // Two-stage viewport lazy loading:
  // 1) Pre-warm active video 480px before entering view (0 bytes fetched above the fold)
  // 2) Auto-play muted when in view; pause cleanly when scrolled away or tab hidden
  if ("IntersectionObserver" in window) {
    const prewarmObs = new IntersectionObserver(
      (entries) => {
        if (entries[0] && entries[0].isIntersecting) {
          inspectorNearView = true;
          const entry = ensureVideoEntry(currentEp, "auto");
          entry.video.classList.add("is-active");
          prewarmObs.disconnect();
        }
      },
      { rootMargin: "480px 0px" }
    );
    prewarmObs.observe(root);

    const playObs = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        inspectorInView = entry.isIntersecting;
        if (inspectorInView) {
          inspectorNearView = true;
          if (!userPaused && !isScrubbing && !document.hidden) {
            playActive();
          }
        } else {
          pauseAllVideos();
        }
      },
      { threshold: 0.2 }
    );
    playObs.observe(root);
  } else {
    inspectorNearView = true;
    ensureVideoEntry(currentEp, "auto").video.classList.add("is-active");
  }

  document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
      pauseAllVideos();
    } else if (inspectorInView && !userPaused && !isScrubbing) {
      playActive();
    }
  });

  // Initial poster-only mount (defers MP4 network fetch until scrolling near Section 04)
  loadEpisode(episodes[0].id, false, { mountVideo: false });
}

function initRealWorldShowcases() {
  // 1. 16-Task Zero-Shot Real-Robot Video Matrix
  const matrix = document.getElementById("zs-matrix");
  if (matrix) {
    const cells = Array.from(matrix.querySelectorAll(".zs-cell"));
    const speedBtns = Array.from(matrix.querySelectorAll("[data-zs-speed]"));
    let zsMult = 2;
    let matrixHydrated = false;
    let matrixInView = false;

    const computeRate = (cell) => {
      if (zsMult === 1) return 1.0;
      if (zsMult >= 4) return 4.0;
      const base = parseFloat(cell.getAttribute("data-vid-rate") || "1.2");
      return Math.min(3.4, Math.max(1.8, base * 1.35));
    };

    const syncMatrixRates = () => {
      cells.forEach((cell) => {
        const v = cell.querySelector("video");
        if (!v) return;
        const r = computeRate(cell);
        v.defaultPlaybackRate = r;
        v.playbackRate = r;
      });
    };

    const hydrateMatrix = () => {
      if (matrixHydrated) return;
      matrixHydrated = true;
      cells.forEach((cell, idx) => {
        const src = cell.getAttribute("data-vid-src");
        const v = cell.querySelector("video");
        if (!src || !v) return;
        const mount = () => {
          v.addEventListener(
            "loadeddata",
            () => {
              cell.classList.add("is-ready");
              const r = computeRate(cell);
              v.defaultPlaybackRate = r;
              v.playbackRate = r;
              if (matrixInView && !document.hidden) {
                v.play().catch(() => {});
              }
            },
            { once: true }
          );
          v.preload = "metadata";
          v.src = src;
        };
        if (idx < 4) mount();
        else window.setTimeout(mount, Math.floor(idx / 4) * 55);
      });
    };

    const setMatrixPlaying = (play) => {
      cells.forEach((cell) => {
        const v = cell.querySelector("video");
        if (!v || !v.getAttribute("src")) return;
        if (play) {
          const r = computeRate(cell);
          v.playbackRate = r;
          v.play().catch(() => {});
        } else if (!v.paused) {
          v.pause();
        }
      });
    };

    speedBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        zsMult = parseFloat(btn.getAttribute("data-zs-speed") || "2");
        speedBtns.forEach((b) => b.classList.toggle("is-active", b === btn));
        syncMatrixRates();
      });
    });

    if ("IntersectionObserver" in window) {
      const preObs = new IntersectionObserver(
        (entries) => {
          if (entries[0] && entries[0].isIntersecting) {
            hydrateMatrix();
            preObs.disconnect();
          }
        },
        { rootMargin: "640px 0px" }
      );
      preObs.observe(matrix);

      const visObs = new IntersectionObserver(
        (entries) => {
          const e = entries[0];
          if (!e) return;
          matrixInView = e.isIntersecting;
          if (matrixInView) {
            hydrateMatrix();
            if (!document.hidden) setMatrixPlaying(true);
          } else {
            setMatrixPlaying(false);
          }
        },
        { threshold: 0.08 }
      );
      visObs.observe(matrix);
    } else {
      matrixInView = true;
      hydrateMatrix();
    }

    document.addEventListener("visibilitychange", () => {
      if (document.hidden) setMatrixPlaying(false);
      else if (matrixInView) setMatrixPlaying(true);
    });
  }

  // 2. Memory-Based Adaptation (2 videos) & Task-Specific Fine-Tuning (3 videos)
  ["mem-showcase", "ft-showcase"].forEach((id) => {
    const group = document.getElementById(id);
    if (!group) return;
    const vids = Array.from(group.querySelectorAll("video[data-cap-vid]"));
    if (!vids.length) return;
    let hydrated = false;
    let inView = false;

    const hydrateGroup = () => {
      if (hydrated) return;
      hydrated = true;
      vids.forEach((v) => {
        const src = v.getAttribute("data-cap-vid");
        const rate = parseFloat(v.getAttribute("data-cap-rate") || "1.5");
        const card = v.parentElement;
        if (!src) return;
        v.addEventListener(
          "loadeddata",
          () => {
            if (card) card.classList.add("is-ready");
            v.defaultPlaybackRate = rate;
            v.playbackRate = rate;
            if (inView && !document.hidden) {
              v.play().catch(() => {});
            }
          },
          { once: true }
        );
        v.preload = "metadata";
        v.src = src;
      });
    };

    const setGroupPlaying = (play) => {
      vids.forEach((v) => {
        if (!v.getAttribute("src")) return;
        if (play) {
          const rate = parseFloat(v.getAttribute("data-cap-rate") || "1.5");
          v.playbackRate = rate;
          v.play().catch(() => {});
        } else if (!v.paused) {
          v.pause();
        }
      });
    };

    if ("IntersectionObserver" in window) {
      const preObs = new IntersectionObserver(
        (entries) => {
          if (entries[0] && entries[0].isIntersecting) {
            hydrateGroup();
            preObs.disconnect();
          }
        },
        { rootMargin: "640px 0px" }
      );
      preObs.observe(group);

      const visObs = new IntersectionObserver(
        (entries) => {
          const e = entries[0];
          if (!e) return;
          inView = e.isIntersecting;
          if (inView) {
            hydrateGroup();
            if (!document.hidden) setGroupPlaying(true);
          } else {
            setGroupPlaying(false);
          }
        },
        { threshold: 0.12 }
      );
      visObs.observe(group);
    } else {
      inView = true;
      hydrateGroup();
    }

    document.addEventListener("visibilitychange", () => {
      if (document.hidden) setGroupPlaying(false);
      else if (inView) setGroupPlaying(true);
    });
  });
}

function initZeroShotFilter() {
  document.querySelectorAll("[data-zfilter]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const key = btn.getAttribute("data-zfilter");
      const active = btn.classList.toggle("is-active");
      document.querySelectorAll(`[data-zrow="${key}"]`).forEach((row) => {
        row.classList.toggle("is-off", !active);
      });
    });
  });
}

function initSimulationTabs() {
  const tabs = document.querySelectorAll("[data-sim-key]");
  const panels = document.querySelectorAll(".sim-panel");
  tabs.forEach((t) => {
    t.addEventListener("click", () => {
      const id = `sp-${t.getAttribute("data-sim-key")}`;
      tabs.forEach((x) => x.classList.toggle("is-active", x === t));
      panels.forEach((p) => {
        if (p.id === id) p.removeAttribute("hidden");
        else p.setAttribute("hidden", "");
      });
    });
  });
}

function initZoomAndCopy() {
  const overlay = document.getElementById("zoom-overlay");
  const target = document.getElementById("zoom-target");
  const capEl = document.getElementById("zoom-caption");
  const closeBtn = document.getElementById("zoom-close");
  const vidCard = document.getElementById("zoom-video-card");
  const zoomVid = document.getElementById("zoom-video");
  const zvTitle = document.getElementById("zv-title");
  const zvMeta = document.getElementById("zv-meta");
  const zvPrompt = document.getElementById("zv-prompt");
  const zvSpeeds = Array.from(document.querySelectorAll("[data-zv-speed]"));

  const closeOverlay = () => {
    if (!overlay) return;
    overlay.classList.remove("is-open", "is-video-mode");
    if (zoomVid) {
      zoomVid.pause();
      zoomVid.removeAttribute("src");
      zoomVid.load();
    }
    if (vidCard) vidCard.hidden = true;
  };

  if (overlay && target) {
    zvSpeeds.forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        const r = parseFloat(btn.getAttribute("data-zv-speed") || "2");
        zvSpeeds.forEach((b) => b.classList.toggle("is-active", b === btn));
        if (zoomVid) {
          zoomVid.defaultPlaybackRate = r;
          zoomVid.playbackRate = r;
        }
      });
    });

    document.addEventListener("click", (e) => {
      const vidTrigger = e.target.closest("[data-vid-expand]");
      if (vidTrigger && vidCard && zoomVid) {
        const src = vidTrigger.getAttribute("data-vid-src");
        if (!src) return;
        const title = vidTrigger.getAttribute("data-vid-title") || "";
        const meta = vidTrigger.getAttribute("data-vid-meta") || "";
        const prompt = vidTrigger.getAttribute("data-vid-prompt") || "";

        if (zvTitle) zvTitle.innerHTML = title;
        if (zvMeta) zvMeta.innerHTML = meta;
        if (zvPrompt) {
          zvPrompt.innerHTML = prompt;
          zvPrompt.hidden = !prompt;
        }

        zvSpeeds.forEach((b) => b.classList.toggle("is-active", b.getAttribute("data-zv-speed") === "2"));
        vidCard.hidden = false;
        overlay.classList.add("is-video-mode", "is-open");

        zoomVid.src = src;
        zoomVid.defaultPlaybackRate = 2;
        zoomVid.playbackRate = 2;
        zoomVid.play().catch(() => {});
        return;
      }

      const el = e.target.closest("[data-zoom]");
      if (!el) return;
      const img = el.querySelector("img");
      if (!img || !img.getAttribute("src")) return;
      if (vidCard) vidCard.hidden = true;
      overlay.classList.remove("is-video-mode");
      target.src = img.src;
      target.alt = img.alt || "";
      const fig = el.closest(".m-figure");
      const cap = fig ? fig.querySelector(".m-caption") : null;
      if (capEl) capEl.textContent = cap ? cap.textContent.trim() : (img.alt || "");
      overlay.classList.add("is-open");
    });

    overlay.addEventListener("click", (e) => {
      if (vidCard && !vidCard.hidden && vidCard.contains(e.target)) return;
      if (e.target === capEl && window.getSelection && window.getSelection().toString()) return;
      closeOverlay();
    });
    if (closeBtn) {
      closeBtn.addEventListener("click", closeOverlay);
    }
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeOverlay();
    });
  }

  const copyBtn = document.getElementById("copy-bib");
  const bibSrc = document.getElementById("bib-source");
  if (copyBtn && bibSrc) {
    copyBtn.addEventListener("click", async () => {
      const text = bibSrc.textContent.trim();
      let copied = false;
      try {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          await navigator.clipboard.writeText(text);
          copied = true;
        }
      } catch (_) {}
      if (!copied) {
        try {
          const ta = document.createElement("textarea");
          ta.value = text;
          ta.setAttribute("readonly", "");
          ta.style.position = "fixed";
          ta.style.opacity = "0";
          document.body.appendChild(ta);
          ta.select();
          copied = document.execCommand("copy");
          document.body.removeChild(ta);
        } catch (_) {}
      }
      copyBtn.textContent = copied ? "Copied" : "Error";
      setTimeout(() => {
        copyBtn.textContent = "Copy BibTeX";
      }, 1600);
    });
  }
}

/* ==========================================================================
   Paper-Aligned Mixture-of-Transformers Interactive Diagram (Figure 6)
   ========================================================================== */

const ARCH_STAGE_NOTES = {
  auto:
    "<strong>Unified Mixture-of-Transformers (MoT):</strong> Conditioned on visual history, optional human demos, task specification, and multi-view observations, Qwen3.5-4B models text reasoning, future images, and discrete actions in one causal stream while an 825M expert decodes continuous actions from visible full-attention K/V states.",
  "0":
    "<strong>1. Context Prefix (<em>X<sub>t</sub></em>):</strong> Chronological head-camera history (&le;32 frames) and optional human demonstrations are encoded via the VLM video pipeline alongside task specification (prediction targets, &lt;Joint/EEF&gt; &middot; &lt;IDM|FDM&gt;, instruction), multi-camera views, and state <em>q<sub>t</sub></em>.",
  "1":
    "<strong>2. Text Reasoning (<em>R<sub>t</sub> = [M<sub>t</sub>; C<sub>t</sub>; S<sub>t</sub>]</em>):</strong> Qwen3.5-4B autoregressively generates completed subtask <em>Memory</em>, present-tense <em>Scene Caption</em>, and immediate verb-first <em>Subtask</em> to summarize long history into an explicit semantic state.",
  "2":
    "<strong>3. Bidirectional Visual Reasoning (IDM &harr; FDM):</strong> Discrete IBQ future images at <em>t + H</em> and FAST discrete action tokens share the VLM vocabulary, interleaved 1:1 in future-first (IDM: imagine, then act) and action-first (FDM: act, then anticipate) orders.",
  "3":
    "<strong>4. Flow-Matching Action Expert (825M):</strong> Matching Qwen3.5's 3:1 Gated DeltaNet / Full-Attention geometry, the lightweight decoder reads visible VLM K/V at full-attention layers and integrates Euler steps (&tau;: 1 &rarr; 0) from Gaussian noise to continuous actions.",
};

function initArchitectureBlueprint() {
  const root = document.getElementById("arch-clean");
  if (!root) return;

  const stepBtns = Array.from(root.querySelectorAll("[data-acad-step]"));
  const jumpBlocks = Array.from(root.querySelectorAll("[data-acad-jump]"));
  const readout = document.getElementById("arch-readout");

  const gPrefix = document.getElementById("acad-g-prefix");
  const gPredShell = document.getElementById("acad-g-pred-shell");
  const gVlm = document.getElementById("acad-g-vlm");
  const gText = document.getElementById("acad-g-text");
  const gVis = document.getElementById("acad-g-vis");
  const gExpert = document.getElementById("acad-g-expert");
  const seqPre = document.getElementById("acad-seq-pre");
  const seqPred = document.getElementById("acad-seq-pred");

  const vlmDelta = document.getElementById("acad-vlm-delta");
  const vlmAttn = document.getElementById("acad-full-attn");
  const expDelta = document.getElementById("acad-exp-delta");
  const expAttn = document.getElementById("acad-exp-attn");

  const tokMem = document.getElementById("acad-tok-mem");
  const tokScn = document.getElementById("acad-tok-scn");
  const tokSub = document.getElementById("acad-tok-sub");
  const subIdm = document.getElementById("acad-sub-idm");
  const subFdm = document.getElementById("acad-sub-fdm");
  const gNoise = document.getElementById("acad-noise-in");
  const actOut = document.getElementById("acad-actions-out");
  const pulse = document.getElementById("acad-pulse");

  if (!gPrefix || !gVlm || !gExpert || !pulse) return;

  const allBlocks = [gPrefix, gPredShell, gVlm, gText, gVis, gExpert, seqPre, seqPred].filter(Boolean);
  const allLayers = [vlmDelta, vlmAttn, expDelta, expAttn].filter(Boolean);
  const allToks = [tokMem, tokScn, tokSub, subIdm, subFdm, gNoise, actOut].filter(Boolean);

  let mode = "auto";
  let stageStart = performance.now();
  let lastStage = -1;
  const STAGE_MS = 2500;

  const selectMode = (nextMode) => {
    mode = nextMode;
    stageStart = performance.now();
    lastStage = -1;
    stepBtns.forEach((b) => {
      b.classList.toggle("is-active", b.getAttribute("data-acad-step") === mode);
      if (mode !== "auto") b.classList.remove("is-stage-current");
    });
    if (readout) {
      readout.innerHTML = `<span>${ARCH_STAGE_NOTES[mode] || ARCH_STAGE_NOTES.auto}</span>`;
    }
  };

  stepBtns.forEach((btn) => {
    btn.addEventListener("click", () => selectMode(btn.getAttribute("data-acad-step") || "auto"));
  });

  jumpBlocks.forEach((blk) => {
    blk.addEventListener("click", () => {
      const target = blk.getAttribute("data-acad-jump");
      if (!target) return;
      selectMode(mode === target ? "auto" : target);
    });
  });

  const easeOutCubic = (t) => 1 - Math.pow(1 - Math.max(0, Math.min(1, t)), 3);

  const setPulse = (x, y, op) => {
    pulse.setAttribute("transform", `translate(${x.toFixed(1)}, ${y.toFixed(1)})`);
    pulse.setAttribute("opacity", Math.max(0, Math.min(1, op)).toFixed(2));
  };

  const applyStageClasses = (stage) => {
    allBlocks.forEach((el) => el.classList.remove("acad-dim", "acad-active-glow"));

    if (mode === "auto") {
      stepBtns.forEach((b) => {
        b.classList.toggle("is-stage-current", b.getAttribute("data-acad-step") === String(stage));
      });
    }

    if (stage === 0) {
      gPrefix.classList.add("acad-active-glow");
      if (seqPre) seqPre.classList.add("acad-active-glow");
      if (gPredShell) gPredShell.classList.add("acad-dim");
      if (seqPred) seqPred.classList.add("acad-dim");
      gExpert.classList.add("acad-dim");
    } else if (stage === 1) {
      if (gText) gText.classList.add("acad-active-glow");
      if (seqPred) seqPred.classList.add("acad-active-glow");
      if (gVis) gVis.classList.add("acad-dim");
      gExpert.classList.add("acad-dim");
    } else if (stage === 2) {
      if (gVis) gVis.classList.add("acad-active-glow");
      if (seqPred) seqPred.classList.add("acad-active-glow");
      gExpert.classList.add("acad-dim");
    } else {
      gExpert.classList.add("acad-active-glow");
      if (gPredShell) gPredShell.classList.add("acad-dim");
    }
  };

  const tick = (now) => {
    const elapsed = now - stageStart;
    const stage = mode === "auto" ? Math.floor(elapsed / STAGE_MS) % 4 : Number(mode);
    const u = (elapsed % STAGE_MS) / STAGE_MS;

    if (stage !== lastStage) {
      lastStage = stage;
      applyStageClasses(stage);
    }

    allLayers.forEach((el) => el.classList.remove("acad-layer-hit"));
    allToks.forEach((el) => el.classList.remove("acad-tok-pop"));

    if (stage === 0) {
      // 1. Context Prefix -> Sequence Prefix -> Qwen-3.5 VLM
      if (u < 0.35) {
        const p = easeOutCubic(u / 0.35);
        setPulse(214, 206 + 26 * p, u < 0.08 ? u / 0.08 : 1);
      } else if (u < 0.68) {
        const p = easeOutCubic((u - 0.35) / 0.33);
        setPulse(274, 270 + 18 * p, 1);
        if (vlmAttn) vlmAttn.classList.add("acad-layer-hit");
      } else {
        if (vlmAttn) vlmAttn.classList.add("acad-layer-hit");
        if (vlmDelta) vlmDelta.classList.add("acad-layer-hit");
        setPulse(274, 288, 0);
      }
    } else if (stage === 1) {
      // 2. VLM -> Sequence -> Ordered Text Reasoning (Memory -> Scene Caption -> Subtask)
      if (vlmAttn) vlmAttn.classList.add("acad-layer-hit");
      if (u < 0.22) {
        const p = easeOutCubic(u / 0.22);
        setPulse(572, 234 - 26 * p, 1 - 0.3 * p);
      } else {
        setPulse(572, 208, 0);
      }
      if (u >= 0.2 && u < 0.48) tokMem && tokMem.classList.add("acad-tok-pop");
      if (u >= 0.48 && u < 0.74) tokScn && tokScn.classList.add("acad-tok-pop");
      if (u >= 0.74) tokSub && tokSub.classList.add("acad-tok-pop");
    } else if (stage === 2) {
      // 3. Visual Reasoning: IDM (future-first) & FDM (action-first)
      if (vlmAttn) vlmAttn.classList.add("acad-layer-hit");
      if (u < 0.5) {
        subIdm && subIdm.classList.add("acad-tok-pop");
        if (u < 0.24) {
          const p = easeOutCubic(u / 0.24);
          setPulse(636, 74 + 16 * p, 1 - 0.3 * p);
        } else {
          setPulse(636, 90, 0);
        }
      } else {
        subFdm && subFdm.classList.add("acad-tok-pop");
        if (u < 0.74) {
          const p = easeOutCubic((u - 0.5) / 0.24);
          setPulse(860, 74 + 16 * p, 1 - 0.3 * p);
        } else {
          setPulse(860, 90, 0);
        }
      }
    } else {
      // 4. Action Expert: Full-Attention K/V bridge -> Noise to Actions
      if (vlmAttn) vlmAttn.classList.add("acad-layer-hit");
      if (u < 0.38) {
        const p = easeOutCubic(u / 0.38);
        setPulse(772 + 52 * p, 310.5, u < 0.08 ? u / 0.08 : 1);
        if (u > 0.25 && expAttn) expAttn.classList.add("acad-layer-hit");
      } else if (u < 0.68) {
        if (expAttn) expAttn.classList.add("acad-layer-hit");
        if (expDelta) expDelta.classList.add("acad-layer-hit");
        if (gNoise) gNoise.classList.add("acad-tok-pop");
        const p = easeOutCubic((u - 0.38) / 0.3);
        setPulse(898, 296 - 26 * p, 1);
      } else {
        if (expAttn) expAttn.classList.add("acad-layer-hit");
        if (actOut) actOut.classList.add("acad-tok-pop");
        const p = easeOutCubic((u - 0.68) / 0.32);
        setPulse(881 + 20 * p, 253, 1 - p);
      }
    }

    requestAnimationFrame(tick);
  };

  requestAnimationFrame(tick);
}

/* ==========================================================================
   Figure 10 — Paper-Aligned Interactive Attention Masking Board
   ========================================================================== */

const ATTN_PALETTE = {
  ctx: { fill: "#f7f1cf", stroke: "#b7b0a2" },
  txt: { fill: "#eadcc9", stroke: "#b7b0a2" },
  fast: { fill: "#dbc5b5", stroke: "#b7b0a2" },
  img: { fill: "#f4dde0", stroke: "#b7b0a2" },
  act: { fill: "#eac6a3", stroke: "#b7b0a2" },
};

const ATTN_DEFAULT_NOTE =
  "<strong>Full-attention layers shown</strong> (expert state token omitted) &middot; Hover any query block to inspect its visible K/V connections, or toggle optional stages in <em>Inference</em>.";

const ATTN_NOTES = {
  "fdm:ctx":
    "<strong>FDM &middot; Context prefix:</strong> Causal self-attention across execution history (&le;32 frames), task specification, synchronized step-<em>t</em> views, and state.",
  "fdm:txt":
    "<strong>FDM &middot; Text reasoning:</strong> Autoregressively attends to Context prefix and preceding reasoning tokens (Memory &rarr; Scene Caption &rarr; Subtask).",
  "fdm:fast":
    "<strong>FDM &middot; FAST tokens:</strong> Discrete action tokens precede future images in action-first training, attending causally to Context, Text reasoning, and prior FAST tokens.",
  "fdm:img":
    "<strong>FDM &middot; Image tokens:</strong> Predict future visual states at <em>t + H</em> conditioned causally on Context, Text reasoning, and preceding FAST action tokens.",
  "fdm:act":
    "<strong>FDM &middot; Action embeddings:</strong> Restricted to VLM tokens before the discrete action-start marker (<strong>Context + Text</strong>) with bidirectional chunk attention; teacher-forced FAST &amp; future Images (<strong>&times;</strong>) are excluded.",
  "idm:ctx":
    "<strong>IDM &middot; Context prefix:</strong> Causal self-attention across execution history (&le;32 frames), task specification, synchronized step-<em>t</em> views, and state.",
  "idm:txt":
    "<strong>IDM &middot; Text reasoning:</strong> Autoregressively attends to Context prefix and preceding reasoning tokens before envisioning target future frames.",
  "idm:img":
    "<strong>IDM &middot; Image tokens:</strong> Placed <em>before</em> actions in future-first training, predicting target visual states at <em>t + H</em> from Context and Text reasoning.",
  "idm:fast":
    "<strong>IDM &middot; FAST tokens:</strong> Inverse-dynamics discrete action tokens attend causally to Context, Text reasoning, and preceding teacher-forced future-image tokens.",
  "idm:act":
    "<strong>IDM &middot; Action embeddings:</strong> Future-image tokens precede the action marker and remain <strong>visible</strong> to guide flow denoising; only teacher-forced FAST tokens (<strong>&times;</strong>) are excluded.",
  "inf:ctx":
    "<strong>Inference &middot; Context prefix:</strong> Prefilled once and cached in K/V memory across autoregressive decoding and Euler ODE integration.",
  "inf:txt":
    "<strong>Inference &middot; Text Reasoning (optional):</strong> Generated before action decoding when task-level disambiguation or multi-step tracking is enabled; omitted in direct 128.6 ms control.",
  "inf:img":
    "<strong>Inference &middot; Image tokens (optional):</strong> Decoded before the action expert in future-first (IDM) mode; omitted by default at real-robot deployment to minimize latency.",
};

function initAttentionMaskBoard() {
  const board = document.getElementById("attn-mask-board");
  if (!board) return;

  const svgFdm = document.getElementById("attn-svg-fdm");
  const svgIdm = document.getElementById("attn-svg-idm");
  const svgInf = document.getElementById("attn-svg-inf");
  const readout = document.getElementById("attn-readout");
  const optBtns = Array.from(board.querySelectorAll("[data-attn-opt]"));

  const state = { text: true, images: true };
  const NS = "http://www.w3.org/2000/svg";

  const el = (tag, attrs = {}) => {
    const node = document.createElementNS(NS, tag);
    for (const [k, v] of Object.entries(attrs)) {
      node.setAttribute(k, String(v));
    }
    return node;
  };

  const getInfActNote = () => {
    if (state.text && state.images) {
      return "<strong>Inference &middot; Action embeddings:</strong> Reads cached VLM K/V (<strong>Context + Text + Images</strong>) across Euler steps (&tau;: 1 &rarr; 0) with bidirectional chunk attention, matching IDM training.";
    }
    if (state.text && !state.images) {
      return "<strong>Inference &middot; Action embeddings (Default w/ Text &middot; 764.5 ms):</strong> Future images omitted; reads cached <strong>Context + Text</strong> K/V across Euler steps, matching FDM training.";
    }
    if (!state.text && state.images) {
      return "<strong>Inference &middot; Action embeddings (Visual Foresight):</strong> Text omitted; conditions continuous flow denoising on cached <strong>Context + Future Image</strong> K/V.";
    }
    return "<strong>Inference &middot; Action embeddings (Direct &middot; 128.6 ms):</strong> Both optional stages omitted; denoises continuous actions immediately from <strong>Context prefix</strong> K/V alone.";
  };

  const renderMatrix = (svg, panelKey, blocks, cfg) => {
    if (!svg) return;
    while (svg.firstChild) svg.removeChild(svg.firstChild);

    const { X0, Y0, P, viewW } = cfg;
    let cursor = 0;
    blocks.forEach((b) => {
      b.start = cursor;
      cursor += b.count;
    });
    const totalN = cursor;
    const tokBlock = [];
    blocks.forEach((b) => {
      for (let i = 0; i < b.count; i += 1) tokBlock.push(b);
    });

    const rowsLayer = el("g");
    const divLayer = el("g", { "pointer-events": "none" });
    const outlineLayer = el("g", { "pointer-events": "none" });
    const colsLayer = el("g");

    const colLabelNodes = new Map();

    blocks.forEach((b) => {
      const gRow = el("g", { class: "attn-row-group", "data-block": b.key });
      const pal = ATTN_PALETTE[b.key];

      // Left row label (2 or 3 centered/right-aligned lines matching paper)
      const midY = Y0 + (b.start + b.count / 2) * P;
      const lines = b.rowLines || [];
      const lineStep = 10.6;
      const startY = midY - ((lines.length - 1) * lineStep) / 2 + 3.2;
      lines.forEach((lineTxt, li) => {
        const isOpt = lineTxt.startsWith("(");
        const tLine = el("text", {
          x: X0 - 8,
          y: startY + li * lineStep,
          "text-anchor": "end",
          "font-family": "Newsreader, Literata, Georgia, serif",
          "font-size": isOpt ? "9.2" : "10.2",
          fill: isOpt ? "#5d5850" : "#1f1d19",
        });
        tLine.textContent = lineTxt;
        gRow.appendChild(tLine);
      });

      // Matrix cells for rows in block b
      for (let r = b.start; r < b.start + b.count; r += 1) {
        for (let c = 0; c < totalN; c += 1) {
          const cb = tokBlock[c];
          const cx = X0 + c * P + 0.7;
          const cy = Y0 + r * P + 0.7;
          const cw = P - 1.4;

          let stateCell = "empty";
          if (b.isVlm) {
            if (cb.isVlm && c <= r) stateCell = "vis";
          } else if (!cb.isVlm) {
            stateCell = "vis";
          } else if (cb.excludedFromExpert) {
            stateCell = "ex";
          } else {
            stateCell = "vis";
          }

          if (stateCell === "vis") {
            gRow.appendChild(
              el("rect", {
                x: cx,
                y: cy,
                width: cw,
                height: cw,
                rx: 0.8,
                fill: pal.fill,
                stroke: pal.stroke,
                "stroke-width": 0.75,
              })
            );
          } else if (stateCell === "ex") {
            gRow.appendChild(
              el("rect", {
                class: "attn-ex-rect",
                x: cx,
                y: cy,
                width: cw,
                height: cw,
                rx: 0.8,
                fill: "#fcfbf8",
                stroke: "#c8c2b6",
                "stroke-width": 0.75,
              })
            );
            const mx = X0 + (c + 0.5) * P;
            const my = Y0 + (r + 0.5) * P;
            const d = 2.2;
            gRow.appendChild(
              el("path", {
                class: "attn-ex-cross",
                d: `M ${mx - d} ${my - d} L ${mx + d} ${my + d} M ${mx + d} ${my - d} L ${mx - d} ${my + d}`,
                stroke: "#857e73",
                "stroke-width": 1.05,
                "stroke-linecap": "round",
              })
            );
          } else {
            gRow.appendChild(
              el("rect", {
                x: cx,
                y: cy,
                width: cw,
                height: cw,
                rx: 0.8,
                fill: "#faf9f5",
                stroke: "#cbc5b9",
                "stroke-width": 0.7,
              })
            );
          }
        }
      }

      // Transparent full-row hover hit area
      gRow.appendChild(
        el("rect", {
          x: 2,
          y: Y0 + b.start * P,
          width: viewW - 4,
          height: b.count * P,
          fill: "transparent",
        })
      );

      const outline = el("rect", {
        class: "attn-band-outline",
        x: X0 - 0.5,
        y: Y0 + b.start * P - 0.5,
        width: totalN * P + 1,
        height: b.count * P + 1,
        rx: 2,
        fill: "none",
        stroke: "#2b2620",
        "stroke-width": 1.35,
      });
      outlineLayer.appendChild(outline);

      gRow.addEventListener("mouseenter", () => {
        svg.classList.add("has-hover");
        gRow.classList.add("is-hovered");
        outline.style.opacity = "1";

        blocks.forEach((cb) => {
          const colNode = colLabelNodes.get(cb.key);
          if (!colNode) return;
          let colVis = false;
          if (b.isVlm) {
            colVis = cb.isVlm && cb.start <= b.start;
          } else {
            colVis = !cb.isVlm || !cb.excludedFromExpert;
          }
          colNode.classList.toggle("is-lit", colVis);
          colNode.classList.toggle("is-dim", !colVis);
        });

        if (readout) {
          const note =
            panelKey === "inf" && b.key === "act"
              ? getInfActNote()
              : ATTN_NOTES[`${panelKey}:${b.key}`] || ATTN_DEFAULT_NOTE;
          readout.innerHTML = `<span>${note}</span>`;
        }
      });

      gRow.addEventListener("mouseleave", () => {
        svg.classList.remove("has-hover");
        gRow.classList.remove("is-hovered");
        outline.style.opacity = "0";
        colLabelNodes.forEach((node) => {
          node.classList.remove("is-lit", "is-dim");
        });
        if (readout) readout.innerHTML = `<span>${ATTN_DEFAULT_NOTE}</span>`;
      });

      rowsLayer.appendChild(gRow);
    });

    // Block divider hairlines + crisp Action Expert boundary (matching paper)
    for (let i = 1; i < blocks.length; i += 1) {
      const b = blocks[i];
      const isExp = !b.isVlm;
      const posX = X0 + b.start * P;
      const posY = Y0 + b.start * P;
      const stroke = isExp ? "#524c45" : "#a9a295";
      const sw = isExp ? 1.4 : 0.95;

      divLayer.appendChild(
        el("line", {
          x1: posX,
          y1: Y0,
          x2: posX,
          y2: Y0 + totalN * P,
          stroke,
          "stroke-width": sw,
        })
      );
      divLayer.appendChild(
        el("line", {
          x1: X0,
          y1: posY,
          x2: X0 + totalN * P,
          y2: posY,
          stroke,
          "stroke-width": sw,
        })
      );
    }

    // Bottom column labels (serif matching paper)
    const colBaseY = Y0 + totalN * P + 15;
    blocks.forEach((b) => {
      const gCol = el("g", { class: "attn-col-lbl" });
      const midX = X0 + (b.start + b.count / 2) * P;
      const t = el("text", {
        x: midX,
        y: b.colSub ? colBaseY - 3 : colBaseY,
        "text-anchor": "middle",
        "font-family": "Newsreader, Literata, Georgia, serif",
        "font-size": "9.8",
        fill: "#1f1d19",
      });
      t.textContent = b.colLabel;
      gCol.appendChild(t);

      if (b.colSub) {
        const ts = el("text", {
          x: midX,
          y: colBaseY + 7.5,
          "text-anchor": "middle",
          "font-family": "Newsreader, Literata, Georgia, serif",
          "font-size": "8.8",
          fill: "#5d5850",
        });
        ts.textContent = b.colSub;
        gCol.appendChild(ts);
      }

      colLabelNodes.set(b.key, gCol);
      colsLayer.appendChild(gCol);
    });

    svg.appendChild(rowsLayer);
    svg.appendChild(divLayer);
    svg.appendChild(outlineLayer);
    svg.appendChild(colsLayer);
  };

  const renderInference = () => {
    const infBlocks = [
      { key: "ctx", count: 3, rowLines: ["Context", "prefix"], colLabel: "Context", isVlm: true },
    ];
    if (state.text) {
      infBlocks.push({
        key: "txt",
        count: 2,
        rowLines: ["Text", "Reasoning", "(optional)"],
        colLabel: "Text",
        colSub: "(optional)",
        isVlm: true,
      });
    }
    if (state.images) {
      infBlocks.push({
        key: "img",
        count: 2,
        rowLines: ["Image tokens", "(optional)"],
        colLabel: "Images",
        colSub: "(optional)",
        isVlm: true,
      });
    }
    infBlocks.push({
      key: "act",
      count: 2,
      rowLines: ["Action", "embeddings"],
      colLabel: "Actions",
      isVlm: false,
    });

    const infN = infBlocks.reduce((s, b) => s + b.count, 0);
    const P = 18.5;
    // Center smaller matrices cleanly when optional blocks are toggled off
    const X0 = 76 + ((9 - infN) * P) / 2;
    const Y0 = 6 + ((9 - infN) * P) / 2;
    renderMatrix(svgInf, "inf", infBlocks, { X0, Y0, P, viewW: 280 });
  };

  renderMatrix(
    svgFdm,
    "fdm",
    [
      { key: "ctx", count: 3, rowLines: ["Context", "prefix"], colLabel: "Context", isVlm: true },
      { key: "txt", count: 2, rowLines: ["Text", "reasoning"], colLabel: "Text", isVlm: true },
      {
        key: "fast",
        count: 2,
        rowLines: ["FAST", "tokens"],
        colLabel: "FAST",
        isVlm: true,
        excludedFromExpert: true,
      },
      {
        key: "img",
        count: 2,
        rowLines: ["Image", "tokens"],
        colLabel: "Images",
        isVlm: true,
        excludedFromExpert: true,
      },
      { key: "act", count: 2, rowLines: ["Action", "embeddings"], colLabel: "Actions", isVlm: false },
    ],
    { X0: 70, Y0: 6, P: 18.5, viewW: 280 }
  );

  renderMatrix(
    svgIdm,
    "idm",
    [
      { key: "ctx", count: 3, rowLines: ["Context", "prefix"], colLabel: "Context", isVlm: true },
      { key: "txt", count: 2, rowLines: ["Text", "reasoning"], colLabel: "Text", isVlm: true },
      { key: "img", count: 2, rowLines: ["Image", "tokens"], colLabel: "Images", isVlm: true },
      {
        key: "fast",
        count: 2,
        rowLines: ["FAST", "tokens"],
        colLabel: "FAST",
        isVlm: true,
        excludedFromExpert: true,
      },
      { key: "act", count: 2, rowLines: ["Action", "embeddings"], colLabel: "Actions", isVlm: false },
    ],
    { X0: 70, Y0: 6, P: 18.5, viewW: 280 }
  );

  renderInference();

  optBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const key = btn.getAttribute("data-attn-opt");
      if (key !== "text" && key !== "images") return;
      state[key] = !state[key];
      btn.classList.toggle("is-on", state[key]);
      btn.setAttribute("aria-pressed", String(state[key]));
      renderInference();
      if (readout) {
        readout.innerHTML = `<span>${getInfActNote()}</span>`;
      }
    });
  });
}

function initForesightExplorer() {
  const root = document.getElementById("foresight-explorer");
  const episodes = window.FORESIGHT_EPISODES;
  if (!root || !Array.isArray(episodes) || !episodes.length) return;

  const epMap = new Map(episodes.map((ep) => [ep.id, ep]));
  const tabBtns = Array.from(root.querySelectorAll("[data-fs-ep]"));

  const promptEl = document.getElementById("fs-prompt");
  const domainBadge = document.getElementById("fs-domain-badge");
  const platformBadge = document.getElementById("fs-platform-badge");
  const stageEl = document.getElementById("fs-stage");
  const horizonPill = document.getElementById("fs-horizon-pill");

  const imgCurr = document.getElementById("fs-img-curr");
  const imgPred = document.getElementById("fs-img-pred");
  const imgGt = document.getElementById("fs-img-gt");
  const currMeta = document.getElementById("fs-curr-meta");
  const gtMeta = document.getElementById("fs-gt-meta");

  const stepReadout = document.getElementById("fs-step-readout");
  const cardMem = document.getElementById("fs-card-mem");
  const cardSub = document.getElementById("fs-card-sub");
  const txtMem = document.getElementById("fs-txt-mem");
  const txtScn = document.getElementById("fs-txt-scn");
  const txtSub = document.getElementById("fs-txt-sub");

  const slider = document.getElementById("fs-slider");
  const trackFill = document.getElementById("fs-track-fill");
  const msWrap = document.getElementById("fs-milestones");
  const tStart = document.getElementById("fs-t-start");
  const tEnd = document.getElementById("fs-t-end");

  const prevBtn = document.getElementById("fs-prev");
  const playBtn = document.getElementById("fs-play");
  const nextBtn = document.getElementById("fs-next");
  const speedBtns = Array.from(root.querySelectorAll("[data-fs-speed]"));
  const gtToggle = document.getElementById("fs-gt-toggle");
  const zoomTriggers = Array.from(root.querySelectorAll("[data-fs-zoom]"));

  const preloadedEps = new Set();
  let curEp = episodes[0];
  let curIdx = 0;
  let playing = false;
  let speed = 1;
  let timerId = null;

  const pad2 = (n) => String(n).padStart(2, "0");

  const imgPath = (ep, idx, kind) => `${ep.imgBase}/s${pad2(idx)}_${kind}.jpg`;

  const preloadEpisode = (ep) => {
    if (preloadedEps.has(ep.id)) return;
    preloadedEps.add(ep.id);
    ep.steps.forEach((st) => {
      ["curr", "pred", "gt"].forEach((k) => {
        const im = new Image();
        im.src = imgPath(ep, st.i, k);
      });
    });
  };

  const pulseCard = (el) => {
    if (!el) return;
    el.classList.remove("is-pulse");
    void el.offsetWidth;
    el.classList.add("is-pulse");
  };

  const stopPlay = () => {
    playing = false;
    if (timerId) {
      window.clearInterval(timerId);
      timerId = null;
    }
    if (playBtn) {
      playBtn.classList.remove("is-playing");
      playBtn.innerHTML = "&#9654; Play";
      playBtn.setAttribute("aria-label", "Auto-play steps");
    }
  };

  const startPlay = () => {
    stopPlay();
    playing = true;
    if (curIdx >= curEp.steps.length - 1) {
      renderStep(0, false);
    }
    if (playBtn) {
      playBtn.classList.add("is-playing");
      playBtn.innerHTML = "&#10074;&#10074; Pause";
      playBtn.setAttribute("aria-label", "Pause auto-play");
    }
    const intervalMs = speed === 2 ? 420 : 820;
    timerId = window.setInterval(() => {
      if (curIdx < curEp.steps.length - 1) {
        renderStep(curIdx + 1, true);
      } else {
        stopPlay();
      }
    }, intervalMs);
  };

  const renderMilestones = (ep) => {
    if (!msWrap) return;
    msWrap.innerHTML = "";
    const maxI = Math.max(1, ep.steps.length - 1);
    (ep.milestones || []).forEach((ms) => {
      const pct = (ms.idx / maxI) * 100;
      const st = ep.steps[ms.idx];
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "fs-ms-dot";
      btn.style.left = `${pct}%`;
      btn.dataset.msIdx = String(ms.idx);
      const tStr = st ? `${st.t.toFixed(1)}s` : "";
      btn.setAttribute("data-tip", `Step ${ms.idx + 1} (${tStr}) · ${ms.label}`);
      btn.setAttribute("aria-label", `Jump to step ${ms.idx + 1}: ${ms.label}`);
      btn.addEventListener("click", () => {
        stopPlay();
        renderStep(ms.idx, true);
      });
      msWrap.appendChild(btn);
    });
  };

  const renderStep = (idx, animatePulse) => {
    const maxI = curEp.steps.length - 1;
    const clamped = Math.max(0, Math.min(maxI, idx));
    const prevStep = curEp.steps[curIdx];
    curIdx = clamped;
    const st = curEp.steps[curIdx];
    if (!st) return;

    if (imgCurr) imgCurr.src = imgPath(curEp, st.i, "curr");
    if (imgPred) imgPred.src = imgPath(curEp, st.i, "pred");
    if (imgGt) imgGt.src = imgPath(curEp, st.i, "gt");

    if (currMeta) currMeta.textContent = `t = ${st.t.toFixed(1)} s · Hist: ${st.h} f`;
    if (gtMeta) gtMeta.textContent = `t = ${st.tf.toFixed(1)} s`;
    if (stepReadout) {
      stepReadout.textContent = `Step ${curIdx + 1} / ${curEp.steps.length} · Frame ${st.f}`;
    }

    const memChanged = animatePulse && prevStep && prevStep.m.toLowerCase() !== st.m.toLowerCase();
    const subChanged = animatePulse && prevStep && prevStep.s.toLowerCase() !== st.s.toLowerCase();

    if (txtMem) txtMem.textContent = st.m || "—";
    if (txtScn) txtScn.textContent = st.c || "—";
    if (txtSub) txtSub.textContent = st.s || "—";
    if (memChanged) pulseCard(cardMem);
    if (subChanged) pulseCard(cardSub);

    if (slider) slider.value = String(curIdx);
    const pct = maxI > 0 ? (curIdx / maxI) * 100 : 0;
    if (trackFill) trackFill.style.width = `${pct}%`;

    if (msWrap) {
      msWrap.querySelectorAll(".fs-ms-dot").forEach((dot) => {
        const mi = Number(dot.dataset.msIdx);
        dot.classList.toggle("is-current", mi === curIdx);
        dot.classList.toggle("is-passed", mi < curIdx);
      });
    }
  };

  const selectEpisode = (epId) => {
    const ep = epMap.get(epId);
    if (!ep) return;
    stopPlay();
    curEp = ep;
    curIdx = 0;

    tabBtns.forEach((btn) => {
      const on = btn.getAttribute("data-fs-ep") === ep.id;
      btn.classList.toggle("is-active", on);
      btn.setAttribute("aria-selected", String(on));
    });

    if (promptEl) promptEl.textContent = `\u201c${ep.prompt}\u201d`;
    if (domainBadge) {
      domainBadge.textContent = ep.domainBadge;
      domainBadge.className = `fs-badge ${ep.split === "ood" ? "fs-badge--ood" : "fs-badge--id"}`;
    }
    if (platformBadge) platformBadge.textContent = ep.platformBadge;
    if (stageEl && ep.aspect) stageEl.style.setProperty("--fs-ar", ep.aspect);
    if (horizonPill) horizonPill.textContent = `+${ep.horizonS.toFixed(2)} s`;
    if (slider) {
      slider.min = "0";
      slider.max = String(ep.steps.length - 1);
      slider.value = "0";
    }
    if (tStart) tStart.textContent = `${ep.steps[0].t.toFixed(1)} s`;
    if (tEnd) tEnd.textContent = `${ep.duration.toFixed(1)} s`;

    renderMilestones(ep);
    renderStep(0, false);
    preloadEpisode(ep);
  };

  tabBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      selectEpisode(btn.getAttribute("data-fs-ep"));
    });
  });

  if (slider) {
    slider.addEventListener("input", () => {
      stopPlay();
      renderStep(Number(slider.value), true);
    });
  }

  if (prevBtn) {
    prevBtn.addEventListener("click", () => {
      stopPlay();
      renderStep(curIdx - 1, true);
    });
  }

  if (nextBtn) {
    nextBtn.addEventListener("click", () => {
      stopPlay();
      renderStep(curIdx + 1, true);
    });
  }

  if (playBtn) {
    playBtn.addEventListener("click", () => {
      if (playing) stopPlay();
      else startPlay();
    });
  }

  speedBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      speed = Number(btn.getAttribute("data-fs-speed") || "1");
      speedBtns.forEach((b) => b.classList.toggle("is-active", b === btn));
      if (playing) startPlay();
    });
  });

  if (gtToggle && stageEl) {
    gtToggle.addEventListener("click", () => {
      const hidden = stageEl.classList.toggle("is-gt-hidden");
      gtToggle.classList.toggle("is-on", !hidden);
      gtToggle.setAttribute("aria-pressed", String(!hidden));
    });
  }

  // Click-to-zoom using the existing monograph zoom overlay
  zoomTriggers.forEach((box) => {
    box.addEventListener("click", () => {
      const overlay = document.getElementById("zoom-overlay");
      const target = document.getElementById("zoom-target");
      const capEl = document.getElementById("zoom-caption");
      const vidCard = document.getElementById("zoom-video-card");
      const kind = box.getAttribute("data-fs-zoom");
      const st = curEp.steps[curIdx];
      if (!overlay || !target || !kind || !st) return;
      if (vidCard) vidCard.hidden = true;
      overlay.classList.remove("is-video-mode");
      target.src = imgPath(curEp, st.i, kind);
      const labelMap = {
        curr: `Current Obs. o_t (t = ${st.t.toFixed(1)} s)`,
        pred: `Predicted Future t + H (+${curEp.horizonS.toFixed(2)} s · IBQ)`,
        gt: `Ground Truth t + H (t = ${st.tf.toFixed(1)} s)`,
      };
      if (capEl) {
        capEl.textContent = `${curEp.title} (${curEp.domainBadge}) · Step ${curIdx + 1}/${curEp.steps.length} — ${labelMap[kind]} | Subtask: ${st.s}`;
      }
      overlay.classList.add("is-open");
    });
  });

  // Keyboard support when explorer is focused
  root.addEventListener("keydown", (e) => {
    if (e.target && e.target.tagName === "INPUT") return;
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      stopPlay();
      renderStep(curIdx - 1, true);
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      stopPlay();
      renderStep(curIdx + 1, true);
    } else if (e.key === " ") {
      e.preventDefault();
      if (playing) stopPlay();
      else startPlay();
    }
  });

  // Pause auto-play if scrolled out of view
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((ent) => {
          if (!ent.isIntersecting && playing) stopPlay();
        });
      },
      { threshold: 0.05 }
    );
    io.observe(root);
  }

  selectEpisode(episodes[0].id);
}
