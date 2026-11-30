#!/usr/bin/env python3
"""Export real CapCap-annotated multi-view episode composites and gripper traces
for the interactive Grounded Episode Inspector on the InternVLA-A2 project page.

Reads directly from /internvla/Official_Manipulation_Data (meta/annotations.jsonl,
meta/episodes_language.jsonl, meta/info.json, parquet states, and MP4 videos),
renders crop-free 3-view composites (global view on top, secondary/wrist views
below) for each segment's start (anchor) and end (outcome) frame, and writes
assets/js/grounded_episodes.js with real segment metadata and normalized
proprioceptive gripper traces (canonical: 1.0 = open, 0.0 = closed).
"""

from __future__ import annotations

import json
import re
from pathlib import Path

import av
import numpy as np
import pyarrow.parquet as pq
from PIL import Image, ImageDraw, ImageFont

SITE_ROOT = Path(__file__).resolve().parent.parent
OUT_IMG_ROOT = SITE_ROOT / "assets" / "img" / "grounded"
OUT_JS = SITE_ROOT / "assets" / "js" / "grounded_episodes.js"

EPISODE_SPECS = [
    {
        "id": "beef_sandwich",
        "tab_title": "Beef Sandwich",
        "tab_sub": "ARX-LIFT2",
        "source_label": "InternVLA-real · ARX-LIFT2",
        "embodiment": "Bimanual Joint Robot",
        "episode_ref": "Make_a_beef_sandwich · ep #11",
        "root": "/internvla/Official_Manipulation_Data/real/InternVLA-real/arx_lift2/Make_a_beef_sandwich",
        "episode_index": 11,
        "cams": [
            ("images.rgb.head", "Head Cam"),
            ("images.rgb.hand_left", "Left Wrist"),
            ("images.rgb.hand_right", "Right Wrist"),
        ],
        "gripper_mode": "arx_open_high",  # 0=closed, 5=open
        "highlight_note": "Alternating bimanual Pick/Place sequence with sharp dual-gripper cycles locked to every segment boundary.",
        "default_seg": 2,
    },
    {
        "id": "fold_tshirt",
        "tab_title": "Fold T-Shirt",
        "tab_sub": "ARX-ACONE",
        "source_label": "InternVLA-real · ARX-ACONE",
        "embodiment": "Bimanual Deformable",
        "episode_ref": "Fold_the_clothes · ep #13",
        "root": "/internvla/Official_Manipulation_Data/real/InternVLA-real/arx_acone/Fold_the_clothes",
        "episode_index": 13,
        "cams": [
            ("images.rgb.head", "Head Cam"),
            ("images.rgb.hand_left", "Left Wrist"),
            ("images.rgb.hand_right", "Right Wrist"),
        ],
        "gripper_mode": "arx_close_high",  # -3.36=open, 0=closed (visually verified)
        "highlight_note": "Deformable-object folding: segment boundaries track lasting garment state changes across intermediate regrasps.",
        "default_seg": 1,
    },
    {
        "id": "hifi_pens",
        "tab_title": "Pack Pens",
        "tab_sub": "HiFi-UMI",
        "source_label": "HiFi-UMI-2K · Handheld UMI",
        "embodiment": "Bimanual Handheld (EEF 6D)",
        "episode_ref": "chunk-0000/part-0000 · ep #26",
        "root": "/internvla/Official_Manipulation_Data/real/HiFi-UMI-2K/chunk-0000/part-0000",
        "episode_index": 26,
        "cams": [
            ("observation.images.head_main", "Head Main"),
            ("observation.images.left_hand_up", "Left Hand"),
            ("observation.images.right_hand_up", "Right Hand"),
        ],
        "gripper_mode": "hifi_umi",  # state[19]=left, state[9]=right, larger=open
        "highlight_note": "Handheld bimanual coordination: left gripper holds the pouch open while right gripper picks and inserts two pens.",
        "default_seg": 3,
    },
    {
        "id": "droid_drawer",
        "tab_title": "Kitchen Drawer",
        "tab_sub": "DROID",
        "source_label": "DROID 1.0.1 · Franka Panda",
        "embodiment": "Single-Arm Robot (EEF Euler)",
        "episode_ref": "droid_1.0.1 · ep #586",
        "root": "/internvla/Official_Manipulation_Data/real/droid_1.0.1",
        "episode_index": 586,
        "cams": [
            ("observation.images.exterior_1_left", "Exterior 1"),
            ("observation.images.wrist_left", "Wrist Cam"),
            ("observation.images.exterior_2_left", "Exterior 2"),
        ],
        "gripper_mode": "droid",  # 0=open, 1=closed -> 1-g
        "highlight_note": "In-the-wild single-arm kitchen episode combining Pick, Place, Push, and Transition/Idle memory retention.",
        "default_seg": 2,
    },
]


def load_font(size: int) -> ImageFont.FreeTypeFont | ImageFont.ImageFont:
    candidates = [
        "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf",
        "/usr/share/fonts/truetype/liberation/LiberationSans-Bold.ttf",
        "/usr/share/fonts/truetype/freefont/FreeSansBold.ttf",
    ]
    try:
        import matplotlib
        candidates.insert(0, str(Path(matplotlib.__file__).parent / "mpl-data/fonts/ttf/DejaVuSans-Bold.ttf"))
    except Exception:
        pass
    for path in candidates:
        if Path(path).exists():
            return ImageFont.truetype(path, size=size)
    return ImageFont.load_default()


FONT_BADGE = load_font(12)


def load_ep_meta(root: Path, ep_idx: int) -> dict:
    for ef in sorted((root / "meta" / "episodes").rglob("*.parquet")):
        t = pq.read_table(ef)
        loc = np.flatnonzero(t["episode_index"].to_numpy() == ep_idx)
        if len(loc):
            idx = int(loc[0])
            return {col: t[col][idx].as_py() for col in t.column_names}
    raise ValueError(f"Episode {ep_idx} not found in {root}")


def load_annotation(root: Path, ep_idx: int) -> dict:
    with (root / "meta" / "annotations.jsonl").open("r", encoding="utf-8") as f:
        for line in f:
            obj = json.loads(line)
            if (obj.get("source") or {}).get("episode_index") == ep_idx:
                return obj
    raise ValueError(f"Annotation for ep {ep_idx} not found in {root}")


def load_clean_instruction(root: Path, ep_idx: int, fallback: str) -> str:
    lp = root / "meta" / "episodes_language.jsonl"
    if lp.exists():
        with lp.open("r", encoding="utf-8") as f:
            for line in f:
                obj = json.loads(line)
                if obj.get("episode_index") == ep_idx:
                    insts = obj.get("instructions") or []
                    if insts and isinstance(insts[0], str) and insts[0].strip():
                        return insts[0].strip()
                    break
    return fallback


def decode_frames(root: Path, info: dict, ep_row: dict, cam_key: str, fps: float, frame_indices: list[int]) -> dict[int, Image.Image]:
    vpath = root / info["video_path"].format(
        video_key=cam_key,
        chunk_index=ep_row[f"videos/{cam_key}/chunk_index"],
        file_index=ep_row[f"videos/{cam_key}/file_index"],
    )
    from_ts = float(ep_row[f"videos/{cam_key}/from_timestamp"])
    container = av.open(str(vpath))
    stream = container.streams.video[0]
    tb = float(stream.time_base)
    results: dict[int, Image.Image] = {}
    for fi in sorted(set(frame_indices)):
        target_ts = from_ts + fi / float(fps)
        seek_pts = max(0, int((target_ts - 0.5) / tb))
        container.seek(seek_pts, stream=stream, backward=True, any_frame=False)
        best = None
        best_err = 1e9
        for frame in container.decode(stream):
            pts_s = float(frame.pts * tb) if frame.pts is not None else 0.0
            err = abs(pts_s - target_ts)
            if err < best_err:
                best_err = err
                best = frame.to_ndarray(format="rgb24")
            if pts_s > target_ts + 0.07:
                break
        if best is None:
            raise RuntimeError(f"Failed decoding frame {fi} from {vpath}")
        results[fi] = Image.fromarray(best)
    container.close()
    return results


def draw_badge(img: Image.Image, text: str) -> Image.Image:
    im = img.convert("RGBA")
    overlay = Image.new("RGBA", im.size, (0, 0, 0, 0))
    draw = ImageDraw.Draw(overlay)
    bbox = draw.textbbox((0, 0), text, font=FONT_BADGE)
    tw, th = bbox[2] - bbox[0], bbox[3] - bbox[1]
    pad_x, pad_y = 8, 4
    x0, y0 = 8, 8
    x1, y1 = x0 + tw + 2 * pad_x, y0 + th + 2 * pad_y
    draw.rounded_rectangle([x0, y0, x1, y1], radius=4, fill=(21, 21, 19, 196))
    draw.text((x0 + pad_x - bbox[0], y0 + pad_y - bbox[1]), text, font=FONT_BADGE, fill=(248, 246, 241, 248))
    return Image.alpha_composite(im, overlay).convert("RGB")


def render_composite(
    top_img: Image.Image,
    top_lbl: str,
    bl_img: Image.Image,
    bl_lbl: str,
    br_img: Image.Image,
    br_lbl: str,
    width: int = 720,
    gap: int = 3,
) -> Image.Image:
    """Crop-free 3-view composite: global view on top, two synchronized views below."""
    tw, th = top_img.size
    top_h = int(round(width * th / tw))
    max_top_h = 440
    if top_h > max_top_h:
        top_h = max_top_h
        top_w = int(round(top_h * tw / th))
        top_resized = draw_badge(top_img.resize((top_w, top_h), Image.Resampling.LANCZOS), top_lbl)
        top_panel = Image.new("RGB", (width, top_h), (20, 19, 17))
        top_panel.paste(top_resized, ((width - top_w) // 2, 0))
    else:
        top_panel = draw_badge(top_img.resize((width, top_h), Image.Resampling.LANCZOS), top_lbl)

    half_w = (width - gap) // 2
    right_w = width - half_w - gap
    bw, bh = bl_img.size
    bot_h = int(round(half_w * bh / bw))
    max_bot_h = 250
    if bot_h > max_bot_h:
        bot_h = max_bot_h
        sub_w = int(round(bot_h * bw / bh))
        bl_res = draw_badge(bl_img.resize((sub_w, bot_h), Image.Resampling.LANCZOS), bl_lbl)
        br_res = draw_badge(br_img.resize((sub_w, bot_h), Image.Resampling.LANCZOS), br_lbl)
        bl_panel = Image.new("RGB", (half_w, bot_h), (20, 19, 17))
        bl_panel.paste(bl_res, ((half_w - sub_w) // 2, 0))
        br_panel = Image.new("RGB", (right_w, bot_h), (20, 19, 17))
        br_panel.paste(br_res, ((right_w - sub_w) // 2, 0))
    else:
        bl_panel = draw_badge(bl_img.resize((half_w, bot_h), Image.Resampling.LANCZOS), bl_lbl)
        br_panel = draw_badge(br_img.resize((right_w, bot_h), Image.Resampling.LANCZOS), br_lbl)

    canvas = Image.new("RGB", (width, top_h + gap + bot_h), (20, 19, 17))
    canvas.paste(top_panel, (0, 0))
    canvas.paste(bl_panel, (0, top_h + gap))
    canvas.paste(br_panel, (half_w + gap, top_h + gap))
    return canvas


def extract_grippers(root: Path, info: dict, ep_row: dict, ep_idx: int, mode: str, n_points: int = 160) -> dict:
    dpath = root / info["data_path"].format(
        chunk_index=ep_row["data/chunk_index"],
        file_index=ep_row["data/file_index"],
    )
    t = pq.read_table(dpath)
    m = t["episode_index"].to_numpy() == ep_idx

    def norm_open(arr: np.ndarray, invert: bool = False) -> list[float]:
        arr = arr.astype(float)
        lo, hi = float(np.percentile(arr, 1)), float(np.percentile(arr, 99))
        if hi - lo < 1e-6:
            y = np.ones_like(arr)
        else:
            y = np.clip((arr - lo) / (hi - lo), 0.0, 1.0)
        if invert:
            y = 1.0 - y
        # Downsample evenly across [0, N-1]
        idx = np.linspace(0, len(y) - 1, n_points)
        sampled = np.interp(idx, np.arange(len(y)), y)
        return [round(float(v), 3) for v in sampled]

    if mode in ("arx_open_high", "arx_close_high"):
        lg = np.asarray([x[0] if hasattr(x, "__len__") else x for x in t["states.left_gripper.position"].to_numpy()[m]])
        rg = np.asarray([x[0] if hasattr(x, "__len__") else x for x in t["states.right_gripper.position"].to_numpy()[m]])
        inv = mode == "arx_close_high"
        return {"bimanual": True, "left": norm_open(lg, invert=inv), "right": norm_open(rg, invert=inv)}
    elif mode == "hifi_umi":
        s = np.stack(t["observation.state"].to_numpy()[m])
        rg, lg = s[:, 9], s[:, 19]  # HiFi-UMI is [right, left] on disk
        return {"bimanual": True, "left": norm_open(lg, invert=False), "right": norm_open(rg, invert=False)}
    elif mode == "droid":
        g = np.asarray([x[0] if hasattr(x, "__len__") else x for x in t["observation.state.gripper_position"].to_numpy()[m]], dtype=float)
        # DROID gripper is already normalized 0=open, 1=closed
        y = np.clip(1.0 - g, 0.0, 1.0)
        idx = np.linspace(0, len(y) - 1, n_points)
        sampled = np.interp(idx, np.arange(len(y)), y)
        return {"bimanual": False, "left": [round(float(v), 3) for v in sampled], "right": None}
    raise ValueError(f"Unknown gripper_mode: {mode}")


def infer_arm(subtask: str, seg_type: str, bimanual: bool) -> str:
    if seg_type in ("idle", "transition"):
        return "Idle" if seg_type == "idle" else "Reposition"
    low = subtask.lower()
    if "both arms" in low or "both hands" in low:
        return "Both Arms"
    if "left arm" in low or "left hand" in low:
        return "Left Arm"
    if "right arm" in low or "right hand" in low:
        return "Right Arm"
    return "Single Arm" if not bimanual else "Bimanual"


def short_label(seg: dict) -> str:
    st = seg.get("segment_type", "action")
    if st == "idle":
        return "Idle"
    if st == "transition":
        return "Transition"
    sk = seg.get("skill") or "Action"
    return str(sk)


def main() -> None:
    OUT_IMG_ROOT.mkdir(parents=True, exist_ok=True)
    episodes_out = []

    for spec in EPISODE_SPECS:
        ep_id = spec["id"]
        root = Path(spec["root"])
        ep_idx = int(spec["episode_index"])
        info = json.loads((root / "meta" / "info.json").read_text())
        fps = float(info["fps"])
        ep_row = load_ep_meta(root, ep_idx)
        ann = load_annotation(root, ep_idx)
        labels = ann["labels"]
        segs = labels["segments"]
        total_frames = int(ep_row["length"])
        instruction = load_clean_instruction(root, ep_idx, labels.get("task", ""))

        # Collect all start and outcome/end frame indices
        want_frames = []
        for s in segs:
            sf = int(s["start_frame"])
            ef = min(int(s["end_frame"]), total_frames)
            want_frames.extend([sf, max(sf, ef - 1)])

        decoded = {
            cam_key: decode_frames(root, info, ep_row, cam_key, fps, want_frames)
            for cam_key, _ in spec["cams"]
        }

        ep_img_dir = OUT_IMG_ROOT / ep_id
        ep_img_dir.mkdir(parents=True, exist_ok=True)

        grippers = extract_grippers(root, info, ep_row, ep_idx, spec["gripper_mode"])
        last_active_mem = ""
        segs_out = []

        for idx, s in enumerate(segs):
            sf = int(s["start_frame"])
            ef = min(int(s["end_frame"]), total_frames)
            end_frame_vis = max(sf, ef - 1)
            seg_type = str(s.get("segment_type") or "action")
            skill = s.get("skill")
            subtask = str(s.get("subtask") or "").strip()
            scene_caption = str(s.get("scene_caption") or "").strip()
            caption = str(s.get("caption") or "").strip()
            outcome = str(s.get("outcome") or "unknown")

            for phase, fno in (("start", sf), ("end", end_frame_vis)):
                c0, l0 = spec["cams"][0]
                c1, l1 = spec["cams"][1]
                c2, l2 = spec["cams"][2]
                comp = render_composite(
                    decoded[c0][fno], l0,
                    decoded[c1][fno], l1,
                    decoded[c2][fno], l2,
                )
                out_path = ep_img_dir / f"seg_{idx}_{phase}.jpg"
                comp.save(out_path, format="JPEG", quality=78, optimize=True)

            mem_text = last_active_mem
            mem_retained = bool(mem_text) and seg_type in ("transition", "idle")
            segs_out.append({
                "idx": idx,
                "startFrame": sf,
                "endFrame": ef,
                "endVisFrame": end_frame_vis,
                "startSec": round(sf / fps, 1),
                "endSec": round(ef / fps, 1),
                "type": seg_type,
                "skill": skill,
                "shortLabel": short_label(s),
                "arm": infer_arm(subtask, seg_type, grippers["bimanual"]),
                "outcome": outcome,
                "mem": mem_text,
                "memRetained": mem_retained,
                "scn": scene_caption,
                "sub": subtask,
                "cap": caption,
                "imgStart": f"assets/img/grounded/{ep_id}/seg_{idx}_start.jpg",
                "imgEnd": f"assets/img/grounded/{ep_id}/seg_{idx}_end.jpg",
            })

            if seg_type == "action" and subtask:
                last_active_mem = subtask

        episodes_out.append({
            "id": ep_id,
            "tabTitle": spec["tab_title"],
            "tabSub": spec["tab_sub"],
            "sourceLabel": spec["source_label"],
            "embodiment": spec["embodiment"],
            "episodeRef": spec["episode_ref"],
            "instruction": instruction,
            "fps": fps,
            "totalFrames": total_frames,
            "durationSec": round(total_frames / fps, 1),
            "highlightNote": spec["highlight_note"],
            "defaultSeg": spec["default_seg"],
            "checks": ann.get("quality", {}).get("checks", []),
            "grippers": grippers,
            "segments": segs_out,
        })
        print(f"[OK] {ep_id}: {len(segs_out)} segs, {total_frames} frames @ {fps} Hz -> {ep_img_dir}")

    js_content = (
        "// Auto-generated by scripts/export_grounded_examples.py from verified CapCap annotations\n"
        "// under /internvla/Official_Manipulation_Data. Do not hand-edit.\n"
        "window.GROUNDED_EPISODES = "
        + json.dumps(episodes_out, indent=2, ensure_ascii=False)
        + ";\n"
    )
    OUT_JS.write_text(js_content, encoding="utf-8")
    total_bytes = sum(p.stat().st_size for p in OUT_IMG_ROOT.rglob("*.jpg"))
    print(f"Wrote {OUT_JS} ({OUT_JS.stat().st_size / 1024:.1f} KB); {total_bytes / 1024 / 1024:.2f} MB across JPEGs.")


if __name__ == "__main__":
    main()
