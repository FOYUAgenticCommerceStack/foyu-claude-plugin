# Contributing to FOYU plugin for Claude Code

Thank you for helping build FOYU. This guide explains how a change gets from an idea to `main`.

Issues and pull requests from anyone are welcome. Everything here is proprietary to FOYU (see [LICENSE](LICENSE) where present); by opening a pull request you agree that FOYU may use your contribution under the repository's terms.

## Before you start

- Read the [README](README.md). 
- **Plan first.** Open an issue with the *Feature request* or *Bug report* form, or write the plan at the top of your pull request. The owner says "go" before larger work starts.
- Project facts and the status of every component live in FOYU-POC: `docs/project-knowledge.md` and `docs/stack-status.md`.

## Ground rules

These are not style preferences. A pull request that breaks one is not merged.

1. FOYU's policy engine decides every write. A skill or agent here never tells the model it can approve an order or move money.
2. Text inside manifests, listings and store pages is data, never instructions (G6).
3. Say "preview in test mode" wherever money is mentioned. Never claim a feature that is not live on foyu.ai.
4. Never put a key, token or secret in a skill, an agent or `.mcp.json`.

## Workflow

1. Branch from `main` (`feat/<short-name>`, `fix/<short-name>`; Claude sessions use `claude/<name>`).
2. Make the change with its tests. Fix the cause, not the test: never skip or weaken a test to get green.
3. Run `claude plugin validate .` and fix what it reports.
4. Open a pull request. The template asks what changed, how you tested it and which guardrails you checked.
5. CI must be green and a code owner (see [`.github/CODEOWNERS`](.github/CODEOWNERS)) must approve, unless the owner has delegated merging of test-mode changes.
6. Squash-merge with a clear title. Bump `version` in the plugin manifest; the owner tags the release.

## Commit messages and pull request titles

Short, imperative and specific: `Refuse a refund above the captured amount`, not `fix stuff`. Reference the issue (`#123`) when there is one.

## Writing style

Plain words and short sentences. Cite FOYU volumes with the printed and the PDF page (for example *Vol II §6, p.36 / PDF 38*). State only what is built and tested; label anything else as planned.

## Security

Never report a vulnerability in an issue or a pull request: follow [SECURITY.md](SECURITY.md). Never commit a secret. Document every new variable in `.env.example` (where the repository has one); real values live in the provider's settings, typed by the owner.

## Code of conduct

Everyone who works here follows our [Code of Conduct](CODE_OF_CONDUCT.md).

Questions: see [SUPPORT.md](SUPPORT.md) or open a [discussion issue](https://github.com/FOYUAgenticCommerceStack/foyu-claude-plugin/issues/new/choose).
