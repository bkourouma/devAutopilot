import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { detectProject } from "./detectProject.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const TEMPLATE_ROOT = path.resolve(__dirname, "..", "templates");

export async function init(args = []) {
  const rootDir = process.cwd();
  const detected = detectProject(rootDir);
  const force = args.includes("--force");

  console.log("devAutopilot init");
  console.log(`Project: ${rootDir}`);
  console.log("");

  ensureDir(path.join(rootDir, ".codex", "agents"));
  ensureDir(path.join(rootDir, ".agentic", "prompts"));

  mergeAgentsMd(rootDir);
  copyTemplate("agentic.config.json", path.join(rootDir, "agentic.config.json"), { force });
  copyTemplate(path.join("codex", "config.toml"), path.join(rootDir, ".codex", "config.toml"), { force });

  copyDirectory(path.join(TEMPLATE_ROOT, "codex", "agents"), path.join(rootDir, ".codex", "agents"), { force });
  copyDirectory(path.join(TEMPLATE_ROOT, "prompts"), path.join(rootDir, ".agentic", "prompts"), { force });

  console.log("");
  console.log("Detected project:");
  console.log(`  docs/: ${detected.hasDocs ? "yes" : "no"}`);
  console.log(`  specs/: ${detected.hasSpecs ? "yes" : "no"}`);
  console.log(`  Speckit: ${detected.hasSpeckit ? "yes" : "no"}`);
  console.log(`  Playwright: ${detected.hasPlaywright ? "yes" : "no"}`);
  console.log(`  Prisma: ${detected.hasPrisma ? "yes" : "no"}`);
  console.log("");
  console.log("Next step:");
  console.log("  Open Codex in this project and paste .agentic/prompts/autopilot.prompt.md");
}

function mergeAgentsMd(rootDir) {
  const targetPath = path.join(rootDir, "AGENTS.md");
  const appendPath = path.join(TEMPLATE_ROOT, "AGENTS.append.md");
  const appendContent = fs.readFileSync(appendPath, "utf8");

  if (!fs.existsSync(targetPath)) {
    fs.writeFileSync(targetPath, appendContent.trimEnd() + "\n", "utf8");
    console.log("created AGENTS.md");
    return;
  }

  const current = fs.readFileSync(targetPath, "utf8");
  if (current.includes("<!-- DEVAUTOPILOT START -->")) {
    console.log("kept AGENTS.md (devAutopilot block already present)");
    return;
  }

  fs.writeFileSync(targetPath, current.trimEnd() + "\n\n" + appendContent.trimEnd() + "\n", "utf8");
  console.log("updated AGENTS.md");
}

function copyTemplate(relativeSource, targetPath, options) {
  const sourcePath = path.join(TEMPLATE_ROOT, relativeSource);
  ensureDir(path.dirname(targetPath));

  if (fs.existsSync(targetPath) && !options.force) {
    console.log(`kept ${path.relative(process.cwd(), targetPath)} (already exists)`);
    return;
  }

  fs.copyFileSync(sourcePath, targetPath);
  console.log(`wrote ${path.relative(process.cwd(), targetPath)}`);
}

function copyDirectory(sourceDir, targetDir, options) {
  ensureDir(targetDir);

  for (const entry of fs.readdirSync(sourceDir, { withFileTypes: true })) {
    const sourcePath = path.join(sourceDir, entry.name);
    const targetPath = path.join(targetDir, entry.name);

    if (entry.isDirectory()) {
      copyDirectory(sourcePath, targetPath, options);
      continue;
    }

    copyTemplate(path.relative(TEMPLATE_ROOT, sourcePath), targetPath, options);
  }
}

function ensureDir(dirPath) {
  fs.mkdirSync(dirPath, { recursive: true });
}
