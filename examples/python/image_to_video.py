"""Seedance 2.0 Image-to-Video example (fal.ai).

Model: bytedance/seedance-2.0/fast/image-to-video
Docs:  https://fal.ai/models/bytedance/seedance-2.0/fast/image-to-video/api

Animate a still image into a cinematic clip. Optionally pass `end_image_url`
to control the final frame and produce a smooth first-to-last transition.

Run:
    export FAL_KEY="your_fal_api_key"
    pip install -r ../../requirements.txt
    python image_to_video.py
"""

import os
import sys

import fal_client


MODEL_ID = os.environ.get("SEEDANCE_MODEL", "bytedance/seedance-2.0/fast/image-to-video")

START_IMAGE = (
    "https://v3b.fal.media/files/b/0a8eba37/"
    "Cqg-4Uwzyz4DELfceT1CF_a17e588773ec45b1a9e6f100a787b80b.jpg"
)


def on_queue_update(update):
    if isinstance(update, fal_client.InProgress):
        for log in update.logs or []:
            print(log["message"])


def main() -> int:
    if not os.environ.get("FAL_KEY"):
        print("Error: FAL_KEY environment variable is not set.", file=sys.stderr)
        return 1

    result = fal_client.subscribe(
        MODEL_ID,
        arguments={
            "prompt": (
                "The subject slowly turns their head toward the camera, "
                "warm golden-hour light, subtle handheld camera, soft ambient wind."
            ),
            "image_url": START_IMAGE,
            "resolution": "720p",
            "duration": "5",
            "aspect_ratio": "auto",
            "generate_audio": True,
        },
        with_logs=True,
        on_queue_update=on_queue_update,
    )

    print("\nDone.")
    print("Video URL:", result["video"]["url"])
    print("Seed:     ", result["seed"])
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
