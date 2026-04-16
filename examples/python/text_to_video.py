"""Seedance 2.0 Text-to-Video example (fal.ai).

Model: bytedance/seedance-2.0/fast/text-to-video
Docs:  https://fal.ai/models/bytedance/seedance-2.0/fast/text-to-video/api

Run:
    export FAL_KEY="your_fal_api_key"
    pip install -r ../../requirements.txt
    python text_to_video.py
"""

import os
import sys

import fal_client


MODEL_ID = os.environ.get("SEEDANCE_MODEL", "bytedance/seedance-2.0/fast/text-to-video")


def on_queue_update(update):
    if isinstance(update, fal_client.InProgress):
        for log in update.logs or []:
            print(log["message"])


def main() -> int:
    if not os.environ.get("FAL_KEY"):
        print("Error: FAL_KEY environment variable is not set.", file=sys.stderr)
        print("Get a key at https://fal.ai/dashboard/keys", file=sys.stderr)
        return 1

    result = fal_client.subscribe(
        MODEL_ID,
        arguments={
            "prompt": (
                "Cinematic wide shot of a hummingbird drinking from a neon flower "
                "at dusk, volumetric light, slow motion, soft ambient music and "
                "delicate wing flutter."
            ),
            "resolution": "720p",
            "duration": "6",
            "aspect_ratio": "16:9",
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
