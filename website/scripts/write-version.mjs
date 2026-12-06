// Writes out/version.json after the build: which commit this build was made from.
// The admin panel reads it from the preview address to know when the preview shows the latest saved draft.
// Cloudflare (Workers Builds) sets WORKERS_CI_COMMIT_SHA; locally the file just has an empty sha.
import fs from "node:fs";
import path from "node:path";

const out = path.resolve(import.meta.dirname, "..", "out");
if (fs.existsSync(out)) {
  const data = { sha: process.env.WORKERS_CI_COMMIT_SHA ?? "", branch: process.env.WORKERS_CI_BRANCH ?? "" };
  fs.writeFileSync(path.join(out, "version.json"), JSON.stringify(data) + "\n");
}
