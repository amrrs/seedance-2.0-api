#!/usr/bin/env bash
# Seedance 2.0 Image-to-Video — cURL example (fal.ai).
#
# Docs: https://fal.ai/models/bytedance/seedance-2.0/fast/image-to-video/api

set -euo pipefail

: "${FAL_KEY:?FAL_KEY is not set}"

MODEL_ID="${SEEDANCE_MODEL:-bytedance/seedance-2.0/fast/image-to-video}"

curl --request POST \
  --url "https://fal.run/${MODEL_ID}" \
  --header "Authorization: Key ${FAL_KEY}" \
  --header "Content-Type: application/json" \
  --data '{
    "prompt": "The subject slowly turns their head toward the camera, warm golden-hour light, subtle handheld camera, soft ambient wind.",
    "image_url": "https://v3b.fal.media/files/b/0a8eba37/Cqg-4Uwzyz4DELfceT1CF_a17e588773ec45b1a9e6f100a787b80b.jpg",
    "resolution": "720p",
    "duration": "5",
    "aspect_ratio": "auto",
    "generate_audio": true
  }'
