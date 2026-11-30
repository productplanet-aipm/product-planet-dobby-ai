# Tools and versions

| Component | Source and pin |
| --- | --- |
| Linux, Node.js, npm, Git, Bash, curl, tar and flock | Microsoft Dev Containers JavaScript/Node Debian 12 image for Node 24. The OCI index digest in the manifest fixes both Linux builds and their bundled utilities. Verification checks Node 24 and npm 11. Exact runtime versions should be recorded during clean validation. |
| Codex CLI | OpenAI stable release 0.171.0, native Linux x64 or ARM64 npm distribution. Exact archive SHA-512 for each architecture. |
| Matt Pocock skills | Public release v1.3.2 at commit `d1478fcb140db0b93c0c8df17bcfd311844749d0`. SHA-256 pins the marketplace catalog, MIT license, and individual files for all 25 skills below. The release version applies to the pack. |
| VS Code | Codespaces browser editor supplies built-in terminal, Git, JSON, Markdown and JavaScript tooling. Extension versions follow the hosted editor. No external extension is essential for the CLI workflow. The verified optional OpenAI editor extension is `OpenAI.chatgpt`, with its own release and authentication surface. |

The public marketplace catalog is copied to the managed tool directory for provenance. Codex discovers the verified folders in `$HOME/.agents/skills`. Start a fresh session after setup. Registering the upstream marketplace would install a wider inventory with startup updates. Use the template installer for this programme and upgrade through a reviewed manifest change.

Microsoft publishes the image build instructions under MIT. Node.js and image packages carry their respective licences and notices. Codex CLI is Apache-2.0 and ships additional component notices in the distribution. Skills are MIT and their upstream notice is retained in each installed skill directory. This starter contains configuration and hashes. No upstream binaries, plugin assets or skill copies are committed. Reassess licence obligations if redistributing binaries, a built image, or skill text.

- [Dev Containers image](https://github.com/devcontainers/images/tree/main/src/javascript-node)
- [Codex release](https://github.com/openai/codex/releases/tag/rust-v0.171.0) · [Codex license](https://github.com/openai/codex/blob/rust-v0.171.0/LICENSE) · [Official VS Code extension](https://marketplace.visualstudio.com/items?itemName=OpenAI.chatgpt)
- [Public skills release](https://github.com/mattpocock/skills/releases/tag/v1.3.2) · [Skills license](https://github.com/mattpocock/skills/blob/d1478fcb140db0b93c0c8df17bcfd311844749d0/LICENSE)

## Skill inventory

In a Codex session, type `$` to open the picker and select a skill. Use `$skill-name` in your prompt. Every skill below supports explicit selection. **Either** also permits implicit selection when Codex decides the prompt matches. **Explicit** requires selection. Upstream slash-style examples refer to the same skills. [Codex skill discovery and invocation](https://learn.chatgpt.com/docs/build-skills#where-codex-loads-local-skills)

| Stage | Codex invocation | Selection | Use |
| --- | --- | --- | --- |
| Orientation | `$ask-matt` | Explicit | Find a skill or workflow. Use this inventory when the upstream guide suggests a skill outside the install. |
| Project setup | `$setup-matt-pocock-skills` | Explicit | Configure the issue tracker, triage terms and domain docs for this repo. |
| Problem definition | `$grill-me` | Explicit | Interview the PM about a proposed problem, plan or design. Loads `grilling`. |
| Assumptions | `$grilling` | Either | Challenge assumptions and resolve decisions one question at a time. |
| Requirements | `$grill-with-docs` | Explicit | Combine `grilling` and `domain-modeling` to work against existing docs and record decisions. |
| Stakeholder input | `$to-questionnaire` | Explicit | Draft questions for stakeholders who hold missing information. |
| Research | `$research` | Either | Investigate a question with primary sources and write findings in Markdown. |
| Domain modelling | `$domain-modeling` | Either | Develop the glossary and architecture decision records (ADRs). |
| Prototyping | `$prototype` | Either | Build a disposable UI or functional logic demo. |
| Technical design | `$codebase-design` | Either | Explore module interfaces, test seams and architecture trade-offs. |
| Large-effort planning | `$wayfinder` | Explicit | Map open decisions and their dependencies across sessions. |
| Specification | `$to-spec` | Explicit | Turn agreed requirements into a spec with user stories, boundaries and testing decisions. |
| Ticket breakdown | `$to-tickets` | Explicit | Create vertical slices with testable acceptance criteria and blockers. |
| Implementation | `$implement` | Explicit | Build one change using TDD and review. Upstream requests a local commit. |
| Whole-spec implementation | `$implement-spec` | Explicit | Coordinate dependent tickets using subagents, an integration branch and Git worktrees. |
| Testing | `$tdd` | Either | Develop behavior in small test-first steps through public interfaces. |
| Debugging | `$diagnosing-bugs` | Either | Reproduce a bug, isolate its cause and verify a fix. |
| Quality review | `$code-review` | Either | Review against repo standards and spec from a fixed Git reference. |
| Refactoring | `$improve-codebase-architecture` | Explicit | Explore testability and module improvements, then discuss one candidate. |
| Release review | `$pr` | Either | Draft a PR body with evidence, reversibility and blast radius. |
| Maintenance | `$triage` | Explicit | Verify, classify and prepare reported issues for follow-up. |
| Handover | `$handoff` | Explicit | Write a redacted temporary brief for a fresh session. |
| Learning | `$teach` | Explicit | Build interactive lessons and a learning record in the chosen workspace. |
| Learning | `$wait-what` | Explicit | Re-explain a confusing answer. |
| Repository continuity | `$writing-for-agents` | Either | Improve repository guidance such as `AGENTS.md`. |

### Dependencies and limits

- `setup-matt-pocock-skills` records the project choices that `to-spec`, `to-tickets`, `triage` and `wayfinder` use. Local Markdown keeps issues and specs under `.scratch/`. With GitHub or GitLab tracking, use your own authorized `gh` or `glab` session and confirm the target repository and each proposed remote write. The upstream GitHub guide specifies `gh` 2.94+ for native sub-issue and blocking flags and includes fallbacks. Check the actual client and tracker capabilities before using them. [Tracker references](https://github.com/mattpocock/skills/tree/d1478fcb140db0b93c0c8df17bcfd311844749d0/skills/engineering/setup-matt-pocock-skills)
- `implement` and `implement-spec` use `tdd` and `code-review`. TDD draws on `codebase-design` for interface choices. Architecture improvement uses `codebase-design`, `grilling` and `domain-modeling`. Triage uses the last two when details are missing. Wayfinder also draws on `research` and `prototype`. If an upstream instruction calls for a Skill tool, select the named dependency using `$` or ask Codex to read its installed instructions.
- Research, two-axis code review, advanced design exploration and whole-spec implementation use subagents. Account or workspace policies can limit delegation. Use the per-ticket workflow if delegation is unavailable. Whole-spec implementation needs an initial Git commit, your Git identity, working branches and worktrees, and a clean starting point. Approve any separate remote tracker or PR action explicitly.
- Testing skills use your project's own tools. Choose a test runner and any browser dependencies for the project stack. A UI prototype may need the project's dev server and a private port. For architecture reviews, request self-contained HTML without remote assets and open it locally yourself if the Codespace cannot open a browser.
- Handoffs are temporary and may disappear after a rebuild. Review and redact them before copying or sharing. Use a separate practice directory for `teach` if its lesson files would clutter your project. Ask for a current-session retrospective when you want to review how the work went.
- The install includes no MCP integrations. The upstream `retro` skill can inspect prior session logs, and the `wizard` template handles secret entry and `.env` writes. The starter uses a current-session retrospective and the deployment checklist below for those needs.

## Recommended product workflow

1. **Discover.** Define the target user, problem, alternatives, assumptions and success measure. Research primary sources, challenge assumptions, and draft a stakeholder questionnaire if you need evidence from other people.
2. **Decide.** Use `$grill-with-docs` to capture requirements and update the glossary or ADRs. Prototype the highest-risk UI or logic question. Record what users or test scenarios taught you before drafting the spec.
3. **Plan.** Use `$to-spec` for the agreed spec, then `$to-tickets` for small demoable slices. Check the acceptance criteria and blocker order before writing tickets. Use `$wayfinder` when resolving the decisions itself takes several sessions.
4. **Build and verify.** Start with one ticket, use `$implement` and `$tdd`, and run the project's tests. Use `$diagnosing-bugs` for failures and `$code-review` against the spec before accepting the change. Use `$pr` to summarize the evidence for a reviewer.
5. **Release and learn.** Use the programme workflows below for launch. Log feedback as local issues, use `$triage` to decide what to address next, and use `$handoff` when shifting sessions.

## Product Planet workflows

These programme workflows complement the upstream skills.

| Workflow | Evidence to produce |
| --- | --- |
| Discovery and PRD | A problem statement, target user, evidence, alternatives, measurable outcome, agreed scope and an explicit discovery decision. Attach or reference this evidence in the spec. |
| Unit, integration and end-to-end testing | Unit tests for critical logic, integration tests at public interfaces, and end-to-end checks for critical user journeys. Use synthetic fixtures and record commands and results. |
| AI evaluation and responsible AI | A versioned dataset and rubric for quality, privacy, bias, unsafe output, resistance to untrusted instructions, and graceful fallback. Include expected results, thresholds, and a human review sample. Run local fixtures first. Get approval before sending data or incurring paid model usage. |
| Release readiness and deployment | A named owner, approved provider, target and budget, scoped participant-owned secrets, passing tests and evals, a staging smoke test, rollback steps and a go/no-go record. Get separate approval before creating resources, deploying or promoting to production. |
| Observability and post-launch response | Redacted logs, quality and reliability measures, alert thresholds, incident owner, rollback trigger and a way to turn findings into triage tickets. Approve any telemetry destination or service before sending data. |
