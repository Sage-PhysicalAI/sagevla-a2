#!/usr/bin/env python3
"""Export synchronized 3-view H.264 MP4 videos, poster frames, and real CapCap
annotations + proprioceptive gripper traces for the Grounded Episode Inspector.

Reads directly from /internvla/Official_Manipulation_Data, decodes all 3 camera
streams linearly for each curated episode, composes crop-free 3-view frames
(global view on top, wrist/auxiliary views below) with crisp view labels, encodes
browser-ready H.264 MP4s (+faststart, frequent keyframes for instant seeking),
and writes assets/js/grounded_episodes.js.
"""

from __future__ import annotations

import argparse
from fractions import Fraction
import json
from pathlib import Path

import av
import numpy as np
import pyarrow.parquet as pq
from PIL import Image, ImageDraw, ImageFont

SITE_ROOT = Path(__file__).resolve().parent.parent
OUT_VIDEO_DIR = SITE_ROOT / "assets" / "videos" / "grounded"
OUT_POSTER_DIR = SITE_ROOT / "assets" / "img" / "grounded"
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
        "frame_stride": 2,    # 30 Hz -> 15 fps (base_speed=1.0)
        "out_fps": 15.0,
        "base_speed": 1.0,
        "default_speed": 2.0, # smooth 2x real-time default (37.5s full pass)
        "crf": 25,
        "highlight_note": "Alternating bimanual Pick/Place sequence with sharp dual-gripper cycles locked to every segment boundary.",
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
        "frame_stride": 4,    # 30 Hz, 4th frame at 15 fps -> base_speed=2.0 (101.8s file, 50.9s @ 4x)
        "out_fps": 15.0,
        "base_speed": 2.0,
        "default_speed": 4.0,
        "crf": 26,
        "highlight_note": "Deformable-object folding: segment boundaries track lasting garment state changes across intermediate regrasps.",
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
        "frame_stride": 2,    # 25 Hz -> 12.5 fps (base_speed=1.0, 23.5s)
        "out_fps": 12.5,
        "base_speed": 1.0,
        "default_speed": 1.0,
        "crf": 25,
        "highlight_note": "Handheld bimanual coordination: left gripper holds the pouch open while right gripper picks and inserts two pens.",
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
        "frame_stride": 1,    # 15 Hz -> 15 fps (base_speed=1.0, 22.4s)
        "out_fps": 15.0,
        "base_speed": 1.0,
        "default_speed": 1.0,
        "crf": 24,
        "highlight_note": "In-the-wild single-arm kitchen episode combining Pick, Place, Push, and Transition/Idle memory retention.",
    },
    {
        "id": "chem_reaction",
        "tab_title": "Lab Reaction",
        "tab_sub": "ARX-ACONE",
        "source_label": "InternVLA-real · ARX-ACONE",
        "embodiment": "Bimanual Wet-Lab",
        "episode_ref": "Complete_chemical_reaction_experiment · ep #43",
        "root": "/internvla/Official_Manipulation_Data/real/InternVLA-real/arx_acone/Complete_chemical_reaction_experiment",
        "episode_index": 43,
        "cams": [
            ("images.rgb.head", "Head Cam"),
            ("images.rgb.hand_left", "Left Wrist"),
            ("images.rgb.hand_right", "Right Wrist"),
        ],
        "gripper_mode": "arx_close_high",  # -3.36=open, 0=closed (visually verified)
        "frame_stride": 4,    # 30 Hz, 4th frame at 15 fps -> base_speed=2.0 (62.6s file, 31.3s @ 4x)
        "out_fps": 15.0,
        "base_speed": 2.0,
        "default_speed": 4.0,
        "crf": 26,
        "highlight_note": "Long-horizon bimanual wet-lab protocol: right arm funnels and pours red solution while left arm transfers the flask onto the magnetic stirrer and seals it.",
    },
]


def load_font(size: int) -> ImageFont.FreeTypeFont | ImageFont.ImageFont:
    candidates = [
        "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf",
        "/usr/share/fonts/truetype/liberation/LiberationSans-Bold.ttf",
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


def make_badge_rgba(text: str) -> Image.Image:
    tmp = Image.new("RGBA", (240, 40), (0, 0, 0, 0))
    draw = ImageDraw.Draw(tmp)
    bbox = draw.textbbox((0, 0), text, font=FONT_BADGE)
    tw, th = bbox[2] - bbox[0], bbox[3] - bbox[1]
    pad_x, pad_y = 8, 4
    w, h = tw + 2 * pad_x, th + 2 * pad_y
    badge = Image.new("RGBA", (w, h), (0, 0, 0, 0))
    bdraw = ImageDraw.Draw(badge)
    bdraw.rounded_rectangle([0, 0, w - 1, h - 1], radius=4, fill=(21, 21, 19, 196))
    bdraw.text((pad_x - bbox[0], pad_y - bbox[1]), text, font=FONT_BADGE, fill=(248, 246, 241, 248))
    return badge


def alpha_stamp(canvas: np.ndarray, badge_rgba: np.ndarray, x0: int, y0: int) -> None:
    bh, bw = badge_rgba.shape[:2]
    roi = canvas[y0 : y0 + bh, x0 : x0 + bw].astype(np.float32)
    alpha = badge_rgba[:, :, 3:4].astype(np.float32) / 255.0
    rgb = badge_rgba[:, :, :3].astype(np.float32)
    canvas[y0 : y0 + bh, x0 : x0 + bw] = (rgb * alpha + roi * (1.0 - alpha)).astype(np.uint8)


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


def iter_episode_frames(root: Path, info: dict, ep_row: dict, cam_key: str, fps: float, frame_indices: list[int]):
    """Sequential single-pass decode of requested frame indices within an episode."""
    vpath = root / info["video_path"].format(
        video_key=cam_key,
        chunk_index=ep_row[f"videos/{cam_key}/chunk_index"],
        file_index=ep_row[f"videos/{cam_key}/file_index"],
    )
    from_ts = float(ep_row[f"videos/{cam_key}/from_timestamp"])
    container = av.open(str(vpath))
    stream = container.streams.video[0]
    tb = float(stream.time_base)

    # Seek once right before episode start
    seek_pts = max(0, int((from_ts - 0.5) / tb))
    container.seek(seek_pts, stream=stream, backward=True, any_frame=False)

    targets = [from_ts + fi / float(fps) for fi in frame_indices]
    t_idx = 0
    prev_arr = None
    prev_pts = -1e9

    for frame in container.decode(stream):
        pts_s = float(frame.pts * tb) if frame.pts is not None else 0.0
        if pts_s < from_ts - 0.15:
            continue
        arr = frame.to_ndarray(format="rgb24")
        while t_idx < len(targets) and pts_s >= targets[t_idx] - (0.5 / fps):
            # Pick closer of prev_arr or arr
            if prev_arr is not None and abs(prev_pts - targets[t_idx]) < abs(pts_s - targets[t_idx]):
                yield prev_arr
            else:
                yield arr
            t_idx += 1
        prev_arr = arr
        prev_pts = pts_s
        if t_idx >= len(targets):
            break

    while t_idx < len(targets) and prev_arr is not None:
        yield prev_arr
        t_idx += 1
    container.close()


def compute_layout(top_shape: tuple[int, int], bot_shape: tuple[int, int], width: int = 640, gap: int = 4) -> dict:
    """Compute even-dimensioned crop-free 3-view composite layout for H.264 yuv420p."""
    th, tw = top_shape
    bh, bw = bot_shape

    top_h = int(round(width * th / tw))
    max_top_h = 380
    if top_h > max_top_h:
        top_h = max_top_h
        top_w = int(round(top_h * tw / th))
    else:
        top_w = width
    top_h = top_h - (top_h % 2)
    top_w = top_w - (top_w % 2)
    top_x = (width - top_w) // 2

    half_w = (width - gap) // 2
    right_w = width - half_w - gap
    bot_h = int(round(half_w * bh / bw))
    max_bot_h = 220
    if bot_h > max_bot_h:
        bot_h = max_bot_h
        sub_w = int(round(bot_h * bw / bh))
    else:
        sub_w = half_w
    bot_h = bot_h - (bot_h % 2)
    sub_w = min(half_w, sub_w - (sub_w % 2))
    bl_x = (half_w - sub_w) // 2
    br_x = half_w + gap + (right_w - sub_w) // 2

    total_h = top_h + gap + bot_h
    if total_h % 2 != 0:
        bot_h += 1
        total_h += 1

    return {
        "W": width,
        "H": total_h,
        "top": (top_x, 0, top_w, top_h),
        "bl": (bl_x, top_h + gap, sub_w, bot_h),
        "br": (br_x, top_h + gap, sub_w, bot_h),
    }


def extract_grippers(root: Path, info: dict, ep_row: dict, ep_idx: int, mode: str, n_points: int = 180) -> dict:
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
        rg, lg = s[:, 9], s[:, 19]
        return {"bimanual": True, "left": norm_open(lg, invert=False), "right": norm_open(rg, invert=False)}
    elif mode == "droid":
        g = np.asarray([x[0] if hasattr(x, "__len__") else x for x in t["observation.state.gripper_position"].to_numpy()[m]], dtype=float)
        y = np.clip(1.0 - g, 0.0, 1.0)
        idx = np.linspace(0, len(y) - 1, n_points)
        sampled = np.interp(idx, np.arange(len(y)), y)
        return {"bimanual": False, "left": [round(float(v), 3) for v in sampled], "right": None}
    raise ValueError(mode)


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
    return str(seg.get("skill") or "Action")


def main() -> None:
    import cv2

    parser = argparse.ArgumentParser(description="Export grounded episode videos and JS metadata.")
    parser.add_argument(
        "--skip-existing",
        action="store_true",
        help="Reuse existing MP4/poster files when present and only encode missing episodes.",
    )
    args = parser.parse_args()

    OUT_VIDEO_DIR.mkdir(parents=True, exist_ok=True)
    OUT_POSTER_DIR.mkdir(parents=True, exist_ok=True)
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

        out_mp4 = OUT_VIDEO_DIR / f"{ep_id}.mp4"
        out_poster = OUT_POSTER_DIR / f"{ep_id}_poster.jpg"

        if args.skip_existing and out_mp4.exists() and out_poster.exists():
            with av.open(str(out_mp4)) as probe:
                st = probe.streams.video[0]
                encoded_count = int(st.frames) if st.frames else 0
                vid_dur = round(float(probe.duration / av.time_base), 2) if probe.duration else round(encoded_count / float(spec["out_fps"]), 2)
                W, H = st.width, st.height
            reused = True
        else:
            stride = int(spec["frame_stride"])
            frame_indices = list(range(0, total_frames, stride))
            if frame_indices[-1] != total_frames - 1:
                frame_indices.append(total_frames - 1)

            (c0, l0), (c1, l1), (c2, l2) = spec["cams"]
            b0 = np.asarray(make_badge_rgba(l0))
            b1 = np.asarray(make_badge_rgba(l1))
            b2 = np.asarray(make_badge_rgba(l2))

            gen0 = iter_episode_frames(root, info, ep_row, c0, fps, frame_indices)
            gen1 = iter_episode_frames(root, info, ep_row, c1, fps, frame_indices)
            gen2 = iter_episode_frames(root, info, ep_row, c2, fps, frame_indices)

            out_container = None
            out_stream = None
            layout = None
            poster_saved = False
            encoded_count = 0

            for f0, f1, f2 in zip(gen0, gen1, gen2):
                if layout is None:
                    layout = compute_layout(f0.shape[:2], f1.shape[:2], width=640, gap=4)
                    W, H = layout["W"], layout["H"]
                    gop = max(10, int(round(spec["out_fps"])))
                    out_container = av.open(str(out_mp4), mode="w", options={"movflags": "faststart"})
                    out_stream = out_container.add_stream("libx264", rate=Fraction(spec["out_fps"]).limit_denominator(100))
                    out_stream.width = W
                    out_stream.height = H
                    out_stream.pix_fmt = "yuv420p"
                    out_stream.options = {
                        "crf": str(spec["crf"]),
                        "preset": "medium",
                        "g": str(gop),
                        "keyint_min": str(gop),
                        "sc_threshold": "0",
                    }

                W, H = layout["W"], layout["H"]
                canvas = np.full((H, W, 3), 20, dtype=np.uint8)
                tx, ty, tw, th = layout["top"]
                lx, ly, lw, lh = layout["bl"]
                rx, ry, rw, rh = layout["br"]

                canvas[ty : ty + th, tx : tx + tw] = cv2.resize(f0, (tw, th), interpolation=cv2.INTER_AREA)
                canvas[ly : ly + lh, lx : lx + lw] = cv2.resize(f1, (lw, lh), interpolation=cv2.INTER_AREA)
                canvas[ry : ry + rh, rx : rx + rw] = cv2.resize(f2, (rw, rh), interpolation=cv2.INTER_AREA)

                alpha_stamp(canvas, b0, tx + 8, ty + 8)
                alpha_stamp(canvas, b1, lx + 8, ly + 8)
                alpha_stamp(canvas, b2, rx + 8, ry + 8)

                if not poster_saved:
                    Image.fromarray(canvas).save(out_poster, format="JPEG", quality=82, optimize=True)
                    poster_saved = True

                vf = av.VideoFrame.from_ndarray(canvas, format="rgb24")
                for packet in out_stream.encode(vf):
                    out_container.mux(packet)
                encoded_count += 1

            if out_container is not None and out_stream is not None:
                for packet in out_stream.encode():
                    out_container.mux(packet)
                out_container.close()

            vid_dur = round(encoded_count / float(spec["out_fps"]), 2)
            reused = False

        # Build segment metadata
        grippers = extract_grippers(root, info, ep_row, ep_idx, spec["gripper_mode"])
        last_active_mem = ""
        segs_out = []
        for idx, s in enumerate(segs):
            sf = int(s["start_frame"])
            ef = min(int(s["end_frame"]), total_frames)
            seg_type = str(s.get("segment_type") or "action")
            skill = s.get("skill")
            subtask = str(s.get("subtask") or "").strip()
            scene_caption = str(s.get("scene_caption") or "").strip()
            caption = str(s.get("caption") or "").strip()
            outcome = str(s.get("outcome") or "unknown")
            mem_text = last_active_mem
            mem_retained = bool(mem_text) and seg_type in ("transition", "idle")
            segs_out.append({
                "idx": idx,
                "startFrame": sf,
                "endFrame": ef,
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
            })
            if seg_type == "action" and subtask:
                last_active_mem = subtask

        mb = out_mp4.stat().st_size / 1024 / 1024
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
            "baseSpeed": spec["base_speed"],
            "defaultSpeed": spec["default_speed"],
            "video": f"assets/videos/grounded/{ep_id}.mp4",
            "poster": f"assets/img/grounded/{ep_id}_poster.jpg",
            "videoDurationSec": vid_dur,
            "highlightNote": spec["highlight_note"],
            "grippers": grippers,
            "segments": segs_out,
        })
        tag = "REUSED" if reused else "OK"
        print(f"[{tag}] {ep_id}: {encoded_count} frames -> {out_mp4.name} ({mb:.2f} MB, {vid_dur}s @ {spec['out_fps']}fps, {W}x{H})")

    js_content = (
        "// Auto-generated by scripts/export_grounded_examples.py from verified CapCap annotations\n"
        "// under /internvla/Official_Manipulation_Data. Do not hand-edit.\n"
        "window.GROUNDED_EPISODES = "
        + json.dumps(episodes_out, indent=2, ensure_ascii=False)
        + ";\n"
    )
    OUT_JS.write_text(js_content, encoding="utf-8")
    total_mb = sum(p.stat().st_size for p in OUT_VIDEO_DIR.glob("*.mp4")) / 1024 / 1024
    print(f"Wrote {OUT_JS} ({OUT_JS.stat().st_size / 1024:.1f} KB); total videos = {total_mb:.2f} MB.")


if __name__ == "__main__":
    main()
