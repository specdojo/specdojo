import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import path from "node:path";
import { describe, it } from "node:test";

// 拡張が .specdojo/doc-index.json から読むキーを fixture と突き合わせる。コンパイル後は out-test/test/
// から実行されるため、パッケージのルートからの相対で読む。
const packageRoot = path.resolve(__dirname, "..", "..");

describe("doc-index keys read by the VS Code extension", () => {
  it("reads only the keys listed in the fixture", () => {
    const extensionSource = readFileSync(path.join(packageRoot, "src", "extension.ts"), "utf8");
    const { keys } = JSON.parse(
      readFileSync(
        path.join(packageRoot, "test", "fixtures", "doc-index", "extension-read-keys.json"),
        "utf8",
      ),
    ) as { keys: string[] };

    const readKeys = [...new Set([...extensionSource.matchAll(/\bdata\.(\w+)/g)].map((m) => m[1]))];

    assert.deepEqual(readKeys.sort(), [...keys].sort());
  });
});
