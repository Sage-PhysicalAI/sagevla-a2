/* ==========================================================================
   SageVLA-A2 — Left-Aligned Monograph Interactive Logic
   ========================================================================== */

const SITE_CONFIG = {
  // Set to `false` before final public release to hide draft hints
  // and the bottom-right CLEAN VIEW toggle bar.
  showAuthorDraftHelper: true,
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
    expName: "Immediate Flow",
    expMeta: "Reads Prefix K/V only",
    bracketD: "M 14 70 L 14 77 L 194 77 L 194 70",
    routeD: "M 104 77 L 104 97 L 755 97 L 755 69",
    pillX: 290,
    pillW: 280,
    labelX: 430,
    kvLabel: "Visible K / V \u2192 Expert: Prefix only",
    summary:
      "<strong>Direct Reactive Mode:</strong> Skips autoregressive text and image decoding so the action expert integrates from noise immediately, achieving <strong>91.1%</strong> on continuous liquid pouring.",
    ms: "128.58 ms / chunk \u00b7 RTX 5090",
    wPre: 56.35,
    wNtp: 0,
    wFm: 43.65,
    txtPre: "72.45 ms",
    txtNtp: "",
    txtFm: "56.13 ms",
    lPre: "Prefill: <strong>72.45 ms</strong>",
    lNtp: "Autoregressive: <strong>0 ms</strong>",
    lFm: "Flow ODE: <strong>56.13 ms</strong>",
  },
  fdm: {
    textSkipped: false,
    textBadge: "Active",
    textBadgeBg: "#e3cfad",
    textBadgeInk: "#3d2e18",
    visSkipped: true,
    visBadge: "Skipped",
    visBadgeBg: "#eae6df",
    visBadgeInk: "#6e6a63",
    link1Muted: false,
    link2Muted: true,
    link3Muted: true,
    expName: "Reason-Guided Flow",
    expMeta: "Reads Prefix + Text K/V",
    bracketD: "M 14 70 L 14 77 L 412 77 L 412 70",
    routeD: "M 213 77 L 213 97 L 755 97 L 755 69",
    pillX: 332,
    pillW: 304,
    labelX: 484,
    kvLabel: "Visible K / V \u2192 Expert: Prefix + Text Reasoning",
    summary:
      "<strong>Deliberate Reasoning Mode:</strong> Generates explicit <em>Memory \u2192 Scene \u2192 Subtask</em> tokens before action denoising, lifting multi-step sandwich assembly from <strong>10.0% to 70.0%</strong>.",
    ms: "764.5 ms / chunk \u00b7 RTX 5090",
    wPre: 21.86,
    wNtp: 69.54,
    wFm: 8.6,
    txtPre: "167.1 ms",
    txtNtp: "531.6 ms (Text NTP)",
    txtFm: "65.8 ms",
    lPre: "Prefill: <strong>167.1 ms</strong>",
    lNtp: "Text NTP: <strong>531.6 ms</strong>",
    lFm: "Flow ODE: <strong>65.8 ms</strong>",
  },
  idm: {
    textSkipped: false,
    textBadge: "Active",
    textBadgeBg: "#e3cfad",
    textBadgeInk: "#3d2e18",
    visSkipped: false,
    visBadge: "Active",
    visBadgeBg: "#f2c6cf",
    visBadgeInk: "#4d232c",
    link1Muted: false,
    link2Muted: false,
    link3Muted: false,
    expName: "Goal-Guided Flow",
    expMeta: "Reads imagined t + H views",
    bracketD: "M 14 70 L 14 77 L 630 77 L 630 70",
    routeD: "M 322 77 L 322 97 L 755 97 L 755 69",
    pillX: 368,
    pillW: 342,
    labelX: 539,
    kvLabel: "Visible K / V \u2192 Expert: Prefix + Text + IBQ Views",
    summary:
      "<strong>Visual Foresight Mode (IDM):</strong> Envisions discrete future camera views at <em>t + H</em> before action decoding, grounding continuous control in an explicit predicted visual goal.",
    ms: "9.11 s / chunk \u00b7 Explicit IBQ Gen",
    wPre: 6,
    wNtp: 88,
    wFm: 6,
    txtPre: "",
    txtNtp: "Text + IBQ Future-Image Generation (~8.9 s)",
    txtFm: "",
    lPre: "Prefill: <strong>~0.17 s</strong>",
    lNtp: "Text + IBQ NTP: <strong>~8.87 s</strong>",
    lFm: "Flow ODE: <strong>~0.07 s</strong>",
  },
};

const ROLLOUT_ITEMS = {
  stack_cups: {
    header: "ARX-ACONE \u00b7 85.0%",
    title: "Sequential Color Cup Stacking",
    desc: "Direct deployment across 15 unseen initial cup arrangements without task-specific fine-tuning.",
    prompt: '"Stack the cups in the requested color sequence."',
    video: "assets/videos/zero_shot_stack_cups.mp4",
    poster: "assets/img/posters/poster_stack_cups.png",
  },
  pour_liquid: {
    header: "ARX-ACONE \u00b7 91.1% Direct (82.2% w/ Reasoning)",
    title: "Precision Liquid Pouring into Beaker",
    desc: "Continuous wrist rotation and spout alignment above the target beaker across unseen tabletop positions.",
    prompt: '"Grasp the graduated cylinder and pour liquid into the beaker."',
    video: "assets/videos/zero_shot_pour_liquid.mp4",
    poster: "assets/img/posters/poster_pour_liquid.png",
  },
  pick_object: {
    header: "ARX-ACONE \u00b7 85.7%",
    title: "Instruction-Conditioned Target Picking",
    desc: "Semantic grounding among distractors across novel pose combinations; text reasoning lifts accuracy from 47.6% to 85.7%.",
    prompt: '"Pick up the named target object from the cluttered table."',
    video: "assets/videos/zero_shot_pick_object.mp4",
    poster: "assets/img/posters/poster_pick_object.png",
  },
  make_sandwich: {
    header: "ARX-LIFT2 \u00b7 70.0%",
    title: "Multi-Step Vegetable Sandwich Assembly",
    desc: "Using the same pretrained checkpoint deployed on ARX-ACONE, ARX-LIFT2 coordinates multi-step ingredient placement.",
    prompt: '"Assemble a vegetable sandwich on the plate."',
    video: "assets/videos/zero_shot_make_sandwich.mp4",
    poster: "assets/img/posters/poster_make_sandwich.png",
  },
  nail_retry: {
    header: "In-Episode Retry \u00b7 20.0% \u2192 93.3%",
    title: "Memory-Based Grasp Recovery at Unseen Heights",
    desc: "Recovers from 11 of 12 initial misses on a white-cloth tabletop at a held-out height, reaching 93.3% within two attempts.",
    prompt: '"Pick up the nail."',
    video: "assets/videos/memory_nail_grasp.mp4",
    poster: "assets/img/posters/poster_nail_retry.png",
  },
  visual_following: {
    header: "Wuji Dexterous Hand \u00b7 55.4%",
    title: "Human-Video Demonstration Following",
    desc: "Infers which sandwich fillings to use and their placement order from a reference human video under a fixed text prompt.",
    prompt: "Conditioned on reference human video + fixed text prompt",
    video: "assets/videos/visual_following_wuji.mp4",
    poster: "assets/img/posters/poster_visual_following.png",
  },
  cable_untangle: {
    header: "ARX Dual-Arm \u00b7 80.0% SR (152 s)",
    title: "Deformable Data Cable Untangling",
    desc: "Achieves 80.0% success vs. 46.7% for baselines while solving markedly faster (152 s vs. 206\u2013234 s), switching separation strategies when an attempt fails.",
    prompt: '"Separate the intertwined black and white data cables."',
    video: "assets/videos/ft_cable_untangling.mp4",
    poster: "assets/img/posters/poster_cable_untangle.png",
  },
  mof_reaction: {
    header: "Dual-Arm Wet-Lab \u00b7 70.0% SR (90.0% Prog.)",
    title: "Automated MOF Chemical Reaction Setup",
    desc: "Leads in both full completion (70.0% vs. 60.0%) and stage progress (90.0% vs. 86.7%) across sequential laboratory reagent handling.",
    prompt: '"Complete the metal\u2013organic framework (MOF) reagent setup."',
    video: "assets/videos/ft_mof_reaction.mp4",
    poster: "assets/img/posters/poster_mof_reaction.png",
  },
  wuji_hand: {
    header: "Wuji Dexterous Hand \u00b7 100.0% SR",
    title: "Cross-Embodiment Dexterous Bottle Uncapping",
    desc: "Transfers cleanly to a multi-fingered dexterous hand unseen during pre-training, succeeding across 100% of bottle uncapping trials.",
    prompt: '"Uncap the bottle with the dexterous hand."',
    video: "assets/videos/ft_wuji_dexterous.mp4",
    poster: "assets/img/posters/poster_bottle_uncap.png",
  },
};

document.addEventListener("DOMContentLoaded", () => {
  initDraftSwitch();
  initRailScrollSpy();
  initHeroShowcase();
  initArchitectureBlueprint();
  initDynamicsInstrument();
  initAttentionMaskBoard();
  initEefAlignmentBoard();
  initSegmentScrubber();
  initRolloutExplorer();
  initZeroShotFilter();
  initSimulationTabs();
  initZoomAndCopy();
});

const EEF_AXES_GEOM = {
  F: { x2: 180, y2: 140, lx: 186, ly: 145, anchor: "start", tag: "Fwd" },
  L: { x2: 178, y2: 89, lx: 184, ly: 87, anchor: "start", tag: "Left" },
  U: { x2: 130, y2: 62, lx: 130, ly: 52, anchor: "middle", tag: "Up" },
  D: { x2: 130, y2: 164, lx: 142, ly: 168, anchor: "start", tag: "Down" },
};

const EEF_SOURCES = {
  hifi: {
    name: "Source: HiFi-UMI",
    rot: "6D",
    axes: ["F", "L", "U"],
    foot: "Gripper: \u2191 Open \u00b7 Order: [right, left]",
    opRot: "6D \u2192 Relative 6D",
    opAxes: "(F, L, U) aligned \u2713",
    opMisc: "Swap [R, L] \u2192 [L, R]",
    vecNote: "20-D active \u00b7 12-D padded",
    armMode: "dual",
  },
  hy: {
    name: "Source: Hy-UMI",
    rot: "Quat.",
    axes: ["L", "U", "F"],
    foot: "Gripper: \u2191 Close (inverted) \u00b7 [left, right]",
    opRot: "Quat. \u2192 Relative 6D",
    opAxes: "(L, U, F) \u2192 (F, L, U)",
    opMisc: "Invert g \u00b7 Keep [L, R]",
    vecNote: "20-D active \u00b7 12-D padded",
    armMode: "dual",
  },
  fast: {
    name: "Source: FastUMI",
    rot: "Quat.",
    axes: ["F", "L", "U"],
    foot: "Gripper: \u2191 Open \u00b7 Single / [left, right]",
    opRot: "Quat. \u2192 Relative 6D",
    opAxes: "(F, L, U) aligned \u2713",
    opMisc: "Keep g \u00b7 Pad unused slots",
    vecNote: "10/20-D active \u00b7 22/12-D padded",
    armMode: "mixed",
  },
  droid: {
    name: "Source: DROID",
    rot: "Euler",
    axes: ["D", "L", "F"],
    foot: "Gripper: \u2191 Close (inverted) \u00b7 Single-arm",
    opRot: "Euler \u2192 Relative 6D",
    opAxes: "(D, L, F) \u2192 (F, L, U)",
    opMisc: "Invert g \u00b7 Pad Right Arm",
    vecNote: "10-D active \u00b7 22-D padded",
    armMode: "single",
  },
};

function initEefAlignmentBoard() {
  const rows = document.querySelectorAll("[data-eef-src]");
  if (!rows.length) return;

  const srcName = document.getElementById("eef-src-name");
  const srcRot = document.getElementById("eef-src-rot");
  const srcFoot = document.getElementById("eef-src-foot");
  const sxLine = document.getElementById("eef-sx-line");
  const syLine = document.getElementById("eef-sy-line");
  const szLine = document.getElementById("eef-sz-line");
  const sxLbl = document.getElementById("eef-sx-lbl");
  const syLbl = document.getElementById("eef-sy-lbl");
  const szLbl = document.getElementById("eef-sz-lbl");
  const opRot = document.getElementById("eef-op-rot");
  const opAxes = document.getElementById("eef-op-axes");
  const opMisc = document.getElementById("eef-op-misc");
  const vecNote = document.getElementById("eef-vec-note");
  const slotLeftTitle = document.getElementById("eef-slot-left-title");
  const slotRight = document.getElementById("eef-slot-right");
  const slotRightBg = document.getElementById("eef-slot-right-bg");
  const slotRightTitle = document.getElementById("eef-slot-right-title");

  const setAxis = (lineEl, lblEl, prefix, dirKey) => {
    const g = EEF_AXES_GEOM[dirKey];
    if (!g || !lineEl || !lblEl) return;
    lineEl.setAttribute("x2", String(g.x2));
    lineEl.setAttribute("y2", String(g.y2));
    lblEl.setAttribute("x", String(g.lx));
    lblEl.setAttribute("y", String(g.ly));
    lblEl.setAttribute("text-anchor", g.anchor);
    lblEl.textContent = `${prefix}:${g.tag}`;
  };

  const applySource = (key) => {
    const s = EEF_SOURCES[key];
    if (!s) return;
    rows.forEach((r) => r.classList.toggle("is-selected", r.getAttribute("data-eef-src") === key));
    if (srcName) srcName.textContent = s.name;
    if (srcRot) srcRot.textContent = s.rot;
    if (srcFoot) srcFoot.textContent = s.foot;

    setAxis(sxLine, sxLbl, "x", s.axes[0]);
    setAxis(syLine, syLbl, "y", s.axes[1]);
    setAxis(szLine, szLbl, "z", s.axes[2]);

    if (opRot) opRot.textContent = s.opRot;
    if (opAxes) opAxes.textContent = s.opAxes;
    if (opMisc) opMisc.textContent = s.opMisc;
    if (vecNote) vecNote.textContent = s.vecNote;

    if (slotLeftTitle) {
      if (s.armMode === "dual") {
        slotLeftTitle.textContent = "Left Arm \u00b7 10-D";
      } else if (s.armMode === "mixed") {
        slotLeftTitle.textContent = "Left / Single \u00b7 10-D";
      } else {
        slotLeftTitle.textContent = "Single Arm \u00b7 10-D";
      }
    }

    if (slotRight && slotRightBg && slotRightTitle) {
      if (s.armMode === "dual") {
        slotRight.setAttribute("opacity", "1");
        slotRightBg.setAttribute("fill", "#e8f2ec");
        slotRightBg.setAttribute("stroke", "#46755d");
        slotRightBg.removeAttribute("stroke-dasharray");
        slotRightTitle.textContent = "Right Arm \u00b7 10-D";
        slotRightTitle.setAttribute("fill", "#1f4733");
      } else if (s.armMode === "mixed") {
        slotRight.setAttribute("opacity", "0.82");
        slotRightBg.setAttribute("fill", "#eef4f0");
        slotRightBg.setAttribute("stroke", "#5b826d");
        slotRightBg.setAttribute("stroke-dasharray", "4 2");
        slotRightTitle.textContent = "Right \u00b7 10-D / 0-Pad";
        slotRightTitle.setAttribute("fill", "#2c533e");
      } else {
        slotRight.setAttribute("opacity", "0.42");
        slotRightBg.setAttribute("fill", "#f1efe9");
        slotRightBg.setAttribute("stroke", "#9e988c");
        slotRightBg.setAttribute("stroke-dasharray", "3 2");
        slotRightTitle.textContent = "Right Arm \u00b7 0-Pad";
        slotRightTitle.setAttribute("fill", "#5e5a52");
      }
    }
  };

  rows.forEach((r) => {
    const key = r.getAttribute("data-eef-src");
    r.addEventListener("click", () => applySource(key));
    r.addEventListener("mouseenter", () => applySource(key));
    r.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        applySource(key);
      }
    });
  });

  applySource("droid");
}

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
      overviewVid.addEventListener(
        "loadeddata",
        () => {
          overviewPane.classList.add("is-ready");
        },
        { once: true }
      );
      overviewVid.addEventListener(
        "error",
        () => {
          overviewPane.classList.remove("is-ready");
          overviewVid.removeAttribute("src");
        },
        { once: true }
      );
      overviewVid.addEventListener("play", () => {
        overviewPane.classList.add("has-started");
        if (teaserVid && !teaserVid.paused) {
          teaserVid.pause();
          syncTeaserIcons();
        }
      });
      overviewVid.src = overviewSrc;

      const startOverview = () => {
        overviewPane.classList.add("has-started");
        overviewVid.muted = false;
        overviewVid.play().catch(() => {});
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
  const ms = document.getElementById("dyn-ms");
  const sPre = document.getElementById("dseg-pre");
  const sNtp = document.getElementById("dseg-ntp");
  const sFm = document.getElementById("dseg-fm");
  const tPre = document.getElementById("dtxt-pre");
  const tNtp = document.getElementById("dtxt-ntp");
  const tFm = document.getElementById("dtxt-fm");
  const lPre = document.getElementById("dleg-pre");
  const lNtp = document.getElementById("dleg-ntp");
  const lFm = document.getElementById("dleg-fm");

  tabs.forEach((t) => {
    t.addEventListener("click", () => {
      const m = DYN_MODES[t.getAttribute("data-dyn")];
      if (!m) return;
      tabs.forEach((x) => x.classList.toggle("is-active", x === t));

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
      if (ms) ms.textContent = m.ms;
      if (sPre) sPre.style.width = `${m.wPre}%`;
      if (sNtp) {
        sNtp.style.width = `${m.wNtp}%`;
        sNtp.style.borderRightWidth = m.wNtp > 0 ? "1px" : "0px";
      }
      if (sFm) sFm.style.width = `${m.wFm}%`;
      if (tPre) tPre.textContent = m.txtPre;
      if (tNtp) tNtp.textContent = m.txtNtp;
      if (tFm) tFm.textContent = m.txtFm;
      if (lPre) lPre.innerHTML = m.lPre;
      if (lNtp) lNtp.innerHTML = m.lNtp;
      if (lFm) lFm.innerHTML = m.lFm;
    });
  });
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
      rect.setAttribute("fill", "#d3dfe9");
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
    svg += `<rect id="ge-svg-band" x="0" y="0" width="40" height="${SVG_H}" fill="rgba(31, 75, 110, 0.10)" />`;

    ep.segments.forEach((s, i) => {
      if (i === 0) return;
      const bx = xOf(s.startFrame).toFixed(1);
      svg += `<line x1="${bx}" y1="0" x2="${bx}" y2="${SVG_H}" stroke="#b9b2a4" stroke-width="1" stroke-dasharray="2.5 2.5" />`;
    });

    const leftPts = buildPolylinePoints(ep.grippers.left);
    if (ep.grippers.bimanual && ep.grippers.right) {
      const rightPts = buildPolylinePoints(ep.grippers.right);
      svg += `<polyline fill="none" stroke="#b84a39" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" points="${rightPts}" opacity="0.92" />`;
    }
    svg += `<polyline fill="none" stroke="#1f4b6e" stroke-width="2" stroke-linejoin="round" stroke-linecap="round" points="${leftPts}" />`;

    ep.segments.forEach((s, i) => {
      if (i === 0) return;
      const bx = xOf(s.startFrame);
      const yl = yOf(sampleCurveAtFrame(ep.grippers.left, s.startFrame, T));
      svg += `<circle cx="${bx.toFixed(1)}" cy="${yl.toFixed(1)}" r="2.4" fill="#ffffff" stroke="#1f4b6e" stroke-width="1.3" />`;
      if (ep.grippers.bimanual && ep.grippers.right) {
        const yr = yOf(sampleCurveAtFrame(ep.grippers.right, s.startFrame, T));
        svg += `<circle cx="${bx.toFixed(1)}" cy="${yr.toFixed(1)}" r="2.2" fill="#ffffff" stroke="#b84a39" stroke-width="1.2" />`;
      }
    });

    svg += `<line id="ge-svg-hoverline" x1="0" y1="2" x2="0" y2="${SVG_H - 2}" stroke="#1f4b6e" stroke-width="1.15" stroke-dasharray="2.5 2.5" opacity="0" />`;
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

function initRolloutExplorer() {
  const chips = document.querySelectorAll("[data-ro-key]");
  const stage = document.getElementById("ro-stage");
  const video = document.getElementById("ro-video");
  const poster = document.getElementById("ro-poster");
  const label = document.getElementById("ro-platform-label");
  const title = document.getElementById("ro-title");
  const desc = document.getElementById("ro-desc");
  const prompt = document.getElementById("ro-prompt");
  const filepath = document.getElementById("ro-filepath");
  const speedBtns = document.querySelectorAll("[data-ro-speed]");

  if (!chips.length || !stage || !video) return;
  let rate = 1;

  const select = (key) => {
    const item = ROLLOUT_ITEMS[key];
    if (!item) return;
    label.textContent = item.header;
    title.textContent = item.title;
    desc.textContent = item.desc;
    prompt.textContent = item.prompt;
    if (filepath) filepath.textContent = item.video;

    if (poster) {
      if (item.poster) {
        poster.src = item.poster;
        poster.style.display = "block";
        stage.classList.remove("is-no-poster");
      } else {
        poster.removeAttribute("src");
        poster.style.display = "none";
        stage.classList.add("is-no-poster");
      }
    }

    stage.classList.remove("is-ready");
    video.pause();
    video.onloadeddata = () => {
      stage.classList.add("is-ready");
      video.playbackRate = rate;
      video.play().catch(() => {});
    };
    video.onerror = () => {
      stage.classList.remove("is-ready");
      video.removeAttribute("src");
    };
    video.src = item.video;
  };

  chips.forEach((c) => {
    c.addEventListener("click", () => {
      chips.forEach((x) => x.classList.toggle("is-active", x === c));
      select(c.getAttribute("data-ro-key"));
    });
  });

  document.querySelectorAll(".quad-cell[data-quad-key]").forEach((cell) => {
    cell.addEventListener("click", () => {
      const key = cell.getAttribute("data-quad-key");
      if (!key) return;
      chips.forEach((x) => x.classList.toggle("is-active", x.getAttribute("data-ro-key") === key));
      select(key);
      const inspector = document.getElementById("rollout-inspector");
      if (inspector) inspector.scrollIntoView({ behavior: "smooth", block: "center" });
    });
  });

  speedBtns.forEach((b) => {
    b.addEventListener("click", () => {
      rate = parseFloat(b.getAttribute("data-ro-speed") || "1");
      speedBtns.forEach((x) => x.classList.toggle("is-active", x === b));
      video.playbackRate = rate;
    });
  });

  chips.forEach((x) => x.classList.toggle("is-active", x.getAttribute("data-ro-key") === "visual_following"));
  select("visual_following");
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
  if (overlay && target) {
    document.addEventListener("click", (e) => {
      const el = e.target.closest("[data-zoom]");
      if (!el) return;
      const img = el.querySelector("img");
      if (!img || !img.getAttribute("src")) return;
      target.src = img.src;
      target.alt = img.alt || "";
      const fig = el.closest(".m-figure");
      const cap = fig ? fig.querySelector(".m-caption") : null;
      if (capEl) capEl.textContent = cap ? cap.textContent.trim() : (img.alt || "");
      overlay.classList.add("is-open");
    });
    overlay.addEventListener("click", (e) => {
      if (e.target === capEl && window.getSelection && window.getSelection().toString()) return;
      overlay.classList.remove("is-open");
    });
    if (closeBtn) {
      closeBtn.addEventListener("click", () => overlay.classList.remove("is-open"));
    }
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") overlay.classList.remove("is-open");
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
   Academic Two-Tower Mixture-of-Transformers Forward-Pass (Section 02)
   ========================================================================== */

function initArchitectureBlueprint() {
  const root = document.getElementById("arch-clean");
  if (!root) return;

  const stepBtns = Array.from(root.querySelectorAll("[data-acad-step]"));
  const gPrefix = document.getElementById("acad-g-prefix");
  const gVlm = document.getElementById("acad-g-vlm");
  const gText = document.getElementById("acad-g-text");
  const gVis = document.getElementById("acad-g-vis");
  const gExpert = document.getElementById("acad-g-expert");
  const gExpOut = document.getElementById("acad-g-exp-out");
  const gNoise = document.getElementById("acad-noise-in");

  const vlmDelta = document.getElementById("acad-vlm-delta");
  const vlmAttn = document.getElementById("acad-full-attn");
  const expDelta = document.getElementById("acad-exp-delta");
  const expAttn = document.getElementById("acad-exp-attn");

  const tokMem = document.getElementById("acad-tok-mem");
  const tokScn = document.getElementById("acad-tok-scn");
  const tokSub = document.getElementById("acad-tok-sub");
  const subIdm = document.getElementById("acad-sub-idm");
  const subFdm = document.getElementById("acad-sub-fdm");
  const actOut = document.getElementById("acad-actions-out");

  const ticks = [
    document.getElementById("acad-tick-0"),
    document.getElementById("acad-tick-1"),
    document.getElementById("acad-tick-2"),
    document.getElementById("acad-tick-3"),
  ];
  const pulse = document.getElementById("acad-pulse");

  if (!gPrefix || !gVlm || !gExpert || !pulse) return;

  const allBlocks = [gPrefix, gVlm, gText, gVis, gExpert, gExpOut, gNoise].filter(Boolean);
  const allLayers = [vlmDelta, vlmAttn, expDelta, expAttn].filter(Boolean);
  const allToks = [tokMem, tokScn, tokSub, subIdm, subFdm, actOut].filter(Boolean);

  let mode = "auto";
  let stageStart = performance.now();
  let lastStage = -1;
  const STAGE_MS = 2400;

  stepBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      mode = btn.getAttribute("data-acad-step") || "auto";
      stageStart = performance.now();
      lastStage = -1;
      stepBtns.forEach((b) => {
        b.classList.toggle("is-active", b === btn);
        if (mode !== "auto") b.classList.remove("is-stage-current");
      });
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
      gVlm.classList.add("acad-active-glow");
      [gText, gVis, gExpert, gExpOut, gNoise].forEach((el) => el && el.classList.add("acad-dim"));
    } else if (stage === 1) {
      gVlm.classList.add("acad-active-glow");
      if (gText) gText.classList.add("acad-active-glow");
      [gVis, gExpert, gExpOut, gNoise].forEach((el) => el && el.classList.add("acad-dim"));
    } else if (stage === 2) {
      if (gVis) gVis.classList.add("acad-active-glow");
      [gExpert, gExpOut, gNoise].forEach((el) => el && el.classList.add("acad-dim"));
    } else {
      gVlm.classList.add("acad-active-glow");
      if (gNoise) gNoise.classList.add("acad-active-glow");
      gExpert.classList.add("acad-active-glow");
      if (gExpOut) gExpOut.classList.add("acad-active-glow");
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
    ticks.forEach((el) => el && el.classList.remove("acad-tick-lit"));

    if (stage === 0) {
      // 1. Prefix -> Pre-trained VLM (DeltaNet -> Full Attention)
      if (u < 0.36) {
        const p = easeOutCubic(u / 0.36);
        setPulse(300, 360 - 18 * p, u < 0.08 ? u / 0.08 : 1);
      } else if (u < 0.68) {
        if (vlmDelta) vlmDelta.classList.add("acad-layer-hit");
        const p = easeOutCubic((u - 0.36) / 0.32);
        setPulse(390, 286 - 14 * p, 1 - 0.5 * p);
      } else {
        if (vlmAttn) vlmAttn.classList.add("acad-layer-hit");
        setPulse(390, 272, 0);
      }
    } else if (stage === 1) {
      // 2. VLM -> Ordered Text Reasoning (Memory -> Scene Caption -> Subtask)
      if (vlmAttn) vlmAttn.classList.add("acad-layer-hit");
      if (u < 0.24) {
        const p = easeOutCubic(u / 0.24);
        setPulse(264, 200 - 16 * p, u < 0.06 ? u / 0.06 : 1 - 0.3 * p);
      } else {
        setPulse(264, 184, 0);
      }
      if (u >= 0.22 && u < 0.5) tokMem && tokMem.classList.add("acad-tok-pop");
      if (u >= 0.5 && u < 0.76) tokScn && tokScn.classList.add("acad-tok-pop");
      if (u >= 0.76) tokSub && tokSub.classList.add("acad-tok-pop");
    } else if (stage === 2) {
      // 3. Dual World Dynamics: IDM (future-first) & FDM (action-first)
      if (u < 0.5) {
        subIdm && subIdm.classList.add("acad-tok-pop");
        if (u < 0.24) {
          const p = easeOutCubic(u / 0.24);
          setPulse(158, 138 - 12 * p, 1 - 0.35 * p);
        } else {
          setPulse(158, 126, 0);
        }
      } else {
        subFdm && subFdm.classList.add("acad-tok-pop");
        if (u < 0.74) {
          const p = easeOutCubic((u - 0.5) / 0.24);
          setPulse(442, 138 - 12 * p, 1 - 0.35 * p);
        } else {
          setPulse(442, 126, 0);
        }
      }
    } else {
      // 4. Action Expert: Visible K/V transfer + Straight Euler ODE (tau: 1 -> 0)
      if (vlmAttn) vlmAttn.classList.add("acad-layer-hit");
      if (u < 0.34) {
        const p = easeOutCubic(u / 0.34);
        setPulse(566 + 120 * p, 251, u < 0.07 ? u / 0.07 : 1);
        if (u > 0.24 && expAttn) expAttn.classList.add("acad-layer-hit");
      } else if (u < 0.54) {
        const p = easeOutCubic((u - 0.34) / 0.2);
        setPulse(788, 368 - 26 * p, 1);
        if (expDelta) expDelta.classList.add("acad-layer-hit");
        if (expAttn) expAttn.classList.add("acad-layer-hit");
      } else {
        if (expAttn) expAttn.classList.add("acad-layer-hit");
        const p = easeOutCubic((u - 0.54) / 0.36);
        const y = 200 - 74 * Math.min(1, p);
        setPulse(788, y, u > 0.9 ? (1 - u) / 0.1 : 1);

        if (y <= 190 && ticks[0]) ticks[0].classList.add("acad-tick-lit");
        if (y <= 173 && ticks[1]) ticks[1].classList.add("acad-tick-lit");
        if (y <= 156 && ticks[2]) ticks[2].classList.add("acad-tick-lit");
        if (y <= 139 && ticks[3]) ticks[3].classList.add("acad-tick-lit");
        if (u >= 0.78 && actOut) actOut.classList.add("acad-tok-pop");
      }
    }

    requestAnimationFrame(tick);
  };

  requestAnimationFrame(tick);
}

/* ==========================================================================
   Figure 6 — Interactive Attention Masking Board (FDM / IDM / Inference)
   ========================================================================== */

const ATTN_PALETTE = {
  ctx: { fill: "#dcead2", stroke: "#97ad89" },
  txt: { fill: "#f2e2c2", stroke: "#bda57c" },
  fast: { fill: "#ddd0c4", stroke: "#a39181" },
  img: { fill: "#f7d7df", stroke: "#c894a1" },
  act: { fill: "#eec49a", stroke: "#bc8755" },
};

const ATTN_DEFAULT_NOTE =
  '<strong>Full-attention layers shown</strong> (Qwen3.5 3:1 hybrid backbone; expert state token <em>q<sub>t</sub></em> omitted) &middot; Hover any query block to inspect its attention mask, or toggle optional stages in <em>Inference</em>.';

const ATTN_NOTES = {
  "fdm:ctx":
    "<strong>FDM &middot; Context Prefix Queries:</strong> Causal self-attention across execution history (&le;32 frames), synchronized step-<em>t</em> camera views, task instruction, and robot state.",
  "fdm:txt":
    "<strong>FDM &middot; Text Reasoning Queries:</strong> Autoregressively attend to the context prefix and preceding reasoning tokens (Memory &rarr; Scene Caption &rarr; Subtask).",
  "fdm:fast":
    "<strong>FDM &middot; FAST Action Queries:</strong> Discrete action tokens precede future views in action-first training, attending causally to Context, Text reasoning, and prior FAST tokens.",
  "fdm:img":
    "<strong>FDM &middot; Future Image Queries (IBQ):</strong> Predict visual consequences at <em>t + H</em> conditioned causally on Context, Text reasoning, and preceding FAST action tokens.",
  "fdm:act":
    "<strong>FDM &middot; Action Expert Queries:</strong> Restricted to VLM tokens before the action-start marker (<strong>Context + Text</strong>) with 2&times;2 bidirectional chunk attention; teacher-forced FAST &amp; future Images (<strong>&times;</strong>) are excluded.",
  "idm:ctx":
    "<strong>IDM &middot; Context Prefix Queries:</strong> Causal self-attention across execution history (&le;32 frames), synchronized step-<em>t</em> camera views, task instruction, and robot state.",
  "idm:txt":
    "<strong>IDM &middot; Text Reasoning Queries:</strong> Autoregressively attend to the context prefix and preceding reasoning tokens before imagining target future frames.",
  "idm:img":
    "<strong>IDM &middot; Future Image Queries (IBQ):</strong> Placed <em>before</em> actions in future-first training, envisioning target visual states at <em>t + H</em> from Context and Text reasoning.",
  "idm:fast":
    "<strong>IDM &middot; FAST Action Queries:</strong> Inverse-dynamics discrete action tokens attend causally to Context, Text reasoning, and the preceding teacher-forced future-image tokens.",
  "idm:act":
    "<strong>IDM &middot; Action Expert Queries:</strong> Future-image tokens precede the action marker and remain <strong>visible</strong> in <em>Z<sub>t</sub></em> to guide flow denoising; only teacher-forced FAST tokens (<strong>&times;</strong>) are excluded.",
  "inf:ctx":
    "<strong>Inference &middot; Context Prefix Queries:</strong> Prefilled in a single pass and cached in K/V memory across autoregressive decoding and multi-step Euler ODE integration.",
  "inf:txt":
    "<strong>Inference &middot; Text Reasoning Queries (Optional):</strong> Decoded before action generation when explicit memory/subtask reasoning is enabled; skipped in direct reactive control.",
  "inf:img":
    "<strong>Inference &middot; Future Image Queries (Optional):</strong> Generated before the action expert in future-first (IDM) foresight mode; omitted in action-first and direct deployment.",
};

function initAttentionMaskBoard() {
  const board = document.getElementById("attn-mask-board");
  if (!board) return;

  const svgFdm = document.getElementById("attn-svg-fdm");
  const svgIdm = document.getElementById("attn-svg-idm");
  const svgInf = document.getElementById("attn-svg-inf");
  const readout = document.getElementById("attn-readout");
  const modeTag = document.getElementById("attn-inf-mode");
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
      return "<strong>Inference &middot; Action Expert Queries:</strong> Reuses cached VLM K/V (<strong>Context + Text + Images</strong>) across Euler ODE steps (&tau;: 1 &rarr; 0) with bidirectional chunk attention, matching IDM training.";
    }
    if (state.text && !state.images) {
      return "<strong>Inference &middot; Action Expert Queries (Action-First):</strong> Future images omitted; reuses cached <strong>Context + Text</strong> K/V across Euler ODE steps (&tau;: 1 &rarr; 0), matching FDM training's visible context.";
    }
    if (!state.text && state.images) {
      return "<strong>Inference &middot; Action Expert Queries (Visual Foresight):</strong> Text omitted; conditions continuous flow denoising on cached <strong>Context + Future Image</strong> K/V and bidirectional chunk attention.";
    }
    return "<strong>Inference &middot; Action Expert Queries (Direct &middot; 128.6 ms):</strong> Both optional stages omitted; integrates continuous actions immediately from <strong>Context Prefix</strong> K/V alone.";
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
    const outlineNodes = new Map();

    blocks.forEach((b) => {
      const gRow = el("g", { class: "attn-row-group", "data-block": b.key });
      const pal = ATTN_PALETTE[b.key];

      // Left row label (1 or 2 lines, vertically centered on block)
      const midY = Y0 + (b.start + b.count / 2) * P;
      if (b.rowLines.length === 2) {
        const t1 = el("text", {
          x: X0 - 7,
          y: midY - 2.6,
          "text-anchor": "end",
          "font-family": "Literata, Georgia, serif",
          "font-size": "9.8",
          fill: "#262420",
        });
        t1.textContent = b.rowLines[0];
        gRow.appendChild(t1);

        const isOpt = b.rowLines[1].startsWith("(");
        const t2 = el("text", {
          x: X0 - 7,
          y: midY + 9.0,
          "text-anchor": "end",
          "font-family": "Literata, Georgia, serif",
          "font-size": isOpt ? "8.5" : "9.8",
          "font-style": isOpt ? "italic" : "normal",
          fill: isOpt ? "#746f66" : "#262420",
        });
        t2.textContent = b.rowLines[1];
        gRow.appendChild(t2);
      }

      // Matrix cells for rows in block b
      for (let r = b.start; r < b.start + b.count; r += 1) {
        for (let c = 0; c < totalN; c += 1) {
          const cb = tokBlock[c];
          const cx = X0 + c * P + 0.9;
          const cy = Y0 + r * P + 0.9;
          const cw = P - 1.8;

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
                rx: 1.7,
                fill: pal.fill,
                stroke: pal.stroke,
                "stroke-width": 0.85,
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
                rx: 1.7,
                fill: "#fffefb",
                stroke: "#d6cfc3",
                "stroke-width": 0.85,
              })
            );
            const mx = X0 + (c + 0.5) * P;
            const my = Y0 + (r + 0.5) * P;
            const d = 2.45;
            gRow.appendChild(
              el("path", {
                class: "attn-ex-cross",
                d: `M ${mx - d} ${my - d} L ${mx + d} ${my + d} M ${mx + d} ${my - d} L ${mx - d} ${my + d}`,
                stroke: "#7a7368",
                "stroke-width": 1.2,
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
                rx: 1.7,
                fill: "#faf8f3",
                stroke: "#e6e1d6",
                "stroke-width": 0.8,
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
        rx: 2.5,
        fill: "none",
        stroke: "#1f4b6e",
        "stroke-width": 1.4,
      });
      outlineLayer.appendChild(outline);
      outlineNodes.set(b.key, outline);

      gRow.addEventListener("mouseenter", () => {
        svg.classList.add("has-hover");
        gRow.classList.add("is-hovered");
        outline.style.opacity = "1";

        // Highlight visible column headers for this query block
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

    // Block divider hairlines + crisp dark Action Expert boundary
    for (let i = 1; i < blocks.length; i += 1) {
      const b = blocks[i];
      const isExp = !b.isVlm;
      const posX = X0 + b.start * P;
      const posY = Y0 + b.start * P;
      const stroke = isExp ? "#2c2924" : "#b7b0a2";
      const sw = isExp ? 1.45 : 0.95;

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

    // Bottom column labels
    const colBaseY = Y0 + totalN * P + 14;
    blocks.forEach((b) => {
      const gCol = el("g", { class: "attn-col-lbl" });
      const midX = X0 + (b.start + b.count / 2) * P;
      const t = el("text", {
        x: midX,
        y: colBaseY,
        "text-anchor": "middle",
        "font-family": "Inter, -apple-system, sans-serif",
        "font-size": "8.9",
        "letter-spacing": "-0.01em",
        fill: "#3a3630",
      });
      t.textContent = b.colLabel;
      gCol.appendChild(t);

      if (b.colSub) {
        const ts = el("text", {
          x: midX,
          y: colBaseY + 9.4,
          "text-anchor": "middle",
          "font-family": "Literata, Georgia, serif",
          "font-size": "8.0",
          "font-style": "italic",
          fill: "#78736a",
        });
        ts.textContent = b.colSub;
        gCol.appendChild(ts);
      }

      colLabelNodes.set(b.key, gCol);
      colsLayer.appendChild(gCol);
    });

    // Dynamic K/V cache summary pill at the bottom of Inference panel
    if (panelKey === "inf") {
      const parts = ["Context"];
      if (state.text) parts.push("Text");
      if (state.images) parts.push("Images");
      const rhs = `${parts.join(" + ")}${parts.length === 1 ? " only" : ""}`;

      const pillG = el("g");
      pillG.appendChild(
        el("rect", {
          x: 16,
          y: 214,
          width: 242,
          height: 18.5,
          rx: 9.25,
          fill: "#f3f7fa",
          stroke: "#cbd8e5",
          "stroke-width": 1,
        })
      );
      const pt = el("text", {
        x: 137,
        y: 226.2,
        "text-anchor": "middle",
        "font-family": "Inter, sans-serif",
        "font-size": "9.3",
        "font-weight": "600",
        fill: "#1f4b6e",
      });
      const tPre = el("tspan", {});
      tPre.textContent = "Visible ";
      const tZ = el("tspan", { "font-family": "Literata, Georgia, serif", "font-style": "italic", "font-size": "10.2" });
      tZ.textContent = "Z";
      const tSub = el("tspan", { dy: "2", "font-size": "7.2" });
      tSub.textContent = "t";
      const tRest = el("tspan", { dy: "-2" });
      tRest.textContent = ` \u2190 ${rhs}`;
      pt.appendChild(tPre);
      pt.appendChild(tZ);
      pt.appendChild(tSub);
      pt.appendChild(tRest);
      pillG.appendChild(pt);
      colsLayer.appendChild(pillG);
    }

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
        rowLines: ["Text reasoning", "(optional)"],
        colLabel: "Text",
        colSub: "(opt.)",
        isVlm: true,
      });
    }
    if (state.images) {
      infBlocks.push({
        key: "img",
        count: 2,
        rowLines: ["Image tokens", "(optional)"],
        colLabel: "Images",
        colSub: "(opt.)",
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

    renderMatrix(svgInf, "inf", infBlocks, { X0: 86, Y0: 6, P: 19, viewW: 268 });

    if (modeTag) {
      if (state.text && state.images) modeTag.textContent = "Text + Images";
      else if (state.text) modeTag.textContent = "Text only";
      else if (state.images) modeTag.textContent = "Images only";
      else modeTag.textContent = "Direct (128.6 ms)";
    }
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
    { X0: 68, Y0: 6, P: 19, viewW: 280 }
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
    { X0: 68, Y0: 6, P: 19, viewW: 280 }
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
