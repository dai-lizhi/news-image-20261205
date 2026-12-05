// news-image-20261205 entrypoint: copy the bundled newspaper image
// to /output/entry.png. Deterministic, no network, no randomness.
import { copyFileSync, mkdirSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const OUTPUT_DIR = "/output";
const OUTPUT_NAME = "entry.png";

function publishEntry(): string {
  const bundleDir = dirname(fileURLToPath(import.meta.url));
  const bundledImage = resolve(bundleDir, OUTPUT_NAME);
  const destination = resolve(OUTPUT_DIR, OUTPUT_NAME);
  mkdirSync(OUTPUT_DIR, { recursive: true });
  copyFileSync(bundledImage, destination);
  return destination;
}

const writtenPath = publishEntry();
console.log(`wrote ${writtenPath}`);
