# devAutopilot

Bootstrap an agentic software delivery setup for Codex-based projects.

devAutopilot creates:

- AGENTS.md supervisor operating model
- .codex/config.toml
- .codex/agents/*.toml specialized Codex subagents
- agentic.config.json
- .agentic/prompts/*.md reusable supervisor and autopilot prompts

The core idea is PRD-first autonomous development:

1. read the PRD under docs/
2. compare PRD, specs, and code
3. create a PRD coverage matrix
4. implement missing slices with specialized agents
5. run tests and validation
6. run prd_compliance as a mandatory final gate
7. commit validated slices when allowed

## Usage

From a project repository:

    npx devautopilot init

Then open Codex in that project and run the generated prompt:

    .agentic/prompts/autopilot.prompt.md

## Commands

    devautopilot init
    devautopilot doctor
    devautopilot help

## Generated agents

- prd_compliance
- spec_auditor
- security_reviewer
- qa_validator
- frontend_engineer
- backend_engineer
- database_engineer
- devops_runtime
- docs_writer

## Speckit support

If .specify/ and specs/ exist, devAutopilot instructs the supervisor to compare PRD, Speckit specs, constitution, tasks, and implementation state.

## Safety defaults

- Deployment is disabled by default.
- prd_compliance is required before final reports and commits.
- Destructive database migrations require explicit approval.
- Remote/server modification requires explicit approval.

## Install from GitHub

Until the package is published to npm, users can run it directly from GitHub:

    npx github:bkourouma/devAutopilot init

Or install it as a dev dependency:

    npm install -D github:bkourouma/devAutopilot
    npx devautopilot init
