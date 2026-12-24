// Node resolver hook: maps the "@/..." alias from tsconfig.json to ./src so
// `node --test` can run the TypeScript sources without a bundler or extra dependency.
import { existsSync } from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const SRC_DIR = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../../src");

export async function resolve(specifier, context, nextResolve) {
  if (specifier.startsWith("@/")) {
    const base = path.join(SRC_DIR, specifier.slice(2));
    const candidates = [`${base}.ts`, path.join(base, "index.ts")];
    const found = candidates.find((candidate) => existsSync(candidate));
    if (found) return nextResolve(pathToFileURL(found).href, context);
  }
  return nextResolve(specifier, context);
}
