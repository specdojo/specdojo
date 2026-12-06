#!/usr/bin/env node
import { fileURLToPath } from "node:url";
import { Command } from "commander";
import { evaluateDistFreshness, inspectDistEntryFreshness } from "./shared/dist-freshness.js";
import { specdojoPackageVersion } from "./shared/package-paths.js";
import { registerConfigCommands, registerProjectCommands } from "./shared/specdojo-config.js";
import { registerExecCommands } from "./exec/exec.js";
import { registerCatalogCommands } from "./catalog/catalog.js";
import { registerDeliverableCommands } from "./deliverable/deliverable.js";
import { registerScheduleCommands } from "./schedule/schedule.js";
import { registerIndexCommands } from "./docs/index-command.js";
import { registerRegisterCommands } from "./register/register.js";
import { registerRoutineCommands } from "./routine/routine.js";
import { registerJobCommands } from "./job/job.js";
import { registerWatchCommand } from "./commands/watch.js";
import { registerBuildCommand } from "./commands/build.js";
import { registerPlaybookCommands } from "./project/playbook.js";
import { registerWhereCommand } from "./commands/where.js";
import { registerDoctorCommand } from "./commands/doctor.js";
import { registerYamlPagesCommands } from "./docs/yaml-pages-command.js";
import { registerDashboardCommands } from "./dashboard/dashboard.js";
import { registerGradeCommand } from "./grade/grade.js";
import { registerAgentCommands } from "./commands/agent.js";
import { resolveGradingPlanActor, runAgentPlan } from "./exec/agent-plan.js";
import { createGradeWorktreeRuntime, resolveGradeExecutionSetting } from "./exec/grade-worktree.js";
import { watchGradeStop } from "./exec/grade-stop.js";
import { registerKataCommands } from "./kata/command.js";
import { registerDevcontainerCommands } from "./devcontainer/command.js";
import { registerInitCommand } from "./commands/init.js";
import { registerOrchestratorCommands } from "./commands/orchestrator.js";
import { registerGitCommand } from "./commands/git.js";
import { registerGuardedPushCommand } from "./commands/guarded-push.js";
import { registerUpdateCommand } from "./commands/update.js";
import { registerNoticeCommands } from "./notice/command.js";
import { registerProjectMoveCommand } from "./project/command.js";
import { registerTestDocsCommands } from "./test-docs/command.js";
import { registerTraceCommands } from "./trace/command.js";

/**
 * bin は dist/specdojo.js を指すため、開発チェックアウトで `npm run build` を忘れると
 * 古い挙動のまま実行される。src が dist より新しい場合は警告し、exec 系は中断する。
 * 配布パッケージには src が無いため、この検査は no-op になる。
 */
function guardDistFreshness(): boolean {
  const decision = evaluateDistFreshness(
    inspectDistEntryFreshness(fileURLToPath(import.meta.url)),
    process.argv,
    process.env,
  );
  if (decision.action === "none") return true;
  process.stderr.write(`${decision.message}\n`);
  return decision.action !== "block";
}

async function main(): Promise<void> {
  if (!guardDistFreshness()) {
    process.exitCode = 1;
    return;
  }

  const program = new Command();

  program.name("specdojo").description("SpecDojo helper CLI").version(specdojoPackageVersion());

  registerInitCommand(program);
  registerConfigCommands(program);
  registerProjectMoveCommand(registerProjectCommands(program));
  registerExecCommands(program);
  registerCatalogCommands(program);
  registerDeliverableCommands(program);
  registerScheduleCommands(program);
  registerIndexCommands(program);
  registerTestDocsCommands(program);
  registerTraceCommands(program);
  registerRegisterCommands(program);
  registerRoutineCommands(program);
  registerJobCommands(program);
  registerWatchCommand(program);
  registerBuildCommand(program);
  registerWhereCommand(program);
  registerDoctorCommand(program);
  registerPlaybookCommands(program);
  registerYamlPagesCommands(program);
  registerDashboardCommands(program);
  registerGradeCommand(program, {
    resolveActor: resolveGradingPlanActor,
    executePlan: runAgentPlan,
    resolveExecution: resolveGradeExecutionSetting,
    worktree: createGradeWorktreeRuntime(),
    watchStop: watchGradeStop,
  });
  registerAgentCommands(program);
  registerKataCommands(program);
  registerDevcontainerCommands(program);
  registerOrchestratorCommands(program);
  registerGitCommand(program);
  registerGuardedPushCommand(program);
  registerUpdateCommand(program);
  registerNoticeCommands(program);

  await program.parseAsync(process.argv);
}

void main();
