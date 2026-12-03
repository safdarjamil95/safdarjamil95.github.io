---
title: "Where your bytes actually live in DAOS"
description: "VOS, VEA, BIO and MD-on-SSD: how each DAOS target keeps every version of your data, books SSD space, and survives a power cut."
date: 2026-10-31
series: "DAOS from Zero"
part: 7
tags: [daos, storage, nvme, internals]
---

*Part 7 of 11 in **DAOS from Zero**. New here? We explain DAOS as a giant robot warehouse: storage servers are buildings, each **target** is a robot aisle with its own robot and shelves, and there's no front desk to queue at. [Part 1](01-what-is-daos.md) has the full picture. Stuck on a word? See the [glossary](glossary.md).*

This is the last stop on a write's journey: the shelves. Three pieces of code work together here, and one big design change explains why DAOS runs on ordinary servers today.

> **TL;DR:** **VOS** keeps a dated ledger of everything, **VEA** books free space on the SSD, and **BIO** moves the bytes on and off the SSD.

## VOS: the versioned ledger

*Each aisle's ledger clerk logs every delivery with a date stamp and never erases a line.*

VOS (Versioning Object Store) is each target's private database. Every byte ends up here, and it's why "go back in time" is possible.

- It's a set of nested indexes, like a book index whose entries point to smaller indexes: objects → dkeys → akeys → values.
  - A **tree** here is just a sorted lookup structure that finds things fast, like a phone book.
  - A **B+tree** handles whole values.
  - An **EV-tree** handles byte ranges. It remembers "bytes 0–100 written at 3pm, bytes 50–80 rewritten at 4pm". A read takes the newest version of each byte, like looking down at overlapping sticky notes.
- **Punch** is DAOS's delete. It's recorded as a new version ("deleted at 5pm"), so reads of older moments still see the data.
- An **incarnation log** records when each object and key was created and deleted.
- A **timestamp cache** ([`src/vos/vos_ts.c`](https://github.com/daos-stack/daos/blob/v2.8.0/src/vos/vos_ts.c)) rejects writes that would change history someone has already read. The writer gets "start over and retry" (`-DER_TX_RESTART`). This is how DAOS avoids locks.
- **Aggregation** merges old versions, and **garbage collection** frees deleted items a little at a time.

**Read next:** [`src/vos/README.md`](https://github.com/daos-stack/daos/blob/v2.8.0/src/vos/README.md) is the best design doc in the repo. The code is in [`src/vos/vos_io.c`](https://github.com/daos-stack/daos/blob/v2.8.0/src/vos/vos_io.c), [`src/vos/evtree.c`](https://github.com/daos-stack/daos/blob/v2.8.0/src/vos/evtree.c) and [`src/vos/vos_aggregate.c`](https://github.com/daos-stack/daos/blob/v2.8.0/src/vos/vos_aggregate.c).

## VEA and BIO: SSD space and SSD I/O

*VEA is the shelf planner who books an empty shelf. BIO is the forklift that puts the boxes on it.*

- **Reserve, then publish.** Space is booked in memory first and made permanent only after the data lands. A failed transfer leaves nothing to undo.
- Freed space waits **about 10 seconds** in an "aging" area before reuse. Big freed chunks are **TRIM**med (the SSD is told "this space is free now") ([`src/vea/vea_free.c`](https://github.com/daos-stack/daos/blob/v2.8.0/src/vea/vea_free.c)).
- BIO uses **DMA buffers** (memory that the network card and SSD can both touch directly). It **polls** for completions (keeps checking) instead of waiting to be woken up.
- BIO checks drive health **every 60 seconds**. A faulty drive is evicted and its data is rebuilt elsewhere ([`src/bio/bio_monitor.c`](https://github.com/daos-stack/daos/blob/v2.8.0/src/bio/bio_monitor.c)).

**Read next:** [`src/vea/README.md`](https://github.com/daos-stack/daos/blob/v2.8.0/src/vea/README.md), [`src/bio/README.md`](https://github.com/daos-stack/daos/blob/v2.8.0/src/bio/README.md), [`src/bio/bio_buffer.c`](https://github.com/daos-stack/daos/blob/v2.8.0/src/bio/bio_buffer.c).

## MD-on-SSD: running without persistent memory

*Do your sums on scrap paper (memory), write every step in a notebook (the log), and now and then copy a clean version into a binder (the checkpoint).*

- DAOS was first designed around **Intel Optane**, a memory stick that keeps its data when the power goes off. Intel stopped making it, so DAOS learned to run on **ordinary memory plus SSDs**. This mode is called **MD-on-SSD** (metadata on SSD).
- Each SSD gets one or more **roles**: `wal`, `meta` or `data` (see the example config [`utils/config/examples/daos_server_mdonssd.yml`](https://github.com/daos-stack/daos/blob/v2.8.0/utils/config/examples/daos_server_mdonssd.yml)).
- **WAL** means write-ahead log: every change is written to the log before it counts ([`src/bio/bio_wal.c`](https://github.com/daos-stack/daos/blob/v2.8.0/src/bio/bio_wal.c)). If the power dies, DAOS replays the log.
- **Phase 1** (ready for production in 2.8): all the metadata sits in memory.
- **Phase 2** (tech preview, so try it but not yet in production): the metadata can be **bigger than memory**. Only the parts in use stay in memory; the rest is loaded from SSD when needed, like a library that keeps most books in the basement.
- The **umem** layer ([`src/common/mem.c`](https://github.com/daos-stack/daos/blob/v2.8.0/src/common/mem.c)) hides which mode is in use from the rest of the code.

**Gotcha:** in this mode, code that says "SCM" may really mean ordinary memory.

> **Remember:** VOS logs every version with a date stamp, VEA books shelf space, and BIO is the forklift. MD-on-SSD lets all of this run on ordinary servers by keeping metadata in memory and protecting it with a log.

## Next up

In **Part 8** we look at speed: how one CPU core handles thousands of requests, and how DAOS finds your data without ever looking it up.

---

**DAOS from Zero** · Part 7 of 11 · [Series index](index.md) · [Glossary](glossary.md) · [← Previous](06-creating-a-pool.md) · Next: [Why DAOS is fast →](08-why-its-fast.md)
