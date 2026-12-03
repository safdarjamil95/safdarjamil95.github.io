---
title: "Why DAOS is fast: messaging, mini-threads and placement by maths"
description: "How CaRT moves messages, how Argobots lets one core juggle thousands of jobs, and how DAOS finds data without a lookup table."
date: 2026-10-31
series: "DAOS from Zero"
part: 8
tags: [daos, performance, networking, internals]
---

*Part 8 of 11 in **DAOS from Zero**. New here? We explain DAOS as a giant robot warehouse: storage servers are buildings, each **target** is a robot aisle with its own robot and shelves, and there's no front desk to queue at. [Part 1](01-what-is-daos.md) has the full picture. Stuck on a word? See the [glossary](glossary.md).*

Two questions explain most of DAOS's speed. How does one server handle huge numbers of requests at once? And how does it find your data without asking anyone?

> **TL;DR:** CaRT carries the messages, Argobots lets each core juggle thousands of small jobs, and a formula (not a lookup table) says where every piece of data lives.

## Part A: messaging and mini-threads

*Each aisle has one robot (an xstream) juggling many small jobs (ULTs). CaRT is the conveyor network plus the order slips.*

- An **RPC** is a "please run this function for me" message. Each one has a request-type number, an input and an output ([`src/include/cart/api.h`](https://github.com/daos-stack/daos/blob/v2.8.0/src/include/cart/api.h)).
- **Bulk / RDMA:** big data moves memory-to-memory, and the message only carries a "pickup slip".
- An **xstream** is one worker glued to one CPU core. Each target gets its own xstream. A few extra ones handle housekeeping, such as health checks and local admin calls ([`src/engine/srv.c`](https://github.com/daos-stack/daos/blob/v2.8.0/src/engine/srv.c)).
- A **ULT** (user-level thread) is a tiny, cheap job. It must **yield** (step aside) on its own. The golden rule: **never block an xstream**, or every request on that core freezes.
- The engine's **scheduler** checks the network, then the SSDs, then runs work. When it's overloaded, it tells clients to retry later (`-DER_OVERLOAD_RETRY`, in [`src/engine/sched.c`](https://github.com/daos-stack/daos/blob/v2.8.0/src/engine/sched.c)).
- **SWIM** is a gossip protocol: engines ping random peers, and an engine that stops answering goes from alive → suspect → dead ([`src/cart/swim/swim.c`](https://github.com/daos-stack/daos/blob/v2.8.0/src/cart/swim/swim.c)).
- The engine's features (pool, container, object, rebuild...) are **plug-in modules**, loaded at startup ([`src/engine/module.c`](https://github.com/daos-stack/daos/blob/v2.8.0/src/engine/module.c)).

**Read next:** [`src/engine/README.md`](https://github.com/daos-stack/daos/blob/v2.8.0/src/engine/README.md), then [`src/engine/init.c`](https://github.com/daos-stack/daos/blob/v2.8.0/src/engine/init.c).

## Part B: finding data without a lookup table

*A barcode with a route code. Any robot can read it and walk straight to the right aisles. There's no catalogue.*

### The object ID carries a recipe

- An object ID (OID) is 128 bits. **96 bits are yours.** The top 32 hold the object's type, protection and group count ([`src/include/daos_obj.h`](https://github.com/daos-stack/daos/blob/v2.8.0/src/include/daos_obj.h)).
- That recipe is called the **object class** ([`src/include/daos_obj_class.h`](https://github.com/daos-stack/daos/blob/v2.8.0/src/include/daos_obj_class.h)):

| Class | What it means |
|---|---|
| `S1` | No protection, 1 piece |
| `SX` | No protection, spread as wide as possible |
| `RP_3G1` | 3 full copies, 1 group |
| `EC_4P2G1` | 4 data pieces plus 2 "parity" pieces |

- A **shard** is one piece of an object on one target. A **redundancy group** is a set of shards that protect each other. Each dkey is hashed to one redundancy group.

### The formula

- **Jump consistent hashing** turns a name into an aisle number (`d_hash_jump` in [`src/gurt/hash.c`](https://github.com/daos-stack/daos/blob/v2.8.0/src/gurt/hash.c)). Its trick: when you add aisles, only a small share of the items have to move (about 1 in N, for N aisles), instead of reshuffling everything.
- The **pool map** is a versioned tree of racks, servers and targets, with each one's health ([`src/include/daos/pool_map.h`](https://github.com/daos-stack/daos/blob/v2.8.0/src/include/daos/pool_map.h)).
- Copies are placed in **different fault domains** (hardware that can fail together, like one server or one rack), so a single failure can't wipe out a whole group ([`src/placement/jump_map.c`](https://github.com/daos-stack/daos/blob/v2.8.0/src/placement/jump_map.c)).

### Erasure coding

- With **erasure coding (EC)**, any 4 of the 6 pieces in `EC_4P2` can rebuild the data. That costs 50% extra space, compared with 200% extra for 3 full copies.
- The client computes the parity pieces itself, using ISA-L ([`src/object/cli_ec.c`](https://github.com/daos-stack/daos/blob/v2.8.0/src/object/cli_ec.c)).
- Small, partial EC writes are first **copied** to the parity targets. A background job turns them into real parity later ([`src/object/srv_ec_aggregate.c`](https://github.com/daos-stack/daos/blob/v2.8.0/src/object/srv_ec_aggregate.c)).

**Gotcha:** an `SX` object's width is fixed when it's created. Adding servers later doesn't widen existing objects.

**Read next:** [`src/object/README.md`](https://github.com/daos-stack/daos/blob/v2.8.0/src/object/README.md), [`src/placement/README.md`](https://github.com/daos-stack/daos/blob/v2.8.0/src/placement/README.md), [`src/placement/JUMP_MAP.md`](https://github.com/daos-stack/daos/blob/v2.8.0/src/placement/JUMP_MAP.md).

> **Remember:** one worker per core juggling tiny jobs, data moved memory-to-memory, and a formula instead of a catalogue. That's why there's no queue.

## Next up

In **Part 9** we break things on purpose: what happens when a server dies mid-write, and how DAOS heals itself.

---

**DAOS from Zero** · Part 8 of 11 · [Series index](index.md) · [Glossary](glossary.md) · [← Previous](07-where-your-bytes-live.md) · Next: [Surviving failures →](09-surviving-failures.md)
