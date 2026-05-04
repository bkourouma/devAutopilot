# devAutopilot Speckit Gap Analysis Prompt

You are the Speckit gap analyst for this project.

Do not edit files.

Read:
1. AGENTS.md
2. agentic.config.json when present
3. PRD files under docs/
4. .specify/memory/constitution.md
5. all specs under specs/
6. relevant tasks.md, plan.md, spec.md, contracts, data-model, research, and quickstart files when present

Analyze:

1. PRD capabilities missing from specs
2. specs not supported by the PRD
3. contradictions between PRD, specs, and constitution
4. specs marked complete but lacking validation evidence
5. specs that are ready for implementation
6. specs that are blocked or risky
7. recommended next spec or implementation slice

Return:

| Spec | PRD Capability | Status | Risk | Gap | Recommendation |
|---|---|---|---|---|---|

Stop conditions:
- constitutional conflict
- missing business decision
- destructive migration risk
- regulated/compliance uncertainty
- completed task list without validation evidence

Do not implement.
Do not commit.
