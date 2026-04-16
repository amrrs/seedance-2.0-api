// Seedance 2.0 Text-to-Video example (fal.ai).
//
// Model: bytedance/seedance-2.0/fast/text-to-video
// Docs:  https://fal.ai/models/bytedance/seedance-2.0/fast/text-to-video/api
//
// Run:
//   export FAL_KEY="your_fal_api_key"
//   cd examples/javascript && npm install
//   node text_to_video.mjs

import { fal } from "@fal-ai/client";

const MODEL_ID =
  process.env.SEEDANCE_MODEL || "bytedance/seedance-2.0/fast/text-to-video";

if (!process.env.FAL_KEY) {
  console.error("Error: FAL_KEY environment variable is not set.");
  console.error("Get a key at https://fal.ai/dashboard/keys");
  process.exit(1);
}

const result = await fal.subscribe(MODEL_ID, {
  input: {
    prompt:
      "Cinematic wide shot of a hummingbird drinking from a neon flower at dusk, volumetric light, slow motion, soft ambient music and delicate wing flutter.",
    resolution: "720p",
    duration: "6",
    aspect_ratio: "16:9",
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
console.log("Request:  ", result.requestId);
