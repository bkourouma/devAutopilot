import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { execFileSync } from "node:child_process";

test("init bootstraps devAutopilot files into a project", () => {
  const tempDir = fs.mkdtempSync(path.join(os.tmpdir(), "devautopilot-test-"));

  try {
    fs.writeFileSync(
      path.join(tempDir, "package.json"),
      JSON.stringify({ name: "sample-project", version: "1.0.0", scripts: { test: "node --test" } }, null, 2)
    );

    fs.mkdirSync(path.join(tempDir, "docs"), { recursive: true });
    fs.writeFileSync(path.join(tempDir, "docs", "prd.md"), "Sample PRD\n");

    execFileSync("node", [path.resolve("bin/devautopilot.js"), "init"], {
      cwd: tempDir,
      stdio: "pipe"
    });

    assert.equal(fs.existsSync(path.join(tempDir, "AGENTS.md")), true);
    assert.equal(fs.existsSync(path.join(tempDir, "agentic.config.json")), true);
    assert.equal(fs.existsSync(path.join(tempDir, ".codex", "config.toml")), true);
    assert.equal(fs.existsSync(path.join(tempDir, ".agentic", "prompts", "autopilot.prompt.md")), true);

    const agentFiles = fs.readdirSync(path.join(tempDir, ".codex", "agents")).filter((file) => file.endsWith(".toml"));
    const promptFiles = fs.readdirSync(path.join(tempDir, ".agentic", "prompts")).filter((file) => file.endsWith(".md"));

    assert.equal(agentFiles.length, 9);
    assert.equal(promptFiles.length, 4);
    assert.equal(agentFiles.includes("prd-compliance.toml"), true);
  } finally {
    fs.rmSync(tempDir, { recursive: true, force: true });
  }
});
