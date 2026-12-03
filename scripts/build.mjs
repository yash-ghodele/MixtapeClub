import { execSync } from "node:child_process";

const invokedByOpenNext =
  process.env.OPEN_NEXT_RUNNING === "1" ||
  process.env.NEXT_PRIVATE_STANDALONE === "true";

execSync("npx next build", { stdio: "inherit" });

// Cloudflare Workers Builds defaults the build command to `npm run build`.
// On Linux CI, also generate the `.open-next` worker bundle (unless OpenNext
// itself already invoked this script) so `npx wrangler deploy` succeeds
// without requiring a custom build command override in the dashboard.
if (
  !invokedByOpenNext &&
  process.platform === "linux" &&
  Boolean(process.env.CI || process.env.WORKERS_CI || process.env.CF_PAGES)
) {
  execSync("npx opennextjs-cloudflare build --skipNextBuild", {
    stdio: "inherit",
    env: { ...process.env, OPEN_NEXT_RUNNING: "1" },
  });
}
