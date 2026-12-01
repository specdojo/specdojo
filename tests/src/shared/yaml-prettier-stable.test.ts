import { format } from "prettier";
import { describe, expect, it } from "vitest";
import { dumpPrettierStable, load } from "../../../src/shared/yaml.js";

// リポジトリの .prettierrc.yaml と同じ設定で整える（commit hook の prettier と同じ結果）。
async function prettierYaml(source: string): Promise<string> {
  return format(source, { parser: "yaml", printWidth: 100, proseWrap: "preserve" });
}

describe("dumpPrettierStable", () => {
  it("single-quotes a value that contains double quotes, as Prettier does", () => {
    const actual = dumpPrettierStable({ anchor: 'report -> exec_cycle: "19. 判断事項"' });

    expect(actual).toBe("anchor: 'report -> exec_cycle: \"19. 判断事項\"'\n");
  });

  it("keeps double quotes when the value needs an escape other than a quote", () => {
    const actual = dumpPrettierStable({ value: 'tab\t"q"' });

    expect(actual).toBe('value: "tab\\t\\"q\\""\n');
  });

  it("doubles single quotes inside a value converted to single quotes", () => {
    const data = { value: 'it\'s "q": x' };

    const actual = dumpPrettierStable(data);

    expect(actual).toBe("value: 'it''s \"q\": x'\n");
    expect(load(actual)).toEqual(data);
  });

  it("leaves block scalar bodies that start with a double quote untouched", () => {
    const data = { body: '"q": 1\n- "r"\n' };

    const actual = dumpPrettierStable(data);

    expect(actual).toBe('body: |\n  "q": 1\n  - "r"\n');
    expect(load(actual)).toEqual(data);
  });

  it("produces output that Prettier leaves unchanged for quoted keys, sequences, and nesting", async () => {
    const data = {
      '"key"': "v",
      findings: [
        { anchor: '"baseURL": "http://host.docker.internal:11434/v1",', line: 3 },
        { anchor: '| `販売DB[("販売DB")]` |', message: "plain text" },
      ],
      list: ['- "q"', "'only single'", "#", "", "x: y"],
      multiline: 'line1\nline2 "q"',
    };

    const actual = dumpPrettierStable(data, { lineWidth: 120, noRefs: true });

    expect(await prettierYaml(actual)).toBe(actual);
    expect(load(actual)).toEqual(data);
  });
});
