/* ==========================================================================
   InternVLA-A2 — Left-Aligned Monograph Interactive Logic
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
      "<strong>Direct Reactive Mode:</strong> Skips autoregressive text and image decoding so the action expert integrates from noise immediately—achieving <strong>91.1%</strong> on continuous liquid pouring.",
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
      "<strong>Deliberate Reasoning Mode:</strong> Generates explicit <em>Memory \u2192 Scene \u2192 Subtask</em> tokens before action denoising—lifting multi-step sandwich assembly from <strong>10.0% to 70.0%</strong>.",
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
    desc: "Uses visual history of an initial missed grasp to adjust height and succeed on 93.3% of second attempts.",
    prompt: '"Pick up the nail."',
    video: "assets/videos/memory_nail_grasp.mp4",
    poster: "",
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
    header: "ARX Dual-Arm \u00b7 Fine-Tuning",
    title: "Deformable Data Cable Untangling",
    desc: "Tracks changing cable crossings across sequential pulls and selects new grasp locations when a pull fails to separate them.",
    prompt: '"Separate the intertwined black and white data cables."',
    video: "assets/videos/ft_cable_untangling.mp4",
    poster: "assets/img/posters/poster_cable_untangle.png",
  },
  mof_reaction: {
    header: "Dual-Arm Wet-Lab \u00b7 Fine-Tuning",
    title: "Automated MOF Chemical Reaction Setup",
    desc: "High-precision laboratory glassware manipulation throughout a multi-stage chemical synthesis procedure.",
    prompt: '"Complete the metal\u2013organic framework (MOF) reagent setup."',
    video: "assets/videos/ft_mof_reaction.mp4",
    poster: "assets/img/posters/poster_mof_reaction.png",
  },
  wuji_hand: {
    header: "Wuji Dexterous Hand \u00b7 Fine-Tuning",
    title: "High-DoF Dexterous Hand Manipulation",
    desc: "Adapting the pretrained representation to multi-fingered dexterous manipulation.",
    prompt: '"Execute multi-fingered dexterous manipulation."',
    video: "assets/videos/ft_wuji_dexterous.mp4",
    poster: "",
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
  const videoPane = document.getElementById("hero-video-pane");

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

    if (videoPane) {
      const src = videoPane.getAttribute("data-teaser-src");
      const vid = videoPane.querySelector("video");
      if (src && vid) {
        vid.addEventListener("loadeddata", () => videoPane.classList.add("is-ready"), { once: true });
        vid.addEventListener(
          "error",
          () => {
            videoPane.classList.remove("is-ready");
            vid.removeAttribute("src");
          },
          { once: true }
        );
        vid.src = src;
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
  const video = document.getElementById("ge-video");
  if (!root || !video || !Array.isArray(episodes) || !episodes.length) return;

  const epTabs = Array.from(root.querySelectorAll("[data-ge-ep]"));
  const speedBtns = Array.from(root.querySelectorAll("[data-ge-speed]"));
  const prevBtn = document.getElementById("ge-prev");
  const nextBtn = document.getElementById("ge-next");
  const playBtn = document.getElementById("ge-play");
  const playOverlay = document.getElementById("ge-play-overlay");
  const videoWrap = document.getElementById("ge-video-wrap");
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
  const timeAxis = document.getElementById("ge-time-axis");
  const highlightNote = document.getElementById("ge-highlight-note");
  const epRef = document.getElementById("ge-ep-ref");

  const SVG_W = 820;
  const SVG_H = 82;
  const PAD_Y_TOP = 11;
  const PAD_Y_BOT = 71;

  let currentEp = episodes[0];
  let currentSegIdx = 0;
  let currentSpeed = currentEp.defaultSpeed || 1;
  let userPaused = false;
  let isScrubbing = false;
  let rafId = null;

  // Dynamic SVG element refs (updated at 60fps without rebuilding the SVG DOM)
  let svgActiveBand = null;
  let svgPlayLine = null;
  let svgPlayDot = null;

  const armShort = (arm) => {
    if (arm === "Left Arm") return "L";
    if (arm === "Right Arm") return "R";
    if (arm === "Both Arms") return "L+R";
    if (arm === "Single Arm") return "Arm";
    return "";
  };

  const applyPlaybackRate = () => {
    const base = currentEp.baseSpeed || 1;
    const rate = Math.max(0.25, Math.min(8, currentSpeed / base));
    video.playbackRate = rate;
    speedBtns.forEach((b) => {
      b.classList.toggle("is-active", Number(b.getAttribute("data-ge-speed")) === currentSpeed);
    });
    if (syncTag) syncTag.textContent = `3-View Sync \u00b7 ${currentSpeed}\u00d7`;
  };

  const syncPlayUi = (playing) => {
    if (videoWrap) videoWrap.classList.toggle("is-playing", playing);
    if (liveDot) liveDot.classList.toggle("is-playing", playing);
    if (playBtn) {
      playBtn.classList.toggle("is-playing", playing);
      playBtn.innerHTML = playing ? "&#10074;&#10074; Pause" : "&#9654; Play";
    }
  };

  const getVideoDuration = () => {
    if (Number.isFinite(video.duration) && video.duration > 0) return video.duration;
    return currentEp.videoDurationSec || currentEp.durationSec || 1;
  };

  const frameFromVideoTime = (tSec) => {
    const dur = getVideoDuration();
    const frac = Math.max(0, Math.min(0.999999, tSec / Math.max(0.01, dur)));
    return Math.min(currentEp.totalFrames - 1, Math.floor(frac * currentEp.totalFrames));
  };

  const videoTimeFromFrame = (frame) => {
    const dur = getVideoDuration();
    const frac = Math.max(0, Math.min(0.999, frame / Math.max(1, currentEp.totalFrames)));
    return frac * dur;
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

    svg += `<line id="ge-svg-playline" x1="0" y1="2" x2="0" y2="${SVG_H - 2}" stroke="#151513" stroke-width="1.6" opacity="0.82" />`;
    svg += `<circle id="ge-svg-playdot" cx="0" cy="4.5" r="3.2" fill="#151513" />`;

    gripSvg.innerHTML = svg;
    svgActiveBand = document.getElementById("ge-svg-band");
    svgPlayLine = document.getElementById("ge-svg-playline");
    svgPlayDot = document.getElementById("ge-svg-playdot");
  };

  const updatePlayheadVisual = (frame) => {
    const T = Math.max(1, currentEp.totalFrames);
    const xPlay = ((frame / T) * SVG_W).toFixed(1);
    if (svgPlayLine) {
      svgPlayLine.setAttribute("x1", xPlay);
      svgPlayLine.setAttribute("x2", xPlay);
    }
    if (svgPlayDot) {
      svgPlayDot.setAttribute("cx", xPlay);
    }
    if (frameReadout) {
      const tReal = (frame / currentEp.fps).toFixed(1);
      frameReadout.textContent = `Frame ${frame.toLocaleString()} \u00b7 ${tReal} / ${currentEp.durationSec.toFixed(1)} s`;
    }
  };

  const renderSegmentCards = (segIdx, pulse) => {
    const ep = currentEp;
    const seg = ep.segments[segIdx];
    if (!seg) return;
    currentSegIdx = segIdx;

    if (segTrack) {
      Array.from(segTrack.children).forEach((el, i) => {
        el.classList.toggle("is-active", i === segIdx);
        el.setAttribute("aria-selected", i === segIdx ? "true" : "false");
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
    if (skillPill) {
      const isAction = seg.type === "action";
      skillPill.textContent = isAction ? `Skill: ${seg.skill || seg.shortLabel}` : seg.shortLabel;
      skillPill.className = `ge-pill ${isAction ? "ge-pill--skill" : "ge-pill--nonactive"}`;
    }
    if (armPill) armPill.textContent = seg.arm;
    if (outPill) {
      if (seg.type === "action" && seg.outcome === "success") {
        outPill.textContent = "Outcome: Success \u2713";
        outPill.className = "ge-pill ge-pill--out";
      } else {
        outPill.textContent = seg.type === "idle" ? "Idle Interval" : "Transition";
        outPill.className = "ge-pill ge-pill--out-muted";
      }
    }

    if (memEl) {
      if (seg.mem) {
        memEl.textContent = `"${seg.mem}"`;
        memEl.classList.remove("is-empty");
      } else {
        memEl.textContent = "Empty \u2014 no active manipulation step completed yet.";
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

    if (pulse && inspectEl) {
      inspectEl.classList.remove("is-switching");
      void inspectEl.offsetWidth;
      inspectEl.classList.add("is-switching");
    }
  };

  const syncFromFrame = (frame, pulse) => {
    updatePlayheadVisual(frame);
    const hitIdx = currentEp.segments.findIndex((s) => frame >= s.startFrame && frame < s.endFrame);
    const resolvedIdx = hitIdx >= 0 ? hitIdx : currentEp.segments.length - 1;
    if (resolvedIdx !== currentSegIdx) {
      renderSegmentCards(resolvedIdx, pulse);
    }
  };

  const startRafLoop = () => {
    if (rafId !== null) return;
    const tick = () => {
      if (!isScrubbing) {
        syncFromFrame(frameFromVideoTime(video.currentTime), true);
      }
      if (!video.paused && !video.ended) {
        rafId = requestAnimationFrame(tick);
      } else {
        rafId = null;
      }
    };
    rafId = requestAnimationFrame(tick);
  };

  const stopRafLoop = () => {
    if (rafId !== null) {
      cancelAnimationFrame(rafId);
      rafId = null;
    }
  };

  const seekToFrame = (frame) => {
    const clamped = Math.max(0, Math.min(currentEp.totalFrames - 1, frame));
    const targetTime = videoTimeFromFrame(clamped);
    if (video.readyState >= 1) {
      video.currentTime = targetTime;
    } else {
      video.addEventListener("loadedmetadata", () => {
        video.currentTime = videoTimeFromFrame(clamped);
      }, { once: true });
    }
    syncFromFrame(clamped, false);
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
      const widthCls = pct < 4 ? " ge-seg-btn--tiny" : pct < 7.5 ? " ge-seg-btn--narrow" : "";
      btn.className = `ge-seg-btn ${isAction ? "ge-seg-btn--action" : "ge-seg-btn--nonactive"}${widthCls}${idx === currentSegIdx ? " is-active" : ""}`;
      btn.style.width = `${pct.toFixed(4)}%`;
      btn.setAttribute("role", "tab");
      btn.setAttribute("aria-selected", idx === currentSegIdx ? "true" : "false");
      btn.title = `Step ${idx + 1}: ${s.shortLabel} [${s.startFrame}, ${s.endFrame}) \u2014 ${s.sub}`;
      const shortArm = armShort(s.arm);
      const topTxt = pct < 7.5 ? `${idx + 1}` : shortArm ? `${idx + 1} \u00b7 ${shortArm}` : `${idx + 1}`;
      const lblTxt = s.shortLabel === "Transition" && pct < 14 ? "Trans." : s.shortLabel;
      btn.innerHTML = `<span class="ge-seg-btn__top">${topTxt}</span><span class="ge-seg-btn__lbl">${lblTxt}</span>`;
      btn.addEventListener("click", () => {
        seekToFrame(s.startFrame);
        renderSegmentCards(idx, false);
      });
      segTrack.appendChild(btn);
    });
  };

  const loadEpisode = (epId, autoStart) => {
    const found = episodes.find((e) => e.id === epId) || episodes[0];
    currentEp = found;
    currentSegIdx = 0;
    currentSpeed = found.defaultSpeed || 1;
    stopRafLoop();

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

    if (legendEl) {
      if (found.grippers.bimanual) {
        legendEl.innerHTML =
          '<span class="ge-leg-item"><i class="ge-leg-swatch ge-leg-swatch--l"></i>Left Gripper</span>' +
          '<span class="ge-leg-item"><i class="ge-leg-swatch ge-leg-swatch--r"></i>Right Gripper</span>' +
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
    updatePlayheadVisual(0);

    video.pause();
    video.poster = found.poster;
    if (video.getAttribute("src") !== found.video) {
      video.setAttribute("src", found.video);
      video.load();
    } else {
      video.currentTime = 0;
    }
    applyPlaybackRate();

    if (autoStart && !userPaused) {
      video.play().catch(() => syncPlayUi(false));
    } else {
      syncPlayUi(false);
    }
  };

  const togglePlay = () => {
    if (video.paused) {
      userPaused = false;
      applyPlaybackRate();
      video.play().catch(() => syncPlayUi(false));
    } else {
      userPaused = true;
      video.pause();
    }
  };

  video.addEventListener("play", () => {
    applyPlaybackRate();
    syncPlayUi(true);
    startRafLoop();
  });
  video.addEventListener("pause", () => {
    syncPlayUi(false);
    stopRafLoop();
  });
  video.addEventListener("loadedmetadata", () => {
    applyPlaybackRate();
    syncFromFrame(frameFromVideoTime(video.currentTime), false);
  });
  video.addEventListener("timeupdate", () => {
    if (!isScrubbing && video.paused) {
      syncFromFrame(frameFromVideoTime(video.currentTime), false);
    }
  });

  if (videoWrap) {
    videoWrap.addEventListener("click", (e) => {
      if (e.target === playOverlay || (playOverlay && playOverlay.contains(e.target))) return;
      togglePlay();
    });
  }
  if (playOverlay) playOverlay.addEventListener("click", togglePlay);
  if (playBtn) playBtn.addEventListener("click", togglePlay);

  if (prevBtn) {
    prevBtn.addEventListener("click", () => {
      const nextIdx = (currentSegIdx - 1 + currentEp.segments.length) % currentEp.segments.length;
      seekToFrame(currentEp.segments[nextIdx].startFrame);
      renderSegmentCards(nextIdx, false);
    });
  }
  if (nextBtn) {
    nextBtn.addEventListener("click", () => {
      const nextIdx = (currentSegIdx + 1) % currentEp.segments.length;
      seekToFrame(currentEp.segments[nextIdx].startFrame);
      renderSegmentCards(nextIdx, false);
    });
  }

  speedBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      currentSpeed = Number(btn.getAttribute("data-ge-speed")) || 1;
      applyPlaybackRate();
    });
  });

  epTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      userPaused = false;
      loadEpisode(tab.getAttribute("data-ge-ep"), true);
    });
  });

  // Click and drag scrubbing directly on the gripper waveform SVG
  if (gripSvg) {
    const scrubAtClientX = (clientX) => {
      const rect = gripSvg.getBoundingClientRect();
      if (!rect.width) return;
      const frac = Math.max(0, Math.min(0.999, (clientX - rect.left) / rect.width));
      const frame = Math.floor(frac * currentEp.totalFrames);
      seekToFrame(frame);
    };
    gripSvg.addEventListener("pointerdown", (e) => {
      isScrubbing = true;
      gripSvg.setPointerCapture(e.pointerId);
      scrubAtClientX(e.clientX);
    });
    gripSvg.addEventListener("pointermove", (e) => {
      if (!isScrubbing) return;
      scrubAtClientX(e.clientX);
    });
    const endScrub = (e) => {
      if (!isScrubbing) return;
      isScrubbing = false;
      if (gripSvg.hasPointerCapture(e.pointerId)) {
        gripSvg.releasePointerCapture(e.pointerId);
      }
    };
    gripSvg.addEventListener("pointerup", endScrub);
    gripSvg.addEventListener("pointercancel", endScrub);
  }

  // Auto-play muted when scrolled into view; pause when scrolled out
  if ("IntersectionObserver" in window) {
    const obs = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        if (entry.isIntersecting) {
          if (!userPaused && video.paused) {
            applyPlaybackRate();
            video.play().catch(() => syncPlayUi(false));
          }
        } else if (!video.paused) {
          video.pause();
        }
      },
      { threshold: 0.25 }
    );
    obs.observe(root);
  }

  loadEpisode(episodes[0].id, false);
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
    document.querySelectorAll("[data-zoom]").forEach((el) => {
      el.addEventListener("click", () => {
        const img = el.querySelector("img");
        if (!img) return;
        target.src = img.src;
        target.alt = img.alt || "";
        const fig = el.closest(".m-figure");
        const cap = fig ? fig.querySelector(".m-caption") : null;
        if (capEl) capEl.textContent = cap ? cap.textContent.trim() : "";
        overlay.classList.add("is-open");
      });
    });
    overlay.addEventListener("click", (e) => {
      if (e.target !== target) overlay.classList.remove("is-open");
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
      try {
        await navigator.clipboard.writeText(bibSrc.textContent.trim());
        copyBtn.textContent = "Copied";
        setTimeout(() => {
          copyBtn.textContent = "Copy BibTeX";
        }, 1600);
      } catch (_) {
        copyBtn.textContent = "Error";
      }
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
      return "<strong>Inference &middot; Action Expert Queries:</strong> Reuses cached VLM K/V (<strong>Context + Text + Images</strong>) across Euler ODE steps (&tau;: 1 &rarr; 0) with bidirectional chunk attention—matching IDM training.";
    }
    if (state.text && !state.images) {
      return "<strong>Inference &middot; Action Expert Queries (Action-First):</strong> Future images omitted; reuses cached <strong>Context + Text</strong> K/V across Euler ODE steps (&tau;: 1 &rarr; 0)—matching FDM training's visible context.";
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
