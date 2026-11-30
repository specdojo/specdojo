import { existsSync } from "node:fs";
import { isAbsolute, join, relative, resolve } from "node:path";
import { specdojoPackageRootDir } from "./package-paths.js";
import { specdojoRootDir } from "./specdojo-config.js";
import { DEFAULT_KATA_LOCALE, readKataLocale, type KataLocale } from "./kata-locale.js";

const SPECDOJO_TEMPLATES_RELATIVE_DIR = "docs/ja/specdojo/templates";

export type SpecdojoResolutionRoots = {
  repositoryRoot?: string;
  packageRoot?: string;
  /** Overrides `kata_locale` read from the repository config. */
  kataLocale?: KataLocale;
};

// 言語の variant を持つ kata の置き場所。exec-template・defaults・schema は CLI の版と
// 対応する参照固定の資源のため、kata_locale では切り替えない。
const LOCALIZED_KATA_DIRS = ["rulebooks", "standards", "recipes", "samples", "templates"];
const DEFAULT_LOCALE_PREFIX = `docs/${DEFAULT_KATA_LOCALE}/specdojo/`;

export function resolveKataLocale(roots: SpecdojoResolutionRoots = {}): KataLocale {
  return roots.kataLocale ?? readKataLocale(roots.repositoryRoot ?? specdojoRootDir());
}

// 既定の言語の kata パスを、指定の言語の variant のパスへ置き換える。対象外のパスや
// 既定の言語では undefined を返す。
export function kataLocaleVariantPath(
  relativePath: string,
  locale: KataLocale,
): string | undefined {
  if (locale === DEFAULT_KATA_LOCALE) return undefined;
  const normalized = relativePath.replaceAll("\\", "/").replace(/^\.\//, "");
  if (!normalized.startsWith(DEFAULT_LOCALE_PREFIX)) return undefined;
  const rest = normalized.slice(DEFAULT_LOCALE_PREFIX.length);
  const directory = rest.split("/")[0];
  if (!LOCALIZED_KATA_DIRS.includes(directory)) return undefined;
  return `docs/${locale}/specdojo/${rest}`;
}

export type ResolvedSpecdojoResource = {
  path: string;
  locale: KataLocale;
  /** True when the selected locale had no variant and the default locale was used. */
  fallback: boolean;
};

// kata と schema は同じ規則で解決する。呼び出し側ごとに fallback の実装を持つと、
// eject 済みファイルと package 同梱ファイルが混在する場合に優先順位がずれるため、
// 候補の組み立てと存在判定をこのモジュールへ集約する。
function normalizedResourcePath(relativePath: string): string {
  const normalized = relativePath.replaceAll("\\", "/").replace(/^\.\//, "");
  if (
    !normalized ||
    isAbsolute(relativePath) ||
    normalized === ".." ||
    normalized.startsWith("../") ||
    normalized.includes("/../")
  ) {
    throw new Error(`SpecDojo resource path must be repository-relative: ${relativePath}`);
  }
  if (
    normalized !== "docs/ja/specdojo" &&
    !normalized.startsWith("docs/ja/specdojo/") &&
    normalized !== "docs/specdojo/schemas" &&
    !normalized.startsWith("docs/specdojo/schemas/")
  ) {
    throw new Error(`Unsupported SpecDojo resource path: ${relativePath}`);
  }
  return normalized;
}

export function specdojoResourceCandidates(
  relativePath: string,
  roots: SpecdojoResolutionRoots = {},
): { repositoryPath: string; bundledPath: string } {
  const normalized = normalizedResourcePath(relativePath);
  return {
    repositoryPath: resolve(roots.repositoryRoot ?? specdojoRootDir(), normalized),
    bundledPath: resolve(roots.packageRoot ?? specdojoPackageRootDir(), normalized),
  };
}

// 解決順は「利用リポジトリ（指定の言語 → ja）→ package 同梱（指定の言語 → ja）」とする。
// eject した利用リポジトリの kata が同梱より優先される順を保ったまま、各置き場所の中で
// 指定の言語の variant を先に探す。
export function resolveSpecdojoResourceIfExists(
  relativePath: string,
  roots: SpecdojoResolutionRoots = {},
): ResolvedSpecdojoResource | undefined {
  const { repositoryPath, bundledPath } = specdojoResourceCandidates(relativePath, roots);
  const locale = resolveKataLocale(roots);
  const variantPath = kataLocaleVariantPath(normalizedResourcePath(relativePath), locale);
  const variant = variantPath ? variantCandidates(variantPath, roots) : undefined;
  const candidates: ResolvedSpecdojoResource[] = [
    ...(variant ? [{ path: variant.repositoryPath, locale, fallback: false }] : []),
    { path: repositoryPath, locale: DEFAULT_KATA_LOCALE, fallback: variant !== undefined },
    ...(variant ? [{ path: variant.bundledPath, locale, fallback: false }] : []),
    { path: bundledPath, locale: DEFAULT_KATA_LOCALE, fallback: variant !== undefined },
  ];
  return candidates.find((candidate) => existsSync(candidate.path));
}

function variantCandidates(
  variantPath: string,
  roots: SpecdojoResolutionRoots,
): { repositoryPath: string; bundledPath: string } {
  return {
    repositoryPath: resolve(roots.repositoryRoot ?? specdojoRootDir(), variantPath),
    bundledPath: resolve(roots.packageRoot ?? specdojoPackageRootDir(), variantPath),
  };
}

export function resolveSpecdojoPathIfExists(
  relativePath: string,
  roots: SpecdojoResolutionRoots = {},
): string | undefined {
  return resolveSpecdojoResourceIfExists(relativePath, roots)?.path;
}

// ディレクトリを列挙する処理向け。両方が存在する場合も repository を先に返し、
// 呼び出し側が同じ相対ファイル名を先勝ちで重複除去できるようにする。
export function specdojoDirectoryPaths(
  relativePath: string,
  roots: SpecdojoResolutionRoots = {},
): string[] {
  const { repositoryPath, bundledPath } = specdojoResourceCandidates(relativePath, roots);
  return [...new Set([repositoryPath, bundledPath])].filter((path) => existsSync(path));
}

export function resolveSpecdojoPath(
  relativePath: string,
  roots: SpecdojoResolutionRoots = {},
): string {
  const resolved = resolveSpecdojoPathIfExists(relativePath, roots);
  if (resolved) return resolved;

  const { repositoryPath, bundledPath } = specdojoResourceCandidates(relativePath, roots);
  throw new Error(
    `SpecDojo resource not found: ${relativePath}\n` +
      `Searched repository resource: ${repositoryPath}\n` +
      `Searched bundled package resource: ${bundledPath}`,
  );
}

// plan に記載する参照は、実際に選ばれたファイルを利用者リポジトリからの相対パスで表す。
// npm 導入時は node_modules/specdojo/...、SpecDojo 自身の src/dist 実行時は docs/... になる。
// 利用者リポジトリの外へ解決された場合（別 checkout から CLI を実行した場合など）は、
// `../` で遡る相対パスが agent の作業ディレクトリ基準で不安定になるため絶対パスを返す。
export function specdojoReferencePath(
  absolutePath: string,
  roots: Pick<SpecdojoResolutionRoots, "repositoryRoot"> = {},
): string {
  const repositoryRoot = roots.repositoryRoot ?? specdojoRootDir();
  const relativePath = relative(repositoryRoot, absolutePath).replaceAll("\\", "/");
  if (relativePath === "" || relativePath === ".." || relativePath.startsWith("../")) {
    return absolutePath.replaceAll("\\", "/");
  }
  return relativePath;
}

export function resolveSpecdojoReferencePathIfExists(
  relativePath: string,
  roots: SpecdojoResolutionRoots = {},
): string | undefined {
  const resolved = resolveSpecdojoPathIfExists(relativePath, roots);
  return resolved ? specdojoReferencePath(resolved, roots) : undefined;
}

export function resolveSpecdojoTemplatesDir(roots: SpecdojoResolutionRoots = {}): string {
  const resolved = resolveSpecdojoPathIfExists(SPECDOJO_TEMPLATES_RELATIVE_DIR, roots);
  if (resolved) return resolved;

  const { repositoryPath, bundledPath } = specdojoResourceCandidates(
    SPECDOJO_TEMPLATES_RELATIVE_DIR,
    roots,
  );

  throw new Error(
    `Templates directory not found.\n` +
      `Searched repository templates: ${repositoryPath}\n` +
      `Searched bundled package templates: ${bundledPath}`,
  );
}

// 利用者リポジトリの template を上書きとして優先し、無い場合だけ npm package に
// 同梱した原本へフォールバックする。両方に無い場合は調査できるよう探索元をすべて示す。
export function resolveSpecdojoTemplatePath(
  templateFileName: string,
  roots: SpecdojoResolutionRoots = {},
): string {
  const relativePath = join(SPECDOJO_TEMPLATES_RELATIVE_DIR, templateFileName);
  const resolved = resolveSpecdojoPathIfExists(relativePath, roots);
  if (resolved) return resolved;

  const { repositoryPath, bundledPath } = specdojoResourceCandidates(relativePath, roots);

  throw new Error(
    `Template not found: ${templateFileName}\n` +
      `Searched repository template: ${repositoryPath}\n` +
      `Searched bundled package template: ${bundledPath}`,
  );
}
