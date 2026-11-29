import { spawnSync } from "node:child_process";
import { createRequire } from "node:module";
import { dirname, resolve } from "node:path";

const require = createRequire(import.meta.url);
const args = process.argv.slice(2);

for (const name of ["eslint", "oxlint"]) {
  const manifest = require.resolve(`${name}/package.json`);
  const bin = resolve(dirname(manifest), require(manifest).bin[name]);
  const result = spawnSync(process.execPath, [bin, ...args], { stdio: "inherit" });

  if (result.error) throw result.error;
  if (result.status !== 0) process.exitCode ||= result.status ?? 1;
}
