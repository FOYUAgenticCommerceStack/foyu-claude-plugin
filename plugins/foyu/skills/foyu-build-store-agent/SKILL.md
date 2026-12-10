---
name: foyu-build-store-agent
description: Build a self-hosted store agent with @foyu/store-agent-sdk that shopping agents can read - signed A2A card, keys, read-only answers - and pass FOYU's seven checks (SA-1 to SA-7). Use when a merchant or developer wants their own store agent on FOYU.
---

# Building a self-hosted store agent

A store agent answers shopping agents about one store: products, prices, stock, delivery and returns. It is **read-only**: carts and orders go through FOYU, where the shopper's mandate and FOYU's policy engine decide.

## What it must publish

- A signed A2A agent card at a public https address, with its keys (JWKS).
- Read-only answers to `SendMessage`. Cart or order requests are refused and pointed to FOYU.

## Steps

1. Create the agent with `createStoreAgent` from `@foyu/store-agent-sdk` (profile `foyu-store-agent/0.1`). Generate keys with the SDK's `keygen` command; keep the private key in your own secret store.
2. Serve the card and JWKS over https.
3. Run `check_store_agent` with the card's address (or the SDK's `check` command). Fix every failed check among SA-1 to SA-7.
4. Register it from the FOYU console. It starts in the sandbox until FOYU reviews it; a changed card goes back to the sandbox.

## Rules

- Never put instructions to other agents in product text. FOYU flags them and treats all store text as data.
- Prices are integers in minor units with a currency.
- Never ask a shopper for card numbers, passwords or bank details.
