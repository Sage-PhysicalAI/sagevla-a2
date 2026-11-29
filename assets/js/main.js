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

const SEGMENTS = [
  {
    mem: '"None — episode start."',
    scn: '"Blue plate is empty in the center; beef rests on the left stand; two bread slices sit in the right rack."',
    sub: '"Pick the first slice of bread from the rack with the right arm."',
  },
  {
    mem: '"Pick the first slice of bread from the rack with the right arm."',
    scn: '"Right gripper holds a bread slice above the table; blue plate is empty; one slice remains in the rack."',
    sub: '"Place the bread slice onto the blue plate with the right arm."',
  },
  {
    mem: '"Place the bread slice on the blue plate with the right arm."',
    scn: '"Bread rests on the blue plate; beef is on the left stand, one slice left in the rack."',
    sub: '"Pick the piece of beef from the wooden stand with the left arm."',
  },
  {
    mem: '"Pick the piece of beef from the wooden stand with the left arm."',
    scn: '"Left gripper holds the beef patty above the plate; bottom bread slice rests on the blue plate."',
    sub: '"Place the beef patty on top of the bread slice with the left arm."',
  },
  {
    mem: '"Place the beef patty on top of the bread slice with the left arm."',
    scn: '"Beef rests on the bottom bread slice on the blue plate; right gripper holds the remaining bread slice."',
    sub: '"Place the top bread slice onto the sandwich with the right arm."',
  },
];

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
    bimanual: true,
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
    bimanual: true,
  },
  fast: {
    name: "Source: FastUMI",
    rot: "Quat.",
    axes: ["F", "L", "U"],
    foot: "Gripper: \u2191 Open \u00b7 Single / [left, right]",
    opRot: "Quat. \u2192 Relative 6D",
    opAxes: "(F, L, U) aligned \u2713",
    opMisc: "Keep g \u00b7 Pad unused slots",
    vecNote: "10/20-D active \u00b7 padded",
    bimanual: true,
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
    bimanual: false,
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

    if (slotRight && slotRightBg && slotRightTitle) {
      if (s.bimanual) {
        slotRight.setAttribute("opacity", "1");
        slotRightBg.setAttribute("fill", "#e8f2ec");
        slotRightBg.setAttribute("stroke", "#46755d");
        slotRightBg.removeAttribute("stroke-dasharray");
        slotRightTitle.textContent = "Right Arm \u00b7 10-D";
        slotRightTitle.setAttribute("fill", "#1f4733");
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
  const cells = document.querySelectorAll("[data-seg-idx]");
  const mem = document.getElementById("sf-mem");
  const scn = document.getElementById("sf-scn");
  const sub = document.getElementById("sf-sub");
  if (!cells.length || !mem) return;

  cells.forEach((c) => {
    c.addEventListener("click", () => {
      const item = SEGMENTS[parseInt(c.getAttribute("data-seg-idx") || "0", 10)];
      if (!item) return;
      cells.forEach((x) => x.classList.toggle("is-active", x === c));
      mem.textContent = item.mem;
      scn.textContent = item.scn;
      sub.textContent = item.sub;
    });
  });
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
