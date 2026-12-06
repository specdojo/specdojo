import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  collectDeclaredRepos,
  LOCAL_CONFIG_FILE,
  parseIndexLocation,
  resolveIndexLocation,
  SHARED_CONFIG_FILE,
  type RepoConfigSource,
} from "../src/repo-path";

function shared(repos: unknown[], extra: Record<string, unknown> = {}): RepoConfigSource {
  return {
    file: SHARED_CONFIG_FILE,
    config: { version: 1, ...extra, projects: { "prj-0001": { repos } } },
  };
}

function local(repos: unknown[]): RepoConfigSource {
  return { file: LOCAL_CONFIG_FILE, config: { version: 1, projects: { "prj-0001": { repos } } } };
}

describe("parseIndexLocation", () => {
  it("keeps a project path without a repository or line", () => {
    assert.deepEqual(parseIndexLocation("docs/ja/a.md"), { path: "docs/ja/a.md", line: undefined });
  });

  it("splits the line of a YAML item", () => {
    assert.deepEqual(parseIndexLocation("docs/ja/a.yaml:42"), { path: "docs/ja/a.yaml", line: 42 });
  });

  it("splits a repository-qualified path with a line", () => {
    assert.deepEqual(parseIndexLocation("kata:docs/b.yaml:7"), {
      repo: "kata",
      path: "docs/b.yaml",
      line: 7,
    });
  });

  it("does not treat a Windows drive letter as a repository", () => {
    assert.deepEqual(parseIndexLocation("C:/work/a.md"), { path: "C:/work/a.md", line: undefined });
  });
});

describe("collectDeclaredRepos", () => {
  it("lets the local config replace the path of a shared repository", () => {
    const repos = collectDeclaredRepos([
      shared([{ name: "kata", path: "../kata" }]),
      local([{ name: "kata", path: "../../checkouts/kata" }]),
    ]);

    assert.deepEqual(repos.get("kata"), {
      name: "kata",
      path: "../../checkouts/kata",
      declaredIn: [SHARED_CONFIG_FILE, LOCAL_CONFIG_FILE],
    });
  });

  it("adds a repository declared only in the local config", () => {
    const repos = collectDeclaredRepos([shared([]), local([{ name: "app", path: "../app" }])]);

    assert.equal(repos.get("app")?.path, "../app");
  });

  it("prefers the current project when two projects declare the same name", () => {
    const repos = collectDeclaredRepos([
      {
        file: SHARED_CONFIG_FILE,
        config: {
          current_project: "prj-0002",
          projects: {
            "prj-0001": { repos: [{ name: "kata", path: "../one" }] },
            "prj-0002": { repos: [{ name: "kata", path: "../two" }] },
          },
        },
      },
    ]);

    assert.equal(repos.get("kata")?.path, "../two");
  });

  it("ignores missing and malformed config files", () => {
    const repos = collectDeclaredRepos([
      { file: SHARED_CONFIG_FILE, config: undefined },
      { file: LOCAL_CONFIG_FILE, config: { projects: { "prj-0001": { repos: "kata" } } } },
    ]);

    assert.equal(repos.size, 0);
  });
});

describe("resolveIndexLocation", () => {
  const repos = collectDeclaredRepos([
    shared([
      { name: "kata", path: "../specdojo-kata" },
      { name: "abs", path: "/srv/abs" },
      { name: "nopath", path: "" },
    ]),
  ]);

  it("resolves an un-prefixed entry as a workspace path, as before", () => {
    assert.deepEqual(resolveIndexLocation("docs/ja/a.yaml:3", repos), {
      ok: true,
      path: "docs/ja/a.yaml",
      absolute: false,
      line: 3,
    });
  });

  it("resolves a repository entry through repos[].path", () => {
    assert.deepEqual(resolveIndexLocation("kata:docs/b.md", repos), {
      ok: true,
      path: "../specdojo-kata/docs/b.md",
      absolute: false,
      line: undefined,
      repo: "kata",
      repoRoot: "../specdojo-kata",
    });
  });

  it("resolves repos[].path from the main working tree of a linked worktree", () => {
    const actual = resolveIndexLocation("kata:docs/b.md:9", repos, {
      repositoryRoot: "../../specdojo",
      multiRepoTaskWorktree: false,
    });

    assert.ok(actual.ok);
    assert.equal(actual.path, "../../specdojo-kata/docs/b.md");
    assert.equal(actual.line, 9);
  });

  it("uses the sibling task worktree inside a multi-repository project worktree", () => {
    const actual = resolveIndexLocation("kata:docs/b.md", repos, {
      repositoryRoot: "../../../specdojo",
      multiRepoTaskWorktree: true,
    });

    assert.ok(actual.ok);
    assert.equal(actual.path, "../kata/docs/b.md");
  });

  it("keeps an absolute repos[].path absolute", () => {
    const actual = resolveIndexLocation("abs:docs/c.md", repos);

    assert.ok(actual.ok);
    assert.equal(actual.absolute, true);
    assert.equal(actual.path, "/srv/abs/docs/c.md");
  });

  it("names the repository and both config files for an undeclared repository", () => {
    const actual = resolveIndexLocation("missing:docs/d.md", repos);

    assert.equal(actual.ok, false);
    assert.ok(!actual.ok);
    assert.match(actual.message, /repository "missing"/);
    assert.ok(actual.message.includes(SHARED_CONFIG_FILE));
    assert.ok(actual.message.includes(LOCAL_CONFIG_FILE));
  });

  it("names the repository and the declaring file for a repository without a path", () => {
    const actual = resolveIndexLocation("nopath:docs/e.md", repos);

    assert.ok(!actual.ok);
    assert.match(actual.message, /repository "nopath" .* has no path/);
    assert.ok(actual.message.includes(`declared in ${SHARED_CONFIG_FILE}`));
  });

  it("rejects a path that leaves the repository", () => {
    const actual = resolveIndexLocation("kata:../other/f.md", repos);

    assert.ok(!actual.ok);
    assert.match(actual.message, /outside repository "kata"/);
  });
});
