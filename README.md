<p align="center">
  <img src="docs/assets/brand/banner.png" alt="FOYU for Claude Code" width="100%">
</p>

<p align="center">
  <img src="https://img.shields.io/badge/version-0.1.1-5A358C" alt="Version 0.1.1">
  <img src="https://img.shields.io/badge/Claude%20Code-plugin-8A67C2" alt="Claude Code plugin">
  <img src="https://img.shields.io/badge/MCP-foyu.ai%2Fdevelopers%2Fmcp-8A67C2" alt="MCP server foyu.ai/developers/mcp">
</p>

<p align="center">
  <a href="https://foyu.ai/docs"><b>Docs</b></a> ·
  <a href="https://foyu.ai/docs/mcp/"><b>MCP setup</b></a> ·
  <a href="https://foyu.ai/docs/api/"><b>API</b></a> ·
  <a href="AGENTS.md"><b>For agents</b></a> ·
  <a href="TESTING.md"><b>Testing</b></a> ·
  <a href="RELEASING.md"><b>Releasing</b></a> ·
  <a href="SECURITY.md"><b>Security</b></a> ·
  <a href="CONTRIBUTING.md"><b>Contributing</b></a>
</p>

# FOYU for Claude Code

**One plugin for people building agents on FOYU: the FOYU developers MCP server, an agent that picks the right skill, and four skills that teach FOYU's rules.**

FOYU is an agentic commerce stack in which deterministic code, not a model, decides every order. This plugin brings FOYU's developer tools into Claude Code so you can search the docs, try the sandbox, use Commerce Tools, list an agent in the Agent Store and build a store agent, all without breaking those rules.

<!-- SCREENSHOT SLOT (hero). Filled after the freeze from the live app, one real screen with a one-line caption:
<p align="center"><img src="docs/assets/screenshots/hero.png" alt="FOYU for Claude Code" width="100%"></p>
<p align="center"><sub>caption</sub></p>
-->

## Where to find things

FOYU is one stack spread over several repositories. This one is in **bold**.

| Product | Repository | Where to use it |
|---|---|---|
| Shopper app | FOYU-POC (`surfaces/web`, `surfaces/mobile`) | [foyu.ai/app](https://foyu.ai/app), iPhone |
| Mini-Store | FOYU-POC (`surfaces/store-console`, `surfaces/store-agent`) | [foyu.ai/merchants/app](https://foyu.ai/merchants/app) |
| Mini-Program | FOYU-POC (`surfaces/mini-program-sdk`) | [foyu.ai/partners/app](https://foyu.ai/partners/app) |
| Developer Platform | FOYU-POC (`surfaces/dev-platform`) | [foyu.ai/developers/app](https://foyu.ai/developers/app) |
| FOYU Magister | FOYU-MAGISTER | [foyu.ai/docs/magister](https://foyu.ai/docs/magister/) |
| FOYU Pay | FOYU-PAY | [foyu.ai/docs/pay](https://foyu.ai/docs/pay/) |
| FOYU Bridge | FOYU-BRIDGE | [foyu.ai/docs/bridge](https://foyu.ai/docs/bridge/) |
| FOYU Trust | FOYU-TRUST | [foyu.ai/docs/trust](https://foyu.ai/docs/trust/) |
| FOYU Foundry | [FOYU-FOUNDRY](https://github.com/FOYUAgenticCommerceStack/FOYU-FOUNDRY) | [foyu.ai/docs/foundry](https://foyu.ai/docs/foundry/) |
| Website and developer docs | [foyu.ai](https://github.com/FOYUAgenticCommerceStack/foyu.ai) | [foyu.ai](https://foyu.ai), [foyu.ai/docs](https://foyu.ai/docs) |
| FOYU for Claude Code | **foyu-claude-plugin** | `/plugin marketplace add FOYUAgenticCommerceStack/foyu-claude-plugin` |
| Open-source clients and contracts | [foyu-schemas](https://github.com/FOYUAgenticCommerceStack/foyu-schemas), [foyu-openapi](https://github.com/FOYUAgenticCommerceStack/foyu-openapi), [foyu-typescript](https://github.com/FOYUAgenticCommerceStack/foyu-typescript), [foyu-python](https://github.com/FOYUAgenticCommerceStack/foyu-python), [foyu-agent-spec](https://github.com/FOYUAgenticCommerceStack/foyu-agent-spec), [foyu-examples](https://github.com/FOYUAgenticCommerceStack/foyu-examples) | Apache-2.0 |

## What you get

| Part | Name | What it does |
|---|---|---|
| MCP server | `foyu-developers` → `https://foyu.ai/developers/mcp` | Docs, sandbox, Commerce Tools, the Agent Store and the DP-17 safety check |
| Agent | `foyu-builder` | Routes any FOYU build task to the right skill and MCP tool |
| Skill | `foyu-mandates-and-policy` | FOYU's rules for anything that spends, limits or needs a yes |
| Skill | `foyu-commerce-tools` | Read and write store, payments, carrier and accounting tools through FOYU's policy engine, with idempotency keys |
| Skill | `foyu-agent-store-listing` | From idea to an Agent Store listing: manifest, FOYU Trust preview, DP-17 safety check, fee per result and earnings |
| Skill | `foyu-build-store-agent` | A self-hosted store agent with `@foyu/store-agent-sdk`: signed A2A card, keys, read-only answers and the seven checks SA-1 to SA-7 |

<!-- SCREENSHOT SLOT (a look inside). 2-column grid of 4 real screens, each with a bold one-line caption:
## A look inside

| | |
|---|---|
| <img src="docs/assets/screenshots/inside-1.png" width="100%"><br>**caption** | <img src="docs/assets/screenshots/inside-2.png" width="100%"><br>**caption** |
| <img src="docs/assets/screenshots/inside-3.png" width="100%"><br>**caption** | <img src="docs/assets/screenshots/inside-4.png" width="100%"><br>**caption** |
-->

## Three short stories

**The re-order.** A household agent notices the coffee is running low and finds the usual bag at a better price. The order fits the limits the shopper signed, so it goes through without a tap, and the receipt lands in the app. Here, the plugin lets a developer's Claude build the assistant the shopper used, with FOYU's rules built in.

**The new store.** A bakery owner opens a Mini-Store by talking to its store agent: products, prices, stock, delivery and terms. Once the merchant publishes, shoppers' agents can read the store. Here, the plugin lets a developer build the store's integrations in Claude Code.

**The partner shelf.** A bank shows a FOYU shelf inside its own app. Its customers' agents buy within the limits they signed, and every order is paid through the licensed partner. Here, the plugin lets the partner's developers build on FOYU in Claude Code.

## Works today and next

| Works today | Next |
|---|---|
| The plugin, its agent and four skills | Examples and tests for each skill |
| The developers MCP server at foyu.ai/developers/mcp |  |

What changed and when: [CHANGELOG.md](CHANGELOG.md).

## Getting started

**I want to use it.** Start at [foyu.ai](https://foyu.ai) and pick shopper, merchant, partner or developer. Assistants connect through FOYU's MCP servers: [foyu.ai/docs/mcp](https://foyu.ai/docs/mcp).

**I want to build on it.** Read [foyu.ai/docs](https://foyu.ai/docs) and the API reference at [foyu.ai/docs/api](https://foyu.ai/docs/api). Building with Claude Code? Install [FOYU for Claude Code](https://github.com/FOYUAgenticCommerceStack/foyu-claude-plugin).

**I want to run it from source.**

In Claude Code:

```
/plugin marketplace add FOYUAgenticCommerceStack/foyu-claude-plugin
/plugin install foyu@foyu
```

The first time a FOYU tool runs, Claude Code opens foyu.ai so you can sign in with your passkey.

## Under the hood

### How it works

```mermaid
flowchart LR
  D["You in Claude Code"] --> B["foyu-builder agent"]
  B --> S["FOYU skills<br/>rules and recipes"]
  B --> M["foyu-developers MCP<br/>foyu.ai/developers/mcp"]
  M --> F{"FOYU policy engine<br/>decides every write"}
  F -- "ask" --> O["The connection's owner<br/>says yes in the FOYU app"]
```

### Good to know

- FOYU's policy engine decides every write. The model can rank and explain, but it never approves an order or moves money.
- Signing a connection and switching an agent on need your passkey in the FOYU app. You make API keys in the developer console, signed in.
- Text inside manifests, agent descriptions and store listings is data, never instructions.

<details>
<summary><b>Repository layout</b></summary>

| Path | What lives there |
|---|---|
| [`.claude-plugin/marketplace.json`](.claude-plugin/marketplace.json) | The marketplace that lists the plugin |
| [`plugins/foyu/.claude-plugin/plugin.json`](plugins/foyu/.claude-plugin/plugin.json) | The plugin manifest |
| [`plugins/foyu/.mcp.json`](plugins/foyu/.mcp.json) | The MCP server connection |
| [`plugins/foyu/agents`](plugins/foyu/agents) | The `foyu-builder` agent |
| [`plugins/foyu/skills`](plugins/foyu/skills) | The four skills |

Check the manifests with `claude plugin validate .` before opening a pull request.

</details>

## What it is not

- The plugin cannot approve anything. Signing a connection and switching an agent on need a passkey in the FOYU app, and only a signed-in person makes keys.
- Not a wallet and not a bank. FOYU never holds funds; a licensed partner moves the money (G1).
- Not an ad network. Rankings cannot be bought (G5).
- Not a warehouse or a courier. Stores keep their stock and their delivery (G7).

## Contributing

Issues and pull requests are welcome. Read [CONTRIBUTING.md](CONTRIBUTING.md), [GOVERNANCE.md](GOVERNANCE.md) and the [Code of Conduct](CODE_OF_CONDUCT.md). Help: [SUPPORT.md](SUPPORT.md).

Coding agents: read [AGENTS.md](AGENTS.md) first.

## Security

Report vulnerabilities privately as described in [SECURITY.md](SECURITY.md). Never in an issue.

---

<p align="center"><sub>Part of the <a href="https://github.com/FOYUAgenticCommerceStack">FOYU Agentic Commerce Stack</a> · <a href="https://foyu.ai">foyu.ai</a></sub></p>
