/**
 * Warm-Up: Hello Agent SDK
 * This script does the same thing you just did with Claude Code —
 * asks Claude to describe the repository — but from TypeScript
 * using the Claude Agent SDK.
 */

import "dotenv/config";
import { query } from "@anthropic-ai/claude-agent-sdk";

const model = process.env.ANTHROPIC_MODEL || "claude-sonnet-4-5-20250929";

async function main(): Promise<void> {
  console.log("=".repeat(60));
  console.log("  WARM-UP: Hello Agent SDK");
  console.log("  Asking Claude to describe this repository...");
  console.log("=".repeat(60));
  console.log();

  const result = query({
    prompt:
      "Read the top-level package.json and briefly list the lesson topics in this repository. Keep it under 200 words.",
    options: {
      model,
      allowedTools: ["Read"],
    },
  });

  let receivedResult = false;

  for await (const message of result) {
    if (message.type !== "result") continue;

    receivedResult = true;

    if (message.subtype === "success") {
      console.log(message.result);
    } else {
      throw new Error(
        `Agent execution failed: ${message.errors?.join("\n") || "Unknown error"}`
      );
    }
  }

  if (!receivedResult) {
    throw new Error("Agent finished without returning a result.");
  }
}

main().catch((error: unknown) => {
  console.error("Failed to run Hello Agent SDK:", error);
  process.exitCode = 1;
});
