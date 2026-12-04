import { resolve } from "node:path";

/**
 * The absolute path a POSIX-style fixture path resolves to, with `/` separators.
 * On POSIX it returns the path unchanged; on Windows `/work/app` becomes `D:/work/app`
 * (the drive of the current directory), as the product resolves it.
 */
export function resolvedSlashPath(path: string): string {
  return resolve(path).replaceAll("\\", "/");
}
