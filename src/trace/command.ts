import { type Command } from "commander";
import { DEFAULT_SPEC_FAIL_ON, SPEC_FINDING_KINDS, generateSpecTrace } from "./specs-generate.js";
import type { SpecFindingKind } from "./specs-types.js";

function parseFailOn(value: string): SpecFindingKind[] {
  if (value.trim() === "none") return [];
  const kinds = value
    .split(",")
    .map((kind) => kind.trim())
    .filter((kind) => kind.length > 0);
  for (const kind of kinds) {
    if (!(SPEC_FINDING_KINDS as readonly string[]).includes(kind)) {
      throw new Error(
        `--fail-on: unknown kind ${kind} (use ${SPEC_FINDING_KINDS.join(", ")} or none)`,
      );
    }
  }
  return kinds as SpecFindingKind[];
}

export function registerTraceCommands(program: Command): void {
  const group = program
    .command("trace")
    .description("Generate traceability views from typed relations in deliverables");

  group
    .command("specs")
    .description(
      "Generate the requirements-to-specs trace from relations.satisfies and @req item references in spec documents",
    )
    .requiredOption("--config <path>", "Generator config (YAML), relative to the current directory")
    .option("--check", "Do not write; exit 1 when the generated document is out of date", false)
    .option(
      "--fail-on <kinds>",
      `Comma-separated finding kinds that exit 1 (${SPEC_FINDING_KINDS.join(", ")}, or none)`,
      DEFAULT_SPEC_FAIL_ON.join(","),
    )
    .action(async (opts: { config: string; check: boolean; failOn: string }) => {
      try {
        const outcome = await generateSpecTrace({
          root: process.cwd(),
          configPath: opts.config,
          check: opts.check,
          failOn: parseFailOn(opts.failOn),
        });
        const status = !outcome.changed ? "unchanged" : opts.check ? "outdated" : "wrote";
        process.stdout.write(`${status}: ${outcome.path}\n`);
        for (const finding of outcome.view.findings) {
          const marker = outcome.failing.includes(finding) ? "error" : "warning";
          process.stdout.write(
            `${marker} [${finding.kind}] ${finding.message} (${finding.location})\n`,
          );
        }
        if (outcome.failing.length > 0 || (opts.check && outcome.changed)) process.exitCode = 1;
      } catch (error) {
        const message = error instanceof Error ? error.message : String(error);
        process.stderr.write(`trace specs: ${message}\n`);
        process.exitCode = 1;
      }
    });
}
