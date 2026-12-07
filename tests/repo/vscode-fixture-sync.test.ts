import { readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";

// 拡張は packages/docs-site や root の tests/ を読まず、fixture の写しを自分の test/ に持つ（PJR-G67A）。
// 写しが root の fixture からずれていないことをここで確かめる。
const root = path.resolve(import.meta.dirname, "..", "..");

function read(...segments: string[]): string {
  return readFileSync(path.join(root, ...segments), "utf8");
}

describe("VS Code extension fixture copies", () => {
  it.each([["chat/renderer-parity.json"], ["doc-index/extension-read-keys.json"]])(
    "keeps %s identical to the root fixture",
    (relative) => {
      const parts = relative.split("/");
      const rootFixture = read("tests", "fixtures", ...parts);
      const extensionCopy = read("packages", "vscode-specdojo", "test", "fixtures", ...parts);

      expect(extensionCopy).toBe(rootFixture);
    },
  );
});
