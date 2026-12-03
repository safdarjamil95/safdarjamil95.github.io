---
title: "Surviving failures: Raft, transactions and self-healing in DAOS"
description: "How DAOS keeps its records safe with Raft, keeps copies in sync with DTX, rebuilds lost data, and recovers from disasters with the checker."
date: 2026-10-31
series: "DAOS from Zero"
part: 9
tags: [daos, distributed-systems, raft, reliability]
---

*Part 9 of 11 in **DAOS from Zero**. New here? We explain DAOS as a giant robot warehouse: storage servers are buildings, each **target** is a robot aisle with its own robot and shelves, and there's no front desk to queue at. [Part 1](01-what-is-daos.md) has the full picture. Stuck on a word? See the [glossary](glossary.md).*

With thousands of drives, something is always broken. This post covers the four layers of protection DAOS uses, from everyday hiccups to full disasters.

> **TL;DR:** Raft keeps the records safe, DTX keeps copies in agreement, rebuild replaces lost copies automatically, and the checker is the last resort after a disaster.

## 1. Raft: keeping the records safe

*The records office keeps 5 identical ledgers. A change counts only after most clerks have written it down.*

- Every pool's records (its map, settings and containers) are kept by a small team of replicas, **5 by default**.
- **Raft** is the voting rulebook: one **leader** proposes each change, and a **majority** must save it before it counts.
- With 5 copies, the pool keeps working even if 2 of them die, because 3 of 5 is still a majority.
  - The number of copies is `2 × svc_rf + 1`, where `svc_rf` is how many failures you want to survive (0–4, default 2).
- **RDB** is the small database built on Raft ([`src/rdb/README.md`](https://github.com/daos-stack/daos/blob/v2.8.0/src/rdb/README.md)). Each change becomes one Raft log entry, so it's all-or-nothing.
- Container records share the pool's Raft team. There is no separate container service.
- If a non-leader gets a request, it replies "try rank X" ([`src/rsvc/README.md`](https://github.com/daos-stack/daos/blob/v2.8.0/src/rsvc/README.md)).
- If the leader goes quiet for about **7 seconds**, the others hold an election (`RDB_ELECTION_TIMEOUT` in [`src/rdb/rdb_raft.c`](https://github.com/daos-stack/daos/blob/v2.8.0/src/rdb/rdb_raft.c)).
- An **IV** (incast variable) works like a **phone tree**: the leader tells a few engines, each tells a few more, until every engine has the latest pool map.

## 2. DTX: all copies, or none

*A parcel that must go to 3 aisles is logged as delivered only once all 3 robots say "ready".*

- A write to several copies happens on all of them, or on none. This is why copies never disagree, even if a server dies mid-write.
- A DTX moves through states: **PREPARED → COMMITTABLE → COMMITTED** (or ABORTED) ([`src/include/daos/dtx.h`](https://github.com/daos-stack/daos/blob/v2.8.0/src/include/daos/dtx.h)).
- Once every copy says "ready", the app is told "done". The data is already safe at that point. The final "make it official" step is done later, in batches: after 512 are waiting, after 10 seconds, or along with the next write (`dtx_batched_commit` in [`src/dtx/dtx_common.c`](https://github.com/daos-stack/daos/blob/v2.8.0/src/dtx/dtx_common.c)).
- **Refresh:** a copy that's unsure about a pending change asks the leader.
- **Resync:** after a failure, the new leaders settle any unfinished transactions ([`src/dtx/dtx_resync.c`](https://github.com/daos-stack/daos/blob/v2.8.0/src/dtx/dtx_resync.c)).
- App-level transactions (`daos_tx_open`, `daos_tx_commit`) use **no locks**. On a conflict, you just retry.

## 3. Rebuild: self-healing

*An aisle catches fire. The other aisles copy their spare copies onto a fresh shelf while shoppers keep shopping.*

1. **Detect:** the SWIM gossip notices an engine stopped answering.
2. **Exclude:** its targets are marked "down" in the pool map.
3. **Scan:** each surviving target finds objects that had a piece on the dead target ([`src/rebuild/scan.c`](https://github.com/daos-stack/daos/blob/v2.8.0/src/rebuild/scan.c)).
4. **Pull:** the new homes fetch the data from survivors, or recompute it from erasure-coded pieces ([`src/object/srv_obj_migrate.c`](https://github.com/daos-stack/daos/blob/v2.8.0/src/object/srv_obj_migrate.c)).
5. **Finish:** the dead target is marked fully replaced, and leftovers are cleaned up ([`src/rebuild/srv.c`](https://github.com/daos-stack/daos/blob/v2.8.0/src/rebuild/srv.c)).

Apps keep running the whole time. The same machinery also handles **drain** (removing a target on purpose), **reintegrate** (bringing one back) and **extend** (adding new servers).

- The **redundancy factor** (`rd_fac`) is how many failures at once a container's data must survive. Exceed it and the container is marked unclean (`-DER_RF`).
- New in 2.8: admins can pause and resume rebuilds with `dmg pool rebuild stop|start` (see [`docs/admin/rebuild_controls.md`](https://github.com/daos-stack/daos/blob/v2.8.0/docs/admin/rebuild_controls.md)).
- **Gotcha:** stop then start **restarts** the rebuild from the beginning. It doesn't resume.

## 4. The checker: catastrophic recovery

*After a disaster, auditors walk every aisle and fix the head office's records.*

- An offline audit, run by an admin: `dmg check enable` → `start` → `query` → `repair`.
- It walks through pools, their members and their containers, and fixes broken bookkeeping.
- **Policies** say what to do with each kind of problem: ignore it, discard it, re-add it, or ask the admin.
- If most copies of a pool's records are lost, the checker can declare one surviving copy "the truth" and rebuild from it. This is a last resort, and recent changes may be lost.
- Code: [`src/chk/chk_leader.c`](https://github.com/daos-stack/daos/blob/v2.8.0/src/chk/chk_leader.c) and [`src/chk/chk_engine.c`](https://github.com/daos-stack/daos/blob/v2.8.0/src/chk/chk_engine.c). Related low-level tools: `ddb` and `dlck`.

> **Remember:** Raft protects the records, DTX keeps copies in agreement, rebuild heals automatically, and the checker repairs disasters.

## Next up

In **Part 10** we come back up to the surface: how ordinary programs and Python code use DAOS as if it were normal files.

---

**DAOS from Zero** · Part 9 of 11 · [Series index](index.md) · [Glossary](glossary.md) · [← Previous](08-why-its-fast.md) · Next: [Using DAOS like normal files →](10-daos-like-normal-files.md)
