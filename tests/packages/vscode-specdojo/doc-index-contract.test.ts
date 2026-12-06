import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

// 拡張が .specdojo/doc-index.json から読むキーを fixture と突き合わせる（PJR-AV74）。schema が
// fixture のキーを持つことは CLI 側の tests/src/docs/doc-index-schema.test.ts が確かめる。PJR-3EYP で拡張へ移る。
describe("doc-index keys read by the VS Code extension", () => {
  it("reads only the keys listed in the shared fixture", () => {
    const extensionSource = readFileSync(
      new URL("../../../packages/vscode-specdojo/src/extension.ts", import.meta.url),
      "utf8",
    );
    const { keys } = JSON.parse(
      readFileSync(
        new URL("../../fixtures/doc-index/extension-read-keys.json", import.meta.url),
        "utf8",
      ),
    ) as { keys: string[] };

    const readKeys = [...new Set([...extensionSource.matchAll(/\bdata\.(\w+)/g)].map((m) => m[1]))];

    expect(readKeys.sort()).toEqual([...keys].sort());
  });
});
