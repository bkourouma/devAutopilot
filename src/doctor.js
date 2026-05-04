import fs from "node:fs";
import path from "node:path";
import { detectProject } from "./detectProject.js";

export async function doctor() {
  const rootDir = process.cwd();
  const detected = detectProject(rootDir);

  console.log("devAutopilot doctor");
  console.log(`Project: ${rootDir}`);
  console.log("");

  printCheck("package.json", detected.hasPackageJson);
  printCheck("docs/", detected.hasDocs);
  printCheck("specs/", detected.hasSpecs);
  printCheck("Speckit .specify/", detected.hasSpeckit);
  printCheck("AGENTS.md", detected.hasAgentsMd);
  printCheck(".codex/", detected.hasCodex);
  printCheck("Prisma", detected.hasPrisma);
  printCheck("Playwright", detected.hasPlaywright);
  printCheck("Next.js", detected.hasNext);
  printCheck("NestJS", detected.hasNest);

  console.log("");
  console.log("Validation commands detected:");
  const entries = Object.entries(detected.validationCommands);
  if (entries.length === 0) {
    console.log("  none detected");
  } else {
    for (const [name, command] of entries) {
      console.log(`  ${name}: ${command}`);
    }
  }

  console.log("");
  console.log("Recommended next step:");
  if (!detected.hasAgentsMd || !detected.hasCodex) {
    console.log("  Run: devautopilot init");
  } else {
    console.log("  Open Codex and run the generated .agentic/prompts/autopilot.prompt.md prompt.");
  }
}

function printCheck(label, value) {
  console.log(`${value ? "OK" : "--"} ${label}`);
}
