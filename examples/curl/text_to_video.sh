#!/usr/bin/env bash
# Seedance 2.0 Text-to-Video — cURL example (fal.ai).
#
# Docs: https://fal.ai/models/bytedance/seedance-2.0/fast/text-to-video/api
#
# Usage:
#   export FAL_KEY="your_fal_api_key"
#   bash text_to_video.sh

set -euo pipefail

: "${FAL_KEY:?FAL_KEY is not set. Get one at https://fal.ai/dashboard/keys}"

MODEL_ID="${SEEDANCE_MODEL:-bytedance/seedance-2.0/fast/text-to-video}"

curl --request POST \
  --url "https://fal.run/${MODEL_ID}" \
  --header "Authorization: Key ${FAL_KEY}" \
  --header "Content-Type: application/json" \
  --data '{
    "prompt": "Cinematic wide shot of a hummingbird drinking from a neon flower at dusk, volumetric light, slow motion, soft ambient music and delicate wing flutter.",
    "resolution": "720p",
    "duration": "6",
    "aspect_ratio": "16:9",
    "generate_audio": true
  }'
