/**
 * On Windows, Next.js writes prefetch files as "__next.page/__PAGE__.txt", but the browser
 * asks for "__next.page.__PAGE__.txt". This renames them. On Linux and macOS it does nothing.
 */
import { mkdirSync, readdirSync, renameSync, rmdirSync } from "node:fs";
import { dirname, join, relative, sep } from "node:path";
import { fileURLToPath } from "node:url";

const OUT = join(fileURLToPath(new URL("..", import.meta.url)), "out");

function* foldersIn(directory) {
  for (const entry of readdirSync(directory, { withFileTypes: true })) {
    if (entry.isDirectory()) yield join(directory, entry.name);
  }
}

function flatten(folder, prefix) {
  for (const entry of readdirSync(folder, { withFileTypes: true })) {
    const path = join(folder, entry.name);
    if (entry.isDirectory()) flatten(path, prefix);
    else {
      const target = join(prefix, relative(prefix, path).split(sep).join("."));
      mkdirSync(dirname(target), { recursive: true });
      renameSync(path, target);
    }
  }
  rmdirSync(folder); // Only succeeds when the folder is empty.
}

function visit(directory) {
  for (const folder of foldersIn(directory)) {
    if (relative(directory, folder).startsWith("__next.")) flatten(folder, directory);
    else visit(folder);
  }
}

visit(OUT);
