# FOYU plugin for Claude Code

One plugin, `foyu`, for people building agents on FOYU. It adds:

- the FOYU developers MCP server, `https://foyu.ai/developers/mcp`;
- one agent, `foyu-builder`, that picks the right skill for your task;
- four skills: `foyu-mandates-and-policy`, `foyu-commerce-tools`, `foyu-agent-store-listing` and `foyu-build-store-agent`.

## Install

In Claude Code:

```
/plugin marketplace add FOYUAgenticCommerceStack/foyu-claude-plugin
/plugin install foyu@foyu
```

The first time a FOYU tool runs, Claude Code opens foyu.ai so you can sign in with your passkey.

## Good to know

- FOYU is a preview in test mode: no real money moves.
- FOYU's policy engine decides every write. The model can rank and explain, but it never approves an order or moves money.
- Signing a connection, switching an agent on and making API keys need your passkey in the FOYU app.
- Docs: https://foyu.ai/docs/mcp and https://foyu.ai/docs/api
