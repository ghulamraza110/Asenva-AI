"""Record a real detection session for the website's replay.

Runs the unmodified app.detector.PPEDetector over a clip the same way
app.main.mjpeg_generator does (one analysed frame in every five) and writes
what it returned to src/data/session.json. Nothing in the output is hand-made.

Run from the repository root, in an environment with requirements.txt installed:

    python website/scripts/record_session.py uploads/current_video.mp4 --work .session-tmp

Annotated evidence images land in <work>/evidence/screenshots. The default
evidence/ folder of the application is not touched.
"""
from __future__ import annotations

import argparse
import json
import os
import sys
from pathlib import Path

REPO = Path(__file__).resolve().parents[2]
EVERY_N = 5
CONFIRM = 10

parser = argparse.ArgumentParser()
parser.add_argument("clip", type=Path)
parser.add_argument("--work", type=Path, required=True)
parser.add_argument("--out", type=Path, default=REPO / "website/src/data/session.json")
args = parser.parse_args()

os.environ["PPE_MODEL_PATH"] = str(REPO / "models/ppe_best.pt")
os.environ["PERSON_PHONE_MODEL_PATH"] = str(REPO / "yolo11n.pt")
os.environ["CONFIRM_FRAMES"] = str(CONFIRM)
sys.dont_write_bytecode = True
sys.path.insert(0, str(REPO))

import cv2  # noqa: E402

from app.detector import REQUIRED_PPE, PPEDetector, box_iou, center_inside  # noqa: E402

detector = PPEDetector(args.work)
if not detector.loaded:
    raise SystemExit(f"Models did not load: {detector.model_errors}")

# Keep a copy of the raw detections that process_frame() only draws.
seen: dict = {}
extract_ppe, extract_people = detector._extract_ppe, detector._extract_people_and_phone


def keep_ppe(frame):
    seen["ppe"] = extract_ppe(frame)
    return seen["ppe"]


def keep_people(frame):
    seen["people"], seen["phones"] = extract_people(frame)
    return seen["people"], seen["phones"]


detector._extract_ppe, detector._extract_people_and_phone = keep_ppe, keep_people


def overlaps(a, b, threshold):
    return center_inside(a, b) or box_iou(a, b) > threshold


capture = cv2.VideoCapture(str(args.clip))
fps = capture.get(cv2.CAP_PROP_FPS)
width, height = int(capture.get(3)), int(capture.get(4))
frames, raw = [], 0
while True:
    ok, image = capture.read()
    if not ok:
        break
    raw += 1
    if raw % EVERY_N != 1:
        continue
    before = len(detector.logs)
    detector.process_frame(image, camera="CAM 1")
    new = detector.logs[: len(detector.logs) - before]

    people = []
    for p in seen["people"]:
        present = {d.label for d in seen["ppe"] if overlaps(d.box, p.box, 0.02)}
        people.append({
            "id": p.track_id,
            "box": p.box,
            "conf": round(p.conf, 2),
            "count": detector.violation_counters.get(detector._track_key(p), 0),
            "missing": sorted(REQUIRED_PPE - present),
            "phone": any(overlaps(d.box, p.box, 0.03) for d in seen["phones"]),
        })
    frames.append({
        "n": detector.frame_index,
        "t": round((raw - 1) / fps, 3),
        "people": people,
        "ppe": [{"label": d.label, "box": d.box, "conf": round(d.conf, 2)} for d in seen["ppe"]],
        "phones": [{"box": d.box, "conf": round(d.conf, 2)} for d in seen["phones"]],
        "log": [{"worker": int(e["worker_id"]), "items": e["violation_type"].split(", "),
                 "evidence": f"evidence-{detector.frame_index:02d}-w{e['worker_id']}.webp"} for e in new],
    })

args.out.parent.mkdir(parents=True, exist_ok=True)
args.out.write_text(json.dumps({
    "width": width, "height": height, "fps": fps, "duration": round(raw / fps, 3),
    "analysedEvery": EVERY_N, "confirmFrames": CONFIRM, "frames": frames,
}, separators=(",", ":")), encoding="utf-8")
print(f"{len(frames)} analysed frames, {sum(len(f['log']) for f in frames)} confirmed events -> {args.out}")
