import {
  existsSync,
  mkdtempSync,
  mkdirSync,
  readFileSync,
  rmSync,
  symlinkSync,
  writeFileSync,
} from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { afterEach, describe, expect, it } from "vitest";
import {
  antigravityRole,
  antigravitySessionArguments,
  buildAntigravitySession,
} from "../../../src/exec/antigravity-session.js";
import {
  PROTECTED_DIRECTORY_PREFIXES,
  PROTECTED_EXACT_PATHS,
} from "../../../src/exec/agent-protected-config.js";

const fixtures: string[] = [];
afterEach(() => {
  for (const root of fixtures.splice(0)) rmSync(root, { recursive: true, force: true });
});

describe("Antigravity session permissions", () => {
  it.each([false, true])("allows headless edit commands with a local profile: %s", (local) => {
    const cwd = mkdtempSync(join(tmpdir(), "specdojo-agy-session-"));
    fixtures.push(cwd);
    const profilePath = join(cwd, ".specdojo", "antigravity", "settings.edit.json");
    const content = JSON.stringify({
      customSetting: "preserved",
      permissions: {
        allow: ["command(custom-check)", "command(npm run)"],
        deny: ["command(find)", "read_file(private/)"],
        ask: ["command(npm run deploy)"],
      },
    });
    if (local) {
      mkdirSync(join(cwd, ".specdojo", "antigravity"), { recursive: true });
      writeFileSync(profilePath, content);
    }
    const { settings } = buildAntigravitySession({ role: "edit", cwd, repoRoots: [] });
    expect(settings.permissions.allow.filter((rule) => rule === "command(*)")).toHaveLength(1);
    expect(settings.permissions.allow).not.toContain("command(cat)");
    expect(settings.permissions.deny).toEqual(
      expect.arrayContaining([
        "command(git commit)",
        "command(git push)",
        "command(git config)",
        "command(git add)",
        "command(git reset)",
        "command(gh)",
        "command(rm -rf)",
        "command(sudo)",
        `write_file(${cwd}/package.json)`,
        `read_file(${cwd}/.env)`,
      ]),
    );
    if (local) {
      expect(settings.permissions.allow.filter((rule) => rule === "command(npm run)")).toHaveLength(
        1,
      );
      expect(settings.customSetting).toBe("preserved");
      expect(settings.permissions.allow).toContain("command(custom-check)");
      expect(settings.permissions.deny).toEqual(
        expect.arrayContaining(["command(find)", "read_file(private/)"]),
      );
      expect(settings.permissions.ask).toEqual(["command(npm run deploy)"]);
      expect(readFileSync(profilePath, "utf8")).toBe(content);
    } else {
      expect(existsSync(profilePath)).toBe(false);
    }
  });

  it("denies in-place rewrites and Git metadata writes that bypass write_file for edit", () => {
    const cwd = mkdtempSync(join(tmpdir(), "specdojo-agy-session-"));
    fixtures.push(cwd);
    mkdirSync(join(cwd, ".specdojo", "antigravity"), { recursive: true });
    writeFileSync(
      join(cwd, ".specdojo", "antigravity", "settings.edit.json"),
      JSON.stringify({ permissions: { allow: ["command(sed)", "command(sort)", "command(git)"] } }),
    );

    const { settings } = buildAntigravitySession({ role: "edit", cwd, repoRoots: [] });

    expect(settings.permissions.allow).toContain("command(*)");
    expect(settings.permissions.deny).toEqual(
      expect.arrayContaining([
        "command(sed -i)",
        "command(sed --in-place)",
        "command(sed -Ei)",
        "command(sort -o)",
        "command(sort --output)",
        "command(/usr/bin/sed -i)",
        "command(git update-ref)",
        "command(git tag)",
        "command(git stash)",
        "command(git checkout)",
        "command(git worktree)",
        "command(git branch -f)",
        "command(git branch -D)",
        "command(/usr/local/bin/git update-ref)",
      ]),
    );
    expect(settings.permissions.deny).not.toContain("command(sed)");
    expect(settings.permissions.deny).not.toContain("command(git branch)");
  });

  it("leaves in-place rewrites to orchestrator approval", () => {
    const { settings } = buildAntigravitySession({
      role: "orchestrator",
      cwd: "/project",
      repoRoots: [],
    });

    expect(settings.permissions.deny).not.toContain("command(sed -i)");
    expect(settings.permissions.deny).not.toContain("command(git stash)");
  });

  it.each(["review", "report", "orchestrator"] as const)(
    "does not allow every command for %s",
    (role) => {
      const cwd = mkdtempSync(join(tmpdir(), "specdojo-agy-session-"));
      fixtures.push(cwd);
      mkdirSync(join(cwd, ".specdojo", "antigravity"), { recursive: true });
      writeFileSync(
        join(cwd, ".specdojo", "antigravity", `settings.${role}.json`),
        JSON.stringify({ permissions: { allow: ["command(custom-check)"] } }),
      );
      const { settings } = buildAntigravitySession({ role, cwd, repoRoots: [] });
      expect(settings.permissions.allow).toContain("command(custom-check)");
      expect(settings.permissions.allow).not.toContain("command(*)");
    },
  );

  it("protects every repository while allowing edit artifacts under declared roots only", () => {
    const { settings, roots } = buildAntigravitySession({
      role: "edit",
      cwd: "/project",
      repoRoots: ["/task/app", "/task/app"],
    });
    expect(roots).toEqual(["/project/", "/task/app/"]);
    for (const root of roots) {
      expect(settings.permissions.allow).toContain(`write_file(${root})`);
      expect(settings.permissions.deny).toContain(`read_file(${root}.env)`);
      expect(settings.permissions.deny).toContain(`read_file(${root}secrets/)`);
      expect(settings.permissions.deny).toContain(`write_file(${root}.git)`);
      for (const protectedPath of [...PROTECTED_DIRECTORY_PREFIXES, ...PROTECTED_EXACT_PATHS]) {
        expect(settings.permissions.deny).toContain(`write_file(${root}${protectedPath})`);
      }
    }
    expect(JSON.stringify(settings)).not.toContain("/undeclared");
    expect(settings.toolPermission).toBe("request-review");
  });

  it.each(["review", "report"] as const)(
    "denies file, shell, and MCP writes for %s despite local broad allows",
    (role) => {
      const cwd = mkdtempSync(join(tmpdir(), "specdojo-agy-session-"));
      fixtures.push(cwd);
      mkdirSync(join(cwd, ".specdojo", "antigravity"), { recursive: true });
      writeFileSync(
        join(cwd, ".specdojo", "antigravity", `settings.${role}.json`),
        JSON.stringify({ permissions: { allow: ["write_file(*)", "command(*)", "mcp(*)"] } }),
      );
      const { settings } = buildAntigravitySession({ role, cwd, repoRoots: ["/product"] });
      expect(settings.permissions.deny).toEqual(
        expect.arrayContaining(["write_file(*)", "command(*)", "mcp(*)", "unsandboxed(*)"]),
      );
      expect(settings.permissions.allow).toContain("read_file(/product/)");
    },
  );

  it("lets orchestrators edit protected configuration but protects secrets and Git metadata", () => {
    const { settings } = buildAntigravitySession({
      role: "orchestrator",
      cwd: "/project",
      repoRoots: ["/product"],
    });
    expect(settings.permissions.allow).toContain("write_file(/product/)");
    expect(settings.permissions.deny).not.toContain("write_file(/product/package.json)");
    expect(settings.permissions.deny).toContain("read_file(/product/.env)");
    expect(settings.permissions.deny).toContain("command(git push)");
  });

  it("canonicalizes symlink roots and includes discovered commitlint configuration", () => {
    const cwd = mkdtempSync(join(tmpdir(), "specdojo-agy-session-"));
    fixtures.push(cwd);
    mkdirSync(join(cwd, "product"));
    symlinkSync(join(cwd, "product"), join(cwd, "alias"));
    writeFileSync(join(cwd, "product", "commitlint.config.cts"), "");
    const { roots, settings } = buildAntigravitySession({
      role: "edit",
      cwd,
      repoRoots: [join(cwd, "product"), join(cwd, "alias")],
    });
    expect(roots).toHaveLength(2);
    expect(settings.permissions.deny).toContain(`write_file(${cwd}/product/commitlint.config.cts)`);
  });

  it.each(['{"permissions":{"deny":"all"}}', '{"permissions":[]}', "[]", "invalid JSON"])(
    "rejects malformed local settings %s",
    (content) => {
      const cwd = mkdtempSync(join(tmpdir(), "specdojo-agy-session-"));
      fixtures.push(cwd);
      mkdirSync(join(cwd, ".specdojo", "antigravity"), { recursive: true });
      writeFileSync(join(cwd, ".specdojo", "antigravity", "settings.edit.json"), content);
      expect(() => buildAntigravitySession({ role: "edit", cwd, repoRoots: [] })).toThrow();
    },
  );

  it.each([
    "--settings",
    "--settings={}",
    "--dangerously-skip-permissions",
    "--mode=auto",
    "--project=other",
    "--conversation",
    "--agent",
    "-settings={}",
    "-dangerously-skip-permissions",
    "-c",
  ])("rejects session override %s", (arg) => {
    expect(() =>
      antigravitySessionArguments({
        role: "edit",
        cwd: "/project",
        repoRoots: [],
        providerArgs: [arg],
      }),
    ).toThrow(/cannot be overridden/);
  });

  it("rejects undeclared extra directories and permission syntax injection", () => {
    expect(() =>
      antigravitySessionArguments({
        role: "edit",
        cwd: "/project",
        repoRoots: [],
        providerArgs: ["--add-dir", "/other"],
      }),
    ).toThrow(/Undeclared/);
    expect(() =>
      buildAntigravitySession({ role: "edit", cwd: "/project(*)", repoRoots: [] }),
    ).toThrow(/Unsupported/);
    expect(() => antigravityRole("unknown")).toThrow(/Invalid/);
    for (const arg of ["--", "positional-prompt"]) {
      expect(() =>
        antigravitySessionArguments({
          role: "edit",
          cwd: "/project",
          repoRoots: [],
          providerArgs: [arg],
        }),
      ).toThrow();
    }
  });

  it("passes exactly one settings object, preserves prompts, and deduplicates declared dirs", () => {
    const prompt = 'literal "quotes" $(text)';
    const args = antigravitySessionArguments({
      role: "edit",
      cwd: "/project",
      repoRoots: ["/product"],
      providerArgs: ["-p", prompt, "--add-dir", "/product"],
    });
    expect(args.slice(0, 2)).toEqual(["-p", prompt]);
    expect(args.filter((arg) => arg === "--settings")).toHaveLength(1);
    expect(args.filter((arg) => arg === "/product")).toHaveLength(1);
    expect(JSON.parse(args.at(-1)!)).toHaveProperty("permissions");
  });
});
