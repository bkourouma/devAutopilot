import fs from "node:fs";
import path from "node:path";

export function detectProject(rootDir = process.cwd()) {
  const packageJsonPath = path.join(rootDir, "package.json");
  const packageJson = readJsonIfExists(packageJsonPath);

  const scripts = packageJson?.scripts || {};
  const dependencies = {
    ...packageJson?.dependencies,
    ...packageJson?.devDependencies
  };

  return {
    rootDir,
    hasPackageJson: Boolean(packageJson),
    hasDocs: fs.existsSync(path.join(rootDir, "docs")),
    hasSpecs: fs.existsSync(path.join(rootDir, "specs")),
    hasSpeckit: fs.existsSync(path.join(rootDir, ".specify")),
    hasAgentsMd: fs.existsSync(path.join(rootDir, "AGENTS.md")),
    hasCodex: fs.existsSync(path.join(rootDir, ".codex")),
    hasPrisma: fs.existsSync(path.join(rootDir, "prisma")) || fs.existsSync(path.join(rootDir, "backend", "prisma")),
    hasPlaywright: fs.existsSync(path.join(rootDir, "playwright.config.ts")) || fs.existsSync(path.join(rootDir, "playwright.config.js")) || Boolean(dependencies["@playwright/test"]),
    hasNext: Boolean(dependencies.next),
    hasNest: Boolean(dependencies["@nestjs/core"]),
    scripts,
    validationCommands: inferValidationCommands(scripts)
  };
}

function readJsonIfExists(filePath) {
  if (!fs.existsSync(filePath)) return null;
  return JSON.parse(fs.readFileSync(filePath, "utf8"));
}

function inferValidationCommands(scripts) {
  const commands = {};
  if (scripts.typecheck) commands.typecheck = "npm run typecheck";
  if (scripts.lint) commands.lint = "npm run lint";
  if (scripts.test) commands.test = "npm test";
  if (scripts["test:web"]) commands.e2e = "npm run test:web";
  if (scripts["local:health"]) commands.localHealth = "npm run local:health";
  if (scripts["test:web:local"]) commands.localE2E = "npm run test:web:local";
  return commands;
}
