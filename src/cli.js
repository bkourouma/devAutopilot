import { init } from "./init.js";
import { doctor } from "./doctor.js";

export async function main(args) {
  const command = args[0] || "help";

  if (command === "init") {
    await init(args.slice(1));
    return;
  }

  if (command === "doctor") {
    await doctor(args.slice(1));
    return;
  }

  if (command === "help" || command === "--help" || command === "-h") {
    printHelp();
    return;
  }

  throw new Error(`Unknown command: ${command}`);
}

function printHelp() {
  console.log(`devAutopilot

Usage:
  devautopilot init      Bootstrap an agentic supervisor setup
  devautopilot doctor    Validate the local setup
  devautopilot help      Show this help

Examples:
  npx devautopilot init
  npx devautopilot doctor
`);
}
