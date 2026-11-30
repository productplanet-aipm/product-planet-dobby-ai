# Participant onboarding

## Create your workspace

1. Sign in to your own GitHub account or register one. Check your [Codespaces usage and billing](https://github.com/settings/billing). Use a personal account and review any dotfiles, Settings Sync, or Codespaces secrets your account might apply.
2. Open the approved template link provided for the programme. Choose **Use this template → Create a new repository**. Select your own account as owner and **Private** as visibility. If the template is private, its owner must make the template available to you before this action appears.
3. Open **Code → Codespaces → Create codespace on main** in your new repository. Pick the smallest offered machine, typically 2 cores. The browser editor provides a terminal and built-in Markdown, JavaScript, JSON and Git features.
4. Wait for setup to finish. GitHub starts the pinned Linux container with Node.js, npm and Git. Setup installs Codex and 25 reviewed programme skills and their support files in your container home. It also stages a pinned copy of the public skills marketplace catalog.
5. Open **Terminal → New Terminal** and run `bash .devcontainer/verify.sh`. Check for OK results. The participant-action message appears even after you sign in because the verifier checks installation only.

## Sign in and start a session

6. Run `codex login --device-auth`. Follow the official URL shown in the terminal and sign in with your own ChatGPT account. Enable device-code authentication in your ChatGPT security settings if prompted and allowed. If a managed account blocks device login, ask your account administrator about approved options. Keep device codes, passwords, tokens and API keys private, including in screenshots and chat.
7. Run `codex login status` in your private terminal, then run `codex`. Use the skill picker by typing `$` and check the [skill inventory](TOOLS.md#skill-inventory), starting with `grilling`, `grill-with-docs`, and `setup-matt-pocock-skills`. If a session was open during setup, start a fresh one.
8. Try `$grill-me Help me assess a fictional study-planning assistant. Ask one question at a time and keep this exercise in chat.` Review approval prompts. Review generated files before copying, committing or sharing them.
9. Before committing, configure your own Git identity for this repository. Substitute your name and your GitHub-provided no-reply address or another address you intend to use for commits:

   ```bash
   git config --local user.name "Your Name"
   git config --local user.email "YOUR_GITHUB_NOREPLY_ADDRESS"
   ```

## Recover setup or manage the Codespace

- **Setup failed**. Run `bash .devcontainer/setup.sh` and then `bash .devcontainer/verify.sh`. Retry after a connectivity incident. For a checksum mismatch, keep the failure in place and report it using only the generic error message. For an existing skill conflict, review and back up the named folder. Move it outside all Codex skill search paths before retrying. Setup can upgrade the original five-skill installation in place when the installed files match.
- **Codex command missing after successful setup**. Open a new terminal in the Codespace. The binary is also available at `$HOME/.local/share/product-planet/current/bin/codex`.
- **Sign-in failed**. Check plan access, device-auth permissions and whether the code expired. Start a fresh login if needed. Use the official account page and keep the code private.
- **Stop and resume**. Visit [Your Codespaces](https://github.com/codespaces), use the Codespace's menu to stop it, and reopen it from the same page later. Stopping ends active compute usage. Stored data continues to count while the Codespace exists.
- **Rebuild**. Commit or otherwise save your work first. In the command palette, choose **Codespaces: Rebuild Container**. The repository workspace persists. Container-home files, Git settings outside the repo and Codex login can be lost. If needed, repeat device sign-in. Keep credentials out of the repository and workspace.
- **Delete**. Save any work you want to retain and confirm it exists independently of the Codespace. From [Your Codespaces](https://github.com/codespaces), select **Delete** for that Codespace. This removes its local files and ends its ongoing storage usage. Previously accrued usage remains billed or counted.
- **Usage**. As of the review date, personal GitHub Free includes 120 core-hours and 15 GB-month per month. A 2-core Codespace consumes two core-hours in one active hour. Review your account budget before starting. Codex usage is subject to the limits of your own ChatGPT plan and account or workspace policy. Check **Settings → Usage**. Future API projects can incur separate fees. [GitHub Codespaces billing](https://docs.github.com/en/billing/concepts/product-billing/github-codespaces) · [Codex plan usage](https://help.openai.com/en/articles/11369540-using-codex-with-your-chatgpt-plan)

## Start your first product exercise

1. In Codex, select `$setup-matt-pocock-skills` and choose **Local Markdown** even if the project has a GitHub remote. Keep the default triage vocabulary and a single glossary for a first project. If asked which instruction file to create, choose `AGENTS.md` for Codex. Review the proposed files before accepting.
2. Use a fictional product idea to try `$grill-with-docs`. Review any proposed glossary or decision records. Write a local spec with `$to-spec`, then review the breakdown from `$to-tickets`. Find the artifacts under `.scratch/`.
3. Set your repository Git identity and make an initial commit of reviewed files before using the advanced implementation workflow. Review any proposed remote action and confirm the exact destination. Use the [product workflow and deployment checklist](TOOLS.md#recommended-product-workflow) before you consider launching.
