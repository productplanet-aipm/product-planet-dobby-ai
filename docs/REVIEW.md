# Security and validation review

Review date 26 November 2026. The expanded template is a distribution candidate. Fresh Codespace acceptance remains pending.

## Privacy and credential leakage

The release review covered the 12 allowlisted starter files. The release scan checked file types and paths, common credential formats and literal secret assignments, email addresses, personal paths, other project names, and outbound hosts. The allowlisted release copy passed with zero findings. The check reports only filenames and finding categories. It is heuristic and was run locally. The review used public upstream data, the starter files, and synthetic local fixtures. Setup requires each participant's own GitHub and ChatGPT accounts and leaves account sign-in, configuration and Git identity to them.

## Installation and skill risks

The 76 pinned upstream files match the exact release Git blobs and their SHA-256 values. The review covered the 25 selected skill folders, their companion files and Codex metadata, the MIT license, and the marketplace catalogue. The catalogue serves as provenance data. The installer fetches from the existing public endpoints with a sanitized environment. It stages and verifies downloads before promoting them, checks existing skill trees before reuse, and preserves conflicts. The known five-skill installation has a migration path. Installation copies the diagnostic shell template as data and never calls it. The selected metadata declares zero MCP dependencies. There are zero new runtime package downloads beyond the pinned skill files.

| Skill behavior | Programme handling |
| --- | --- |
| Discovery, research and teaching generate questions, notes or lessons and may consult public sources. Handoff writes a temporary summary. | Use synthetic project data, review outputs for sensitive information, and keep handoff notes private unless a participant explicitly approves sharing them. |
| Repository setup reads project configuration. Tracker skills can create or update issues, labels and comments. | Choose Local Markdown for exercises. Use participant-owned accounts for opted-in remote tracking, verify the target, and approve external writes separately. |
| Implementation creates commits, branches or worktrees. Whole-spec implementation can open a draft PR for a remote workflow. Review, triage, and prototype tasks can run repository code. | Review scope, commands and diffs. Use disposable local projects for onboarding. Keep Codex sandbox and approval settings in effect. |
| Debugging can collect observations and suggests redacted artifacts. Its interactive helper prints captured answers. | Keep credentials, identifiers and raw logs out of captured answers. Use synthetic or redacted artifacts and require authorization for any production instrumentation. |
| The architecture report scaffold references Tailwind and Mermaid on public CDNs. | Request self-contained reports with no remote assets. Keep development ports private. |
| Repository writing guidance can change instructions that later agent sessions read. | Review proposed guidance files before accepting changes. |

The upstream `retro` and `wizard` skills remain outside the install due to prior-session log access and secret entry handling respectively. No repository was published and no external issues, provider resources, ports, or deployment were created. The OpenAI advisory listing was checked again. Its listed path configuration advisory covers Codex CLI 0.2.0 through 0.38.0. A full vulnerability scan of the pinned image and native payload is still a release gate. [OpenAI Codex security advisories](https://github.com/openai/codex/security/advisories)

## Local validation completed

- Parsed the two JSON files, checked Bash and Node syntax, verified the 76 file pins against the release commit, and matched the documented inventory to all 25 installed names and invocation policies.
- Ran setup on Linux x64 with Node.js 24.22.2 and npm 11.19.1 in isolated temporary homes. The test transport served the actual pinned x64 Codex archive and exact upstream release files. The installer performed its normal checksums, extraction, version checks, staging and verification.
- Checked an empty home, clean setup, repeated setup, conflict and symlink rejection, checksum rejection before publishing skills or a completion marker, and successful retry. Upgraded an install created by the original five-skill revision. A conflicting skill preserved the previous marker and the participant's file, and a retry completed after the conflict was moved aside. A synthetic Codex configuration survived the migration.
- Queried the actual Codex CLI 0.171.0 app server locally without credentials. It listed all 25 installed skills once each and reported them enabled. Verified 15 explicit-only and 10 implicit-eligible upstream policies from the pinned metadata. The isolated temporary home limited Codex's helper-alias creation, so this run is evidence for discovery rather than interactive sandbox behavior.
- Matched the 12-file release allowlist and repeated the local leakage review. Distribution still requires the [fresh Codespace checklist](RELEASE.md#fresh-codespace-acceptance), including authenticated explicit and implicit skill execution, local end-to-end workflow checks, sandbox checks, and ARM64 runtime validation if claiming that architecture. The pinned container image could not be started locally because the Docker socket was inaccessible.
