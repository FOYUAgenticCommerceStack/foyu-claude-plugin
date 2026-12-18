# TESTING.md: FOYU for Claude Code

How to run every check in this repository, what CI runs, and how to add a test.

## Before you start

Node 22 for the checks; Claude Code to try the plugin.

## Suites

| Suite | Where | How to run |
|---|---|---|
| Manifests, skills and links | `scripts/check-plugin.mjs` | `node scripts/check-plugin.mjs` |
| Plugin validation | Claude Code | `npx @anthropic-ai/claude-code plugin validate .` |

## What CI runs

`ci.yml` checks the plugin manifests, skills and links, runs `claude plugin validate`, and scans for secrets with gitleaks.

Every pull request must pass the required checks before it merges. `scorecard.yml` scores the repository's supply-chain practices weekly (OpenSSF Scorecard).

## Coverage

This repository has no unit-test runner; the checks above are its gate.

## Adding a test

- Put it next to the suite it belongs to and name it for the behaviour, not the ticket.
- A bug fix starts with a test that fails without the fix.
- A safety rule (mandates only narrow, a model never sets `allow`, one decision funds one instruction, exactly once) gets a test that tries to break it.
- Tests never call live services or use live keys. Fixtures and simulators stand in.
