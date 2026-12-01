import { createRequire } from "node:module";
import {
  dump as dumpWithJsYaml,
  load as loadWithJsYaml,
  type DumpOptions,
  type LoadOptions,
} from "js-yaml";

const require = createRequire(import.meta.url);
const jsYamlSchemas = require("js-yaml") as Record<string, unknown>;
const legacyLoadSchema = (jsYamlSchemas.YAML11_SCHEMA ??
  jsYamlSchemas.DEFAULT_SCHEMA) as LoadOptions["schema"];
const usesV5Api = jsYamlSchemas.YAML11_SCHEMA !== undefined;

if (legacyLoadSchema === undefined) {
  throw new Error("js-yaml does not expose a YAML 1.1-compatible schema");
}

/** Load YAML with the scalar and merge-key behavior used by js-yaml 4. */
export function load(source: string, options: LoadOptions = {}): unknown {
  return loadWithJsYaml(source, { ...options, schema: options.schema ?? legacyLoadSchema });
}

export type CompatibleDumpOptions = DumpOptions & {
  quoteStyle?: "single" | "double";
};

/** Dump YAML using the v5 option name while remaining runnable before the dependency handoff. */
export function dump(input: unknown, options: CompatibleDumpOptions = {}): string {
  const normalized = { ...options } as Record<string, unknown>;
  const quoteStyle = normalized.quoteStyle;
  delete normalized.quoteStyle;

  if (quoteStyle !== undefined) {
    normalized[usesV5Api ? "quoteStyle" : "quotingType"] = usesV5Api
      ? quoteStyle
      : quoteStyle === "single"
        ? "'"
        : '"';
  }

  return dumpWithJsYaml(input, normalized as DumpOptions);
}

// Prettier の YAML 整形（singleQuote: false）は、二重引用符の scalar が `\"` 以外の escape を
// 含まず、値に `"` を含むときだけ単引用符へ書き換える。js-yaml の二重引用符の出力へ同じ規則を
// 当て、書き出した YAML が commit hook の prettier の前後で変わらないようにする（PJR-E338）。
function toPrettierQuotedScalar(raw: string): string {
  if (/\\[^"]/u.test(raw) || !raw.includes('"')) return `"${raw}"`;
  return `'${raw.replaceAll('\\"', '"').replaceAll("'", "''")}'`;
}

// 二重引用符の scalar の終わり（閉じる `"` の位置）を返す。js-yaml は二重引用符の scalar を
// 1 行で書くため、行の中だけを見る。
function doubleQuotedScalarEnd(line: string, start: number): number {
  for (let index = start + 1; index < line.length; index++) {
    if (line[index] === "\\") {
      index++;
      continue;
    }
    if (line[index] === '"') return index;
  }
  return -1;
}

// js-yaml は `: ` を含む値を引用符で囲むため、素の `xxx: ` はキーとみなせる。
const PLAIN_KEY = /^[^\s"'#|>-][^:]*: /u;

function normalizeQuotedScalarsInLine(line: string): string {
  let output = "";
  let index = 0;
  // scalar が始まり得る位置は、字下げの後・`- ` の後・`: ` の後に限られる。
  for (;;) {
    while (line[index] === " ") output += line[index++];
    if (line.startsWith("- ", index)) {
      output += "- ";
      index += 2;
      continue;
    }
    const plainKey = PLAIN_KEY.exec(line.slice(index));
    if (plainKey) {
      output += plainKey[0];
      index += plainKey[0].length;
      continue;
    }
    if (line[index] !== '"') return output + line.slice(index);
    const end = doubleQuotedScalarEnd(line, index);
    if (end < 0) return output + line.slice(index);
    output += toPrettierQuotedScalar(line.slice(index + 1, end));
    index = end + 1;
    if (!line.startsWith(": ", index)) return output + line.slice(index);
    output += ": ";
    index += 2;
  }
}

// 字下げ・`- `・キー（素・二重引用符・単引用符）の後に、ブロック scalar の指示子だけが続く行。
const BLOCK_SCALAR_HEADER =
  /^ *(?:- )*(?:[^\s"'#-][^:]*: |"(?:[^"\\]|\\.)*": |'(?:[^']|'')*': )?[|>][1-9]?[+-]?[1-9]?$/u;

/** Dump block-style YAML whose quoted scalars already match Prettier's output. */
export function dumpPrettierStable(input: unknown, options: CompatibleDumpOptions = {}): string {
  const rendered = dump(input, { ...options, quoteStyle: "double" });
  const lines: string[] = [];
  // ブロック scalar（`|-`・`>-` など）の本文は値そのものなので書き換えない。本文は見出しの
  // 行より深く字下げされ、空行を挟むことがある。
  let blockHeaderIndent: number | undefined;
  for (const line of rendered.split("\n")) {
    const indent = line.length - line.trimStart().length;
    if (blockHeaderIndent !== undefined) {
      if (line.trim() === "" || indent > blockHeaderIndent) {
        lines.push(line);
        continue;
      }
      blockHeaderIndent = undefined;
    }
    const normalized = normalizeQuotedScalarsInLine(line);
    if (BLOCK_SCALAR_HEADER.test(normalized)) blockHeaderIndent = indent;
    lines.push(normalized);
  }
  return lines.join("\n");
}
