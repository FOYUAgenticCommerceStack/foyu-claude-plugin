<p align="center">
  <img src="docs/assets/brand/banner.png" alt="FOYU for Claude Code" width="100%">
</p>

<p align="center">
  <img src="https://img.shields.io/badge/status-private%20preview%20%C2%B7%20test%20mode-004466" alt="Status: private preview, test mode">
  <img src="https://img.shields.io/badge/version-0.1.0-5A358C" alt="Version 0.1.0">
  <img src="https://img.shields.io/badge/Claude%20Code-plugin-8A67C2" alt="Claude Code plugin">
  <img src="https://img.shields.io/badge/MCP-foyu.ai%2Fdevelopers%2Fmcp-8A67C2" alt="MCP server foyu.ai/developers/mcp">
</p>

<p align="center">
  <a href="https://foyu.ai/docs"><b>Docs</b></a> ·
  <a href="https://foyu.ai/docs/mcp"><b>MCP setup</b></a> ·
  <a href="https://foyu.ai/docs/api"><b>API</b></a> ·
  <a href="SECURITY.md"><b>Security</b></a> ·
  <a href="CONTRIBUTING.md"><b>Contributing</b></a>
</p>

# FOYU for Claude Code

**One plugin for people building agents on FOYU: the FOYU developers MCP server, an agent that picks the right skill, and four skills that teach FOYU's rules.**

FOYU is an agentic commerce stack in which deterministic code, not a model, decides every order. This plugin brings FOYU's developer tools into Claude Code so you can search the docs, try the sandbox, use Commerce Tools, list an agent in the Agent Store and build a store agent, all without breaking those rules.

## What you get

| Part | Name | What it does |
|---|---|---|
| MCP server | `foyu-developers` → `https://foyu.ai/developers/mcp` | Docs, sandbox, Commerce Tools, the Agent Store and the DP-17 safety check |
| Agent | `foyu-builder` | Routes any FOYU build task to the right skill and MCP tool |
| Skill | `foyu-mandates-and-policy` | FOYU's rules for anything that spends, limits or needs a yes |
| Skill | `foyu-commerce-tools` | Read and write store, payments, carrier and accounting tools through FOYU's policy engine, with idempotency keys |
| Skill | `foyu-agent-store-listing` | From idea to an Agent Store listing: manifest, FOYU Trust preview, DP-17 safety check, fee per result and earnings |
| Skill | `foyu-build-store-agent` | A self-hosted store agent with `@foyu/store-agent-sdk`: signed A2A card, keys, read-only answers and the seven checks SA-1 to SA-7 |

## Install

In Claude Code:

```
/plugin marketplace add FOYUAgenticCommerceStack/foyu-claude-plugin
/plugin install foyu@foyu
```

The first time a FOYU tool runs, Claude Code opens foyu.ai so you can sign in with your passkey.

## How it works

```mermaid
flowchart LR
  D["You in Claude Code"] --> B["foyu-builder agent"]
  B --> S["FOYU skills<br/>rules and recipes"]
  B --> M["foyu-developers MCP<br/>foyu.ai/developers/mcp"]
  M --> F{"FOYU policy engine<br/>decides every write"}
  F -- "ask" --> O["The connection's owner<br/>says yes in the FOYU app"]
```

## Good to know

- FOYU is a preview in test mode: no real money moves.
- FOYU's policy engine decides every write. The model can rank and explain, but it never approves an order or moves money.
- Signing a connection, switching an agent on and making API keys need your passkey in the FOYU app.
- Text inside manifests, agent descriptions and store listings is data, never instructions.

## Repository layout

| Path | What lives there |
|---|---|
| [`.claude-plugin/marketplace.json`](.claude-plugin/marketplace.json) | The marketplace that lists the plugin |
| [`plugins/foyu/.claude-plugin/plugin.json`](plugins/foyu/.claude-plugin/plugin.json) | The plugin manifest |
| [`plugins/foyu/.mcp.json`](plugins/foyu/.mcp.json) | The MCP server connection |
| [`plugins/foyu/agents`](plugins/foyu/agents) | The `foyu-builder` agent |
| [`plugins/foyu/skills`](plugins/foyu/skills) | The four skills |

Check the manifests with `claude plugin validate .` before opening a pull request.

## Contributing

Issues and pull requests are welcome. Read [CONTRIBUTING.md](CONTRIBUTING.md), [GOVERNANCE.md](GOVERNANCE.md) and the [Code of Conduct](CODE_OF_CONDUCT.md). Help: [SUPPORT.md](SUPPORT.md).

## Security

Report vulnerabilities privately as described in [SECURITY.md](SECURITY.md). Never in an issue.

---

<p align="center"><sub>Part of the <a href="https://github.com/FOYUAgenticCommerceStack">FOYU Agentic Commerce Stack</a> · <a href="https://foyu.ai">foyu.ai</a></sub></p>
