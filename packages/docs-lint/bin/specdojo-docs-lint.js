#!/usr/bin/env node

import { spawnSync } from "node:child_process";
import { existsSync, readFileSync } from "node:fs";
import { createRequire } from "node:module";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const require = createRequire(import.meta.url);
const packageRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const commands = new Map([
  ["yaml-schema", "validate-yaml-schema.ts"],
  ["rulebook-schema-enums", "validate-rulebook-schema-enums.ts"],
  ["history-links", "validate-history-links.ts"],
  ["md-content", "validate-md-content.ts"],
  ["glossary-references", "validate-glossary-references.ts"],
]);

function usage() {
  console.log(`Usage: specdojo-docs-lint <command> [options]

Commands:
  yaml-schema             Validate YAML or JSON files against SpecDojo schemas
  rulebook-schema-enums   Check ready rulebooks for schema enum coverage
  history-links           Reject rename-fragile Markdown links in history files
  md-content              Validate Markdown content against a content schema
  glossary-references     Validate term ID references and uniqueness in glossary files
  markdownlint            Run markdownlint-cli from this package
  remark                  Run remark-cli from this package`);
}

function run(executable, args, env = process.env) {
  const result = spawnSync(executable, args, {
    cwd: process.cwd(),
    env,
    stdio: "inherit",
  });
  if (result.error) {
    console.error(`specdojo-docs-lint: ${result.error.message}`);
    return 1;
  }
  if (result.signal) {
    console.error(`specdojo-docs-lint: child process terminated by ${result.signal}`);
    return 1;
  }
  return result.status ?? 1;
}

// Run a dependency's CLI with this Node instead of through node_modules/.bin, whose Windows
// shims (.cmd) cannot be spawned without a shell.
function packageBin(packageName, binName) {
  for (let directory = packageRoot; ; directory = path.dirname(directory)) {
    const manifestPath = path.join(directory, "node_modules", packageName, "package.json");
    if (existsSync(manifestPath)) {
      const { bin } = JSON.parse(readFileSync(manifestPath, "utf8"));
      const relativeBin = typeof bin === "string" ? bin : bin?.[binName];
      if (!relativeBin) throw new Error(`${packageName} does not declare the ${binName} command`);
      return path.join(path.dirname(manifestPath), relativeBin);
    }
    if (path.dirname(directory) === directory) {
      throw new Error(`${packageName} is not installed (needed for ${binName})`);
    }
  }
}

const [command, ...args] = process.argv.slice(2);
if (command === "--help" || command === "-h") {
  usage();
} else if (commands.has(command)) {
  process.exitCode = run(process.execPath, [
    "--import",
    // --import takes a URL; a Windows absolute path would be read as the scheme "c:".
    pathToFileURL(require.resolve("tsx")).href,
    path.join(packageRoot, "src", commands.get(command)),
    ...args,
  ]);
} else if (command === "markdownlint" || command === "remark") {
  const executableDirectory = path.join(packageRoot, "node_modules", ".bin");
  const env = {
    ...process.env,
    PATH: [executableDirectory, process.env.PATH].filter(Boolean).join(path.delimiter),
  };
  if (command === "markdownlint") {
    args.unshift(
      "-r",
      path.join(packageRoot, "src", "markdownlint-rule-no-chinese-glyphs.cjs"),
      "-r",
      path.join(packageRoot, "src", "markdownlint-rule-no-trailing-attribute-braces.cjs"),
    );
  } else if (command === "remark") {
    if (!args.includes("--silently-ignore")) {
      args.unshift("--silently-ignore");
    }
  }
  const packageName = command === "markdownlint" ? "markdownlint-cli" : "remark-cli";
  process.exitCode = run(process.execPath, [packageBin(packageName, command), ...args], env);
} else {
  usage();
  process.exitCode = 1;
}
