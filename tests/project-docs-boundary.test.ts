import { readdirSync, readFileSync } from "node:fs";
import { join, relative, sep } from "node:path";
import { describe, expect, it } from "vitest";

// PJR-WW5X: after PJR-DK3Q the tests live in the product repository (specdojo-cli) and the project
// documents and config in the project repository (specdojo-specdojo). A test that reads them from
// this repository would fail there, so it must read a fixed copy under tests/fixtures/ instead.
// The check looks for the usual ways tests reach the real repository; it is a guard, not a proof.

const testsRoot = join(import.meta.dirname);
const repoRoot = join(testsRoot, "..");

const realRepositoryReads: Array<{ name: string; pattern: RegExp }> = [
  {
    name: "a project document or project config joined to the real repository root",
    pattern:
      /\b(?:originalCwd|originalRoot|REAL_REPO_ROOT|sourceRoot)\s*,\s*["'`](?:docs\/ja\/projects\/|\.specdojo\/)/u,
  },
  {
    name: "a project document read relative to the working directory",
    pattern: /\b(?:readFileSync|existsSync|readdirSync)\(\s*["'`]docs\/ja\/projects\//u,
  },
];

function testFiles(directory: string): string[] {
  return readdirSync(directory, { withFileTypes: true })
    .flatMap((entry) => {
      const path = join(directory, entry.name);
      if (entry.isDirectory()) return entry.name === "fixtures" ? [] : testFiles(path);
      return /\.(?:ts|mts|js|mjs)$/u.test(entry.name) ? [path] : [];
    })
    .sort();
}

describe("project document boundary of the tests", () => {
  it("does not read project documents or the project config of this repository", () => {
    const self = import.meta.filename;
    const files = testFiles(testsRoot).filter((file) => file !== self);
    const findings = files.flatMap((file) =>
      readFileSync(file, "utf8")
        .split("\n")
        .flatMap((line, index) =>
          realRepositoryReads
            .filter(({ pattern }) => pattern.test(line))
            .map(
              ({ name }) =>
                `${relative(repoRoot, file).split(sep).join("/")}:${index + 1}: ${name}`,
            ),
        ),
    );

    expect(findings).toEqual([]);
  });

  it.each([
    ['join(originalCwd, "docs/ja/projects/prj-0001/jobs", name)'],
    ['join(REAL_REPO_ROOT, ".specdojo/exec-defaults.yaml")'],
    ['readFileSync("docs/ja/projects/prj-0001/jobs/job-grade-kata.yaml", "utf8")'],
  ])("detects a real repository read in %s", (line) => {
    expect(realRepositoryReads.some(({ pattern }) => pattern.test(line))).toBe(true);
  });

  it.each([
    ['join(root, "docs/ja/projects/prj-0001/010-deliverables-catalog")'],
    ['join(REAL_REPO_ROOT, "docs/ja/specdojo/templates")'],
    ['readFileSync(".specdojo/specdojo.config.json", "utf8")'],
  ])("allows temporary roots and distributed kata in %s", (line) => {
    expect(realRepositoryReads.some(({ pattern }) => pattern.test(line))).toBe(false);
  });
});
