import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { formatMarkdownTable } from "../src/markdown-table";

describe("formatMarkdownTable", () => {
  it("formats only the table containing the cursor", () => {
    const input = [
      "|a|bbb|c|",
      "|-|--|----|",
      "|1|  2|3|",
      "",
      "| untouched | table |",
      "| --- | --- |",
      "| value | value |",
    ].join("\n");

    assert.equal(
      formatMarkdownTable(input, 3),
      [
        "| a | bbb | c |",
        "| --- | --- | --- |",
        "| 1 | 2 | 3 |",
        "",
        "| untouched | table |",
        "| --- | --- |",
        "| value | value |",
      ].join("\n"),
    );
  });

  it("preserves indentation and normalizes delimiter alignment", () => {
    const input = ["  | left | center | right |", "  | :-- | :-: | --: |", "  | a | b | c |"].join(
      "\n",
    );

    assert.equal(
      formatMarkdownTable(input, 1),
      ["  | left | center | right |", "  | :--- | :---: | ---: |", "  | a | b | c |"].join("\n"),
    );
  });

  it("returns the input unchanged when the cursor is outside a Markdown table", () => {
    const input = ["paragraph", "", "| a | b |", "| --- | --- |"].join("\n");

    assert.equal(formatMarkdownTable(input, 1), input);
    assert.equal(formatMarkdownTable(input, 99), input);
  });

  it("matches the legacy formatter's LF output for changed CRLF input", () => {
    const input = "|a|b|\r\n|-|-|\r\n|1|2|\r\n";

    assert.equal(formatMarkdownTable(input, 2), "| a | b |\n| --- | --- |\n| 1 | 2 |\n");
  });

  it("preserves legacy CRLF input when the table needs no changes", () => {
    const input = "| a | b |\r\n| --- | --- |\r\n| 1 | 2 |\r\n";

    assert.equal(formatMarkdownTable(input, 2), input);
  });
});
