---
title: "Creating a pool, and how the DAOS control plane works"
description: "What happens when an admin types dmg pool create, plus how daos_server boots engines, formats disks, tracks members and checks who you are."
date: 2026-10-31
series: "DAOS from Zero"
part: 6
tags: [daos, go, control-plane, beginners]
---

*Part 6 of 11 in **DAOS from Zero**. New here? We explain DAOS as a giant robot warehouse: storage servers are buildings, each **target** is a robot aisle with its own robot and shelves, and there's no front desk to queue at. [Part 1](01-what-is-daos.md) has the full picture. Stuck on a word? See the [glossary](glossary.md).*

[Part 5](05-life-of-a-write.md) followed your data. This post follows the *paperwork*: how a storage unit (a pool) gets created, and who runs the office.

> **TL;DR:** the head office picks which floors host the pool, every floor builds shelves for it, and a small team of clerks is chosen to keep its records.

## Pool create in 4 lines

Command: `dmg pool create --size=1TB mypool`

1. The admin asks the head office for a new storage unit.
2. The head office picks which floors will host it.
3. Every floor sets up shelves for it.
4. A small team of clerks is chosen to keep the unit's records, and the admin gets back the unit's ID.

<details markdown="1">
<summary><strong>Deep dive: the detailed steps (8 steps)</strong></summary>

1. **dmg builds the request.** `poolCreateCmd.Execute` in [`src/control/cmd/dmg/pool.go`](https://github.com/daos-stack/daos/blob/v2.8.0/src/control/cmd/dmg/pool.go) calls `control.PoolCreate` in [`src/control/lib/control/pool.go`](https://github.com/daos-stack/daos/blob/v2.8.0/src/control/lib/control/pool.go).
2. **The request finds the boss.** It goes to the **Management Service**: a few servers that keep identical copies of the member list. One of them is the boss (the **leader**). If you reach a non-boss, it replies "not me, try server X" ([`src/control/lib/control/rpc.go`](https://github.com/daos-stack/daos/blob/v2.8.0/src/control/lib/control/rpc.go)).
3. **The leader plans the pool.** `mgmtSvc.PoolCreate` in [`src/control/server/mgmt_pool.go`](https://github.com/daos-stack/daos/blob/v2.8.0/src/control/server/mgmt_pool.go) picks ranks (which engines will host the pool), sizes the storage, and records the pool as "Creating".
4. **The leader tells its local engine.** It calls over dRPC (the local intercom), which reaches `ds_mgmt_drpc_pool_create` in [`src/mgmt/srv_drpc.c`](https://github.com/daos-stack/daos/blob/v2.8.0/src/mgmt/srv_drpc.c).
5. **Every rank builds its shelves.** `ds_mgmt_create_pool` in [`src/mgmt/srv_pool.c`](https://github.com/daos-stack/daos/blob/v2.8.0/src/mgmt/srv_pool.c) broadcasts a "create target" request. Each rank creates one VOS file (the aisle's ledger for this pool) per target, in a hidden `NEWBORNS` folder, then moves it into place ([`src/mgmt/srv_target.c`](https://github.com/daos-stack/daos/blob/v2.8.0/src/mgmt/srv_target.c)).
6. **The pool service is born.** `ds_pool_svc_dist_create` in [`src/pool/srv_pool.c`](https://github.com/daos-stack/daos/blob/v2.8.0/src/pool/srv_pool.c) picks the replicas (5 by default) and starts a Raft database on each ([`src/rdb/rdb.c`](https://github.com/daos-stack/daos/blob/v2.8.0/src/rdb/rdb.c)). Raft is explained in Part 9.
7. **The founding records are written.** In one all-or-nothing step, the new boss writes the **pool map** (which aisles belong to this pool, and whether each is healthy), the pool's settings, and the **ACL** (the guest list of who may use it).
8. **The pool is ready.** The Go side marks it "Ready", and `dmg` prints the pool's UUID (a long unique ID, like a serial number).

</details>

## How the office works

The "office" is the Go code in [`src/control`](https://github.com/daos-stack/daos/tree/v2.8.0/src/control). Start here when a server won't start or a user is refused access.

### Starting up

- `daos_server` starts in [`src/control/server/server.go`](https://github.com/daos-stack/daos/blob/v2.8.0/src/control/server/server.go).
- Each engine it runs is wrapped in an **EngineInstance** ([`src/control/server/instance.go`](https://github.com/daos-stack/daos/blob/v2.8.0/src/control/server/instance.go)). All of them together are the **harness** ([`src/control/server/harness.go`](https://github.com/daos-stack/daos/blob/v2.8.0/src/control/server/harness.go)).
- An engine with unformatted storage **waits** (in [`src/control/server/instance_storage.go`](https://github.com/daos-stack/daos/blob/v2.8.0/src/control/server/instance_storage.go)) until an admin runs `dmg storage format`.
- `daos_server_helper` does the few jobs that need administrator (root) rights, so the main server doesn't have to run as root.

### Joining the system

- When an engine is ready, it asks to join. The leader gives it a **rank** (its floor number), and the rank is saved in a small file called a **superblock**.
- The Management Service agrees on the member list using **HashiCorp Raft**, a Go library ([`src/control/system/raft/raft.go`](https://github.com/daos-stack/daos/blob/v2.8.0/src/control/system/raft/raft.go)). This is separate from the C version of Raft that pools use.

### Checking who you are

- Every program has a **certificate** (a digital ID card) for its role: admin, agent or server. [`src/control/security/grpc_authorization.go`](https://github.com/daos-stack/daos/blob/v2.8.0/src/control/security/grpc_authorization.go) lists who may call what.
- On your machine, the agent reads your real user ID from the operating system, fills in your identity, and **signs** it ([`src/control/security/auth/auth_sys.go`](https://github.com/daos-stack/daos/blob/v2.8.0/src/control/security/auth/auth_sys.go)). Apps can't fake who they are.
- **ACLs** (who may read, write and so on) are checked on the C side, in [`src/security/srv_acl.c`](https://github.com/daos-stack/daos/blob/v2.8.0/src/security/srv_acl.c).

> **Remember:** pool create goes head office → every floor builds shelves → a team of clerks is chosen to keep the records. The office boots engines, keeps the member list and checks IDs, but never carries data.

## Next up

In **Part 7** we go down to the shelves themselves: how each target stores versions, and how bytes physically reach an SSD.

---

**DAOS from Zero** · Part 6 of 11 · [Series index](index.md) · [Glossary](glossary.md) · [← Previous](05-life-of-a-write.md) · Next: [Where your bytes actually live →](07-where-your-bytes-live.md)
