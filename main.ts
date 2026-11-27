// news-image-20261126 — "Sum up 26 November's world news in one image"
// Hands in the entry: copies entry.png from this repository into the
// make.fun output directory, byte for byte, so the grader receives
// exactly the image that sits beside this program. After copying, the
// hand-in is verified: the destination must match the source's size
// exactly, or the run fails instead of handing in a truncated image.

import { copyFileSync, existsSync, mkdirSync, statSync } from "node:fs";
import * as path from "node:path";

function main(): void {
  // The repository root is the directory that holds this file; the
  // submitted commit is mounted read-only there at grading time.
  const repoDir = path.dirname(path.resolve(process.argv[1]));
  const source = path.join(repoDir, "entry.png");

  if (!existsSync(source)) {
    throw new Error(
      `entry.png not found next to main.ts (looked in ${repoDir})`,
    );
  }

  const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outputDir, { recursive: true });

  const destination = path.join(outputDir, "entry.png");
  copyFileSync(source, destination);

  // Verify the copy landed whole: a byte-count mismatch means the
  // grader would judge a different image than the one in this repo.
  const sourceBytes = statSync(source).size;
  const copiedBytes = statSync(destination).size;
  if (copiedBytes !== sourceBytes) {
    throw new Error(
      `copy size mismatch: source is ${sourceBytes} bytes, ` +
        `destination is ${copiedBytes} bytes`,
    );
  }

  console.log(
    `entry handed in: ${source} -> ${destination} (${copiedBytes} bytes copied)`,
  );
}

main();
