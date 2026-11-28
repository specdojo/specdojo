import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { spawnSync } from "node:child_process";
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { gitEnvironment } from "../../../src/shared/git-environment.js";
import {
  checkTranslationStaleness,
  formatTranslationStaleness,
} from "../../../src/docs/translation-staleness.js";

function git(cwd: string, ...args: string[]): string {
  const result = spawnSync("git", args, { cwd, env: gitEnvironment(), encoding: "utf8" });
  if (result.status !== 0) throw new Error(`git ${args.join(" ")} failed: ${result.stderr}`);
  return result.stdout.trim();
}

function write(repo: string, rel: string, content: string): void {
  const path = join(repo, rel);
  mkdirSync(dirname(path), { recursive: true });
  writeFileSync(path, content, "utf8");
}

function translation(commit?: string): string {
  const from = commit ? `  translated_from:\n    locale: ja\n    commit: "${commit}"\n` : "";
  return `---\nspecdojo:\n  id: x\n${from}---\n\n# T\n`;
}

function commitAll(repo: string, message: string): string {
  git(repo, "add", ".");
  git(repo, "commit", "-m", message);
  return git(repo, "rev-parse", "HEAD");
}

describe("checkTranslationStaleness", () => {
  let repo: string;

  beforeEach(() => {
    repo = mkdtempSync(join(tmpdir(), "specdojo-stale-"));
    git(repo, "init");
  });

  afterEach(() => {
    rmSync(repo, { recursive: true, force: true });
  });

  it("classifies fresh, stale, missing, unknown-commit and source-less translations", () => {
    write(repo, ".specdojo/index-config.yaml", "locales:\n  - ja\n  - en\n");
    write(repo, "docs/ja/fresh.md", "# fresh\n");
    write(repo, "docs/ja/stale.md", "# stale v1\n");
    write(repo, "docs/ja/nofrom.md", "# nofrom\n");
    write(repo, "docs/ja/badcommit.md", "# badcommit\n");
    const base = commitAll(repo, "base");

    write(repo, "docs/ja/stale.md", "# stale v2\n");
    commitAll(repo, "edit stale 1");
    write(repo, "docs/ja/stale.md", "# stale v3\n");
    const latest = commitAll(repo, "edit stale 2");

    write(repo, "docs/en/fresh.md", translation(base));
    write(repo, "docs/en/stale.md", translation(base));
    write(repo, "docs/en/nofrom.md", translation());
    write(repo, "docs/en/badcommit.md", translation("0".repeat(40)));
    write(repo, "docs/en/orphan.md", translation(base));
    commitAll(repo, "translations");

    const rows = checkTranslationStaleness(repo);
    const byPath = new Map(rows.map((row) => [row.translation, row]));

    expect(byPath.get("docs/en/fresh.md")?.status).toBe("fresh");
    expect(byPath.get("docs/en/stale.md")).toMatchObject({
      status: "stale",
      source: "docs/ja/stale.md",
      commit: base,
      newerCommitCount: 2,
      latestCommit: latest,
    });
    expect(byPath.get("docs/en/nofrom.md")?.status).toBe("missing-translated-from");
    expect(byPath.get("docs/en/badcommit.md")?.status).toBe("commit-not-found");
    expect(byPath.get("docs/en/orphan.md")?.status).toBe("source-missing");
    expect(rows).toHaveLength(5);
  });

  it("derives target locales from index-config and skips the source locale", () => {
    write(repo, ".specdojo/index-config.yaml", "locales:\n  - ja\n  - fr\n");
    write(repo, "docs/ja/a.md", "# a\n");
    write(repo, "docs/en/a.md", translation());
    const base = commitAll(repo, "base");
    write(repo, "docs/fr/a.md", translation(base));
    commitAll(repo, "fr");

    const rows = checkTranslationStaleness(repo);

    expect(rows.map((row) => row.translation)).toEqual(["docs/fr/a.md"]);
  });

  it("formats stale rows with the git log hint", () => {
    const text = formatTranslationStaleness([
      {
        translation: "docs/en/a.md",
        source: "docs/ja/a.md",
        status: "stale",
        commit: "abc",
        newerCommitCount: 3,
        latestCommit: "def",
      },
    ]);

    expect(text).toContain("[stale] translation: docs/en/a.md | source: docs/ja/a.md");
    expect(text).toContain("newer source commits: 3 | latest: def");
    expect(text).toContain("git log <translated_from.commit>.. -- <source>");
  });
});
