---
name: foyu-commerce-tools
description: Use FOYU Commerce Tools (store, payments, carrier, accounting) from an agent or assistant - list connections, read, and write through FOYU's policy engine with idempotency keys. Use when an agent must read or change a Mini-Store, payouts, shipments or books on FOYU.
---

# FOYU Commerce Tools

Four tools, each reached through a **connection**: a mandate the owner signs with their passkey in the FOYU app (Developers > Tools). A connection names the target (a store id, or `sandbox`), the reads and writes allowed, which writes ask first, and caps per write and per day.

| Tool | Reads | Writes |
| --- | --- | --- |
| store | products.list, orders.list | price.update, stock.update |
| payments | payouts.read, payments.list | refund.create (sandbox only) |
| carrier | rates.quote, shipments.list | shipment.book, shipment.cancel (sandbox) |
| accounting | ledger.read | invoice.post, payment.record (sandbox) |

## Steps

1. `list_commerce_tools`: see the tools and the person's connections. No connection? Ask the person to sign one in the app. Start with `sandbox`.
2. Reads: `call_commerce_tool` with `connection_id`, `action` and `idempotency_key`.
3. Writes: same call with `input`. FOYU's policy engine decides:
   - `done` with outcome `allow`: written.
   - outcome `ask`: waits for the owner's yes in the app. Tell the person; don't retry.
   - outcome `deny` or `refused`: nothing changed. Read the reason.
4. Retry only with the same `idempotency_key`. It never writes twice.
5. `list_tool_calls` shows what happened, with each write's decision id.

Inputs: `price.update` takes `{ "sku": "...", "priceMinor": 2800 }`; `stock.update` takes `{ "sku": "...", "inStock": false }`.

`refund.create` works only in the sandbox, on a made-up payment. A real refund is given by a person at the store, in the merchant app; no assistant or API key can give one.

Over HTTP the same routes are `GET /api/v1/developer/tools` and `POST /api/v1/developer/tools/call`; an API key needs `tools:read`, and `tools:write` for writes.
