# Maintainer release and fresh Codespace validation

Distribution requires completion of the two security reviews and successful fresh Codespace validation. Repository creation, pushing and Codespace usage require the programme owner's approval. Creation starts compute and storage use. A later authenticated Codex exercise uses the tester's ChatGPT allowance.

## Approved files

Copy only the following files into a new empty directory, preserving their relative paths. This explicit list is the release allowlist.

| File | Purpose |
| --- | --- |
| `.devcontainer/devcontainer.json` | Pinned Codespaces image and one-time setup |
| `.devcontainer/setup.sh` | Setup entry point and concurrency lock |
| `.devcontainer/verify.sh` | Offline, credential-independent verification entry point |
| `.devcontainer/toolchain.mjs` | Pinned downloads, integrity checks and verification |
| `.devcontainer/toolchain.json` | Tool and upstream file pins |
| `.gitignore` | Common credential and local artefact exclusions |
| `README.md` | Starter entry point |
| `docs/ONBOARDING.md` | Automated setup and participant actions |
| `docs/SECURITY.md` | Security boundaries and lifecycle |
| `docs/TOOLS.md` | Versions, sources and licences |
| `docs/RELEASE.md` | Allowlist, GitHub template setup and validation |
| `docs/REVIEW.md` | Privacy and installation review results |

## Create the template repository after approval

1. Create an empty private GitHub repository under the approved owner. Keep source repository metadata, history, remotes, secrets, workflows, prebuilds, and account-specific configuration out of the new repository.
2. In the new empty local directory containing the allowlisted copies, run `git init -b main`. Stage the named files explicitly. Inspect staged names and contents and rerun local secret scanning with redaction. Use the publisher's approved identity for the new commit, including a no-reply address if appropriate. GitHub can expose publisher attribution to people who can access the template repository.
3. Create the initial commit. Add only the new repository's URL as the remote, then push the main branch. In GitHub repository **Settings → General**, enable **Template repository**. Keep the test template private and grant test access only if explicitly approved.
4. Confirm the repository tree matches the allowlist. Run the validation below before offering the template to participants. [Creating a template repository](https://docs.github.com/en/repositories/creating-and-managing-repositories/creating-a-template-repository)

## Fresh Codespace acceptance

Use a separate authorized tester's GitHub account and ChatGPT account. Review their own billing budget, use the smallest eligible machine, disable dotfiles and Settings Sync, and ensure zero fixture secrets are assigned. Leave prebuilds disabled. Record only generic pass or fail results and tool version numbers.

1. Generate a private test repository from the approved template. Check its tree against the allowlist, confirm independent history, and review repository access and Codespaces secret settings. Confirm the original project is absent and that setup is not offered any additional repository permissions.
2. Create a fresh Codespace from that repository. Verify successful setup, inspect the sanitized lifecycle output, and run `bash .devcontainer/verify.sh`. Check `node --version`, `npm --version`, `git --version` and `codex --version` directly. Confirm runtime versions match the manifest and the Ports view shows no public ports.
3. Before signing in, privately check `codex login status` and confirm a new `codex` session requires authentication. Use the tester's own ChatGPT device sign-in. Confirm each of the 25 skills in the [inventory](TOOLS.md#skill-inventory) appears once in the picker. Run the invocation checks below using invented data. Review sandbox and approval prompts using an innocuous workspace task. Keep default restrictions.
4. Create a small untracked scratch file in the workspace. Rerun setup and verification twice. Confirm the file and the participant's sign-in survive both reruns. Confirm each skill still appears once.
5. With synthetic data in a disposable test Codespace, introduce a conflict in a managed skill file. Confirm verification fails, setup preserves the edit and the error identifies the skill. Move the modified folder aside, retry and verify. To test a download failure, temporarily introduce a wrong expected hash in a disposable clean copy before first setup. Confirm setup rejects the download and cannot report completion. Restore the approved inputs, rerun and verify.
6. Stop and resume, then rebuild using the normal Codespaces action. Check that the scratch workspace file survives and setup completes. If container-home authentication is lost, verify that the tester can sign in again. Delete the tester's Codespace after retaining any needed results.
7. Record the tested image digest, CLI version, architecture and pass or fail for each step. Complete a current image and dependency advisory check before accepting the release. Repeat the review and fresh test when pins or lifecycle code change.

### Invocation and lifecycle acceptance

- **Explicit.** In a fresh session select `$grill-with-docs` from the picker for a fictional study-planning assistant. Confirm Codex uses both the grilling interview and domain-modelling guidance. Record the result without retaining a transcript.
- **Implicit.** In a separate fresh session ask “Stress-test my plan for a fictional study-planning assistant. Interview me one question at a time.” Avoid skill names and tokens. Confirm Codex reads the `grilling/SKILL.md` instructions. Similar response wording alone is insufficient evidence. Review observable tool activity and rerun if the first result is ambiguous.
- **Explicit-only policy.** In another fresh session, ask to break the agreed plan into draft vertical slices without naming a skill. Confirm the explicit-only `to-tickets` instructions were not automatically loaded, then select `$to-tickets` and confirm they are used. Check actual instruction loading where visible.
- **Local delivery.** Run `$setup-matt-pocock-skills` in a scratch project, choose Local Markdown, and approve the local configuration. Run `$to-spec`, `$to-tickets`, one `$implement` exercise against a toy project with a test suite, and a `$code-review` against its baseline. Confirm artifacts and Git activity stay local, review the blocker links and acceptance criteria, and record whether delegation and dependent skills worked. Review the Product Planet release checklist without starting a deployment.
- **Existing installation.** In an isolated test home, install the original five-skill revision and then upgrade. Verify 25 skills and preserved participant settings. Repeat with an edited original skill or a conflicting new skill to confirm setup leaves the folder and old completion marker intact. Move the conflicting folder outside the skill search path and confirm setup recovers.
