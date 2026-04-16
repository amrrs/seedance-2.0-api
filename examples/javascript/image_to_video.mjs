// Seedance 2.0 Image-to-Video example (fal.ai).
//
// Model: bytedance/seedance-2.0/fast/image-to-video
// Docs:  https://fal.ai/models/bytedance/seedance-2.0/fast/image-to-video/api

import { fal } from "@fal-ai/client";

const MODEL_ID =
  process.env.SEEDANCE_MODEL || "bytedance/seedance-2.0/fast/image-to-video";

if (!process.env.FAL_KEY) {
  console.error("Error: FAL_KEY environment variable is not set.");
  process.exit(1);
}

const START_IMAGE =
  "https://v3b.fal.media/files/b/0a8eba37/Cqg-4Uwzyz4DELfceT1CF_a17e588773ec45b1a9e6f100a787b80b.jpg";

const result = await fal.subscribe(MODEL_ID, {
  input: {
    prompt:
      "The subject slowly turns their head toward the camera, warm golden-hour light, subtle handheld camera, soft ambient wind.",
    image_url: START_IMAGE,
    resolution: "720p",
    duration: "5",
    aspect_ratio: "auto",
    generate_audio: true,
  },
  logs: true,
  onQueueUpdate: (update) => {
    if (update.status === "IN_PROGRESS") {
      update.logs?.map((l) => l.message).forEach((m) => console.log(m));
    }
  },
});

console.log("\nDone.");
console.log("Video URL:", result.data.video.url);
console.log("Seed:     ", result.data.seed);
