// Seedance 2.0 — async queue example.
//
// Submit a job, poll for status, fetch the final result.

import { fal } from "@fal-ai/client";

const MODEL_ID = "bytedance/seedance-2.0/fast/text-to-video";

if (!process.env.FAL_KEY) {
  console.error("Error: FAL_KEY environment variable is not set.");
  process.exit(1);
}

const { request_id } = await fal.queue.submit(MODEL_ID, {
  input: {
    prompt:
      "Aerial drone shot sweeping over a misty alpine lake at sunrise, lone kayaker paddling across glassy water, ambient birdsong.",
    resolution: "720p",
    duration: "6",
    aspect_ratio: "21:9",
    generate_audio: true,
  },
});
console.log("Submitted. request_id=", request_id);

while (true) {
  const status = await fal.queue.status(MODEL_ID, {
    requestId: request_id,
    logs: true,
  });
  console.log("status:", status.status);
  if (status.status === "COMPLETED") break;
  await new Promise((r) => setTimeout(r, 3000));
}

const result = await fal.queue.result(MODEL_ID, { requestId: request_id });
console.log("Video URL:", result.data.video.url);
console.log("Seed:     ", result.data.seed);
