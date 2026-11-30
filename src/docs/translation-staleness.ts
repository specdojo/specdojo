import { execFileSync } from "node:child_process";
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join, relative } from "node:path";
import { gitEnvironment } from "../shared/git-environment.js";
import { load } from "../shared/yaml.js";
import { readSpecdojoNamespace } from "./frontmatter-namespace.js";

export type TranslationStatus =
  "fresh" | "stale" | "missing-translated-from" | "commit-not-found" | "source-missing";

export interface TranslationStalenessRow {
  translation: string;
  source: string;
  status: TranslationStatus;
  commit?: string;
  newerCommitCount?: number;
  latestCommit?: string;
}

export interface TranslationStalenessOptions {
  /** docs 直下の言語ディレクトリ名。省略時は `.specdojo/index-config.yaml` の `locales` から決める。 */
  locales?: string[];
  /** 正本の言語。省略時は `ja`。`translated_from.locale` があればそちらを優先する。 */
  sourceLocale?: string;
  docsDir?: string;
}

const DEFAULT_SOURCE_LOCALE = "ja";
const INDEX_CONFIG_REL = ".specdojo/index-config.yaml";

function git(repoRoot: string, args: string[]): string | undefined {
  try {
    return execFileSync("git", args, {
      cwd: repoRoot,
      env: gitEnvironment(),
      encoding: "utf8",
      stdio: ["ignore", "pipe", "ignore"],
    });
  } catch {
    return undefined;
  }
}

export function loadLocales(repoRoot: string): string[] {
  const configPath = join(repoRoot, INDEX_CONFIG_REL);
  if (!existsSync(configPath)) return [];
  const parsed: unknown = load(readFileSync(configPath, "utf8"));
  if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) return [];
  const locales = (parsed as { locales?: unknown }).locales;
  if (!Array.isArray(locales)) return [];
  return locales.filter((value): value is string => typeof value === "string");
}

function listMarkdownFiles(dir: string): string[] {
  if (!existsSync(dir)) return [];
  const files: string[] = [];
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const full = join(dir, entry.name);
    if (entry.isDirectory()) files.push(...listMarkdownFiles(full));
    else if (entry.isFile() && entry.name.endsWith(".md")) files.push(full);
  }
  return files.sort();
}

function toPosix(path: string): string {
  return path.split("\\").join("/");
}

function classify(
  repoRoot: string,
  translation: string,
  source: string,
  commit: string | undefined,
): TranslationStalenessRow {
  const base = { translation, source };
  if (!commit) return { ...base, status: "missing-translated-from" };
  if (!existsSync(join(repoRoot, source))) return { ...base, status: "source-missing", commit };
  if (git(repoRoot, ["cat-file", "-e", `${commit}^{commit}`]) === undefined) {
    return { ...base, status: "commit-not-found", commit };
  }
  const log = git(repoRoot, ["log", "--format=%H", `${commit}..HEAD`, "--", source]);
  if (log === undefined) return { ...base, status: "commit-not-found", commit };
  const commits = log.split("\n").filter((line) => line.length > 0);
  if (commits.length === 0) return { ...base, status: "fresh", commit, newerCommitCount: 0 };
  return {
    ...base,
    status: "stale",
    commit,
    newerCommitCount: commits.length,
    latestCommit: commits[0],
  };
}

// 翻訳 variant ごとに、translated_from.commit より後に正本が変わったかを調べる。
export function checkTranslationStaleness(
  repoRoot: string,
  options: TranslationStalenessOptions = {},
): TranslationStalenessRow[] {
  const docsDir = options.docsDir ?? "docs";
  const defaultSource = options.sourceLocale ?? DEFAULT_SOURCE_LOCALE;
  const locales = options.locales ?? loadLocales(repoRoot);
  const rows: TranslationStalenessRow[] = [];
  for (const locale of locales) {
    if (locale === defaultSource) continue;
    const localeRoot = join(repoRoot, docsDir, locale);
    for (const file of listMarkdownFiles(localeRoot)) {
      const translation = toPosix(relative(repoRoot, file));
      const rel = toPosix(relative(localeRoot, file));
      const from = readSpecdojoNamespace(readFileSync(file, "utf8")).translated_from;
      const record =
        from && typeof from === "object" && !Array.isArray(from)
          ? (from as Record<string, unknown>)
          : {};
      const sourceLocale =
        typeof record.locale === "string" && record.locale.length > 0
          ? record.locale
          : defaultSource;
      const commit =
        typeof record.commit === "string" && record.commit.length > 0 ? record.commit : undefined;
      const source = `${docsDir}/${sourceLocale}/${rel}`;
      rows.push(classify(repoRoot, translation, source, commit));
    }
  }
  return rows;
}

function describeRow(row: TranslationStalenessRow): string {
  const parts = [
    `translation: ${row.translation}`,
    `source: ${row.source}`,
    `translated_from.commit: ${row.commit ?? "-"}`,
  ];
  if (row.status === "stale") {
    parts.push(`newer source commits: ${row.newerCommitCount}`, `latest: ${row.latestCommit}`);
  }
  return `[${row.status}] ${parts.join(" | ")}`;
}

export function formatTranslationStaleness(rows: TranslationStalenessRow[]): string {
  const stale = rows.filter((row) => row.status === "stale");
  const others = rows.filter((row) => row.status !== "stale" && row.status !== "fresh");
  const fresh = rows.length - stale.length - others.length;
  const lines = [
    `Translations: ${rows.length} (stale ${stale.length}, other ${others.length}, fresh ${fresh})`,
    ...[...stale, ...others].map(describeRow),
  ];
  if (stale.length > 0) {
    lines.push("Check the diff with: git log <translated_from.commit>.. -- <source>");
  }
  return lines.join("\n") + "\n";
}
