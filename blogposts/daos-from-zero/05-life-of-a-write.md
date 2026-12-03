---
title: "The life of a write (and a read) in DAOS"
description: "Follow one 4 MiB photo from an app's save button to an NVMe SSD, then follow it back out, with the real function names at every hop."
date: 2026-10-31
series: "DAOS from Zero"
part: 5
tags: [daos, storage, internals, beginners]
---

*Part 5 of 11 in **DAOS from Zero**. New here? We explain DAOS as a giant robot warehouse: storage servers are buildings, each **target** is a robot aisle with its own robot and shelves, and there's no front desk to queue at. [Part 1](01-what-is-daos.md) has the full picture. Stuck on a word? See the [glossary](glossary.md).*

What actually happens when you press "save"? Once you know this one journey, you can find your way around most of the DAOS code.

> **TL;DR:** a write is cut into chunks, routed by a formula, agreed on by all copies, and filed with a date stamp. No server is ever asked "where should this go?"

**Size cheat-sheet:** KiB ≈ a thousand bytes (a short text message). MiB ≈ a million bytes (a phone photo is 2–5 MiB).

## The setup

Alice's photo app saves a 4 MiB photo into an ordinary-looking folder. That folder is really DAOS in disguise. It's made by **dfuse**, a small program that makes a DAOS container look like a normal folder (more in Part 10).

## The 5-step version

1. Your app saves a file. DAOS cuts it into 1 MiB pieces.
2. Your own machine works out which aisles hold each piece, using a formula. Nobody has to be asked.
3. Each piece goes to its aisle's robot. If the data is protected, that robot also passes it on to the spare-copy aisles.
4. Every aisle stores the piece with a date stamp and never overwrites the old one.
5. When all copies say "got it", your app is told "done".

That's it. Everything below is the same story with the real code.

<details markdown="1">
<summary><strong>Deep dive: the same story with real function names (15 steps)</strong></summary>

1. **The kernel hands the write to dfuse, in pieces.** dfuse's buffers are at most 1 MiB (`DFUSE_MAX_READ` in [`src/client/dfuse/dfuse.h`](https://github.com/daos-stack/daos/blob/v2.8.0/src/client/dfuse/dfuse.h)), so the 4 MiB photo arrives as about 4 separate writes. For each one, `dfuse_cb_write` in [`src/client/dfuse/ops/write.c`](https://github.com/daos-stack/daos/blob/v2.8.0/src/client/dfuse/ops/write.c) copies the data into an event buffer.
2. **The file becomes an array.** `dfs_write` in [`src/client/dfs/io.c`](https://github.com/daos-stack/daos/blob/v2.8.0/src/client/dfs/io.c) calls `daos_array_write`.
3. **The work becomes a task.** `daos_array_write` in [`src/client/api/array.c`](https://github.com/daos-stack/daos/blob/v2.8.0/src/client/api/array.c) creates a task and returns right away. (Asynchronous: "I'll let you know when it's done", so the app isn't kept waiting.)
4. **The byte range becomes drawer names.** `dc_array_io` in [`src/client/array/dc_array.c`](https://github.com/daos-stack/daos/blob/v2.8.0/src/client/array/dc_array.c) maps the byte range to `dkey = offset / chunk_size + 1`, with akey `'0'`. The default chunk is 1 MiB (`DFS_DEFAULT_CHUNK_SIZE` in [`src/include/daos_fs.h`](https://github.com/daos-stack/daos/blob/v2.8.0/src/include/daos_fs.h)), so each 1 MiB piece is one dkey. ("Offset" means "position in the file, counted in bytes from the start".)
5. **Your machine works out the destination itself.** It turns the dkey into a number (a **hash**, like turning a name into a locker number), then uses the object's recipe to pick the set of aisles that hold this drawer and its spare copies. No server is asked. (`dc_obj_update` in [`src/object/cli_obj.c`](https://github.com/daos-stack/daos/blob/v2.8.0/src/object/cli_obj.c); details in Part 8.)
6. **Small data rides in the envelope; big data gets a pickup slip.** Under about 19 KiB, the bytes go inside the message. Above that, the client keeps the bytes in its memory and sends a "pickup slip". The server then reaches over and copies them directly (RDMA). (`DAOS_BULK_LIMIT` in [`src/include/daos/common.h`](https://github.com/daos-stack/daos/blob/v2.8.0/src/include/daos/common.h).)
7. **The request is sent.** `dc_obj_shard_rw` in [`src/object/cli_shard.c`](https://github.com/daos-stack/daos/blob/v2.8.0/src/object/cli_shard.c) sends the request to the **leader** copy (the one in charge of telling the others) over CaRT, DAOS's messaging layer.
8. **The engine routes it.** `dss_rpc_hdlr` in [`src/engine/srv.c`](https://github.com/daos-stack/daos/blob/v2.8.0/src/engine/srv.c) hands it to the scheduler ([`src/engine/sched.c`](https://github.com/daos-stack/daos/blob/v2.8.0/src/engine/sched.c)), which starts a mini-thread on that target's CPU core.
9. **The handler stamps it.** `ds_obj_rw_handler` in [`src/object/srv_obj.c`](https://github.com/daos-stack/daos/blob/v2.8.0/src/object/srv_obj.c) sets the epoch (the date stamp) and starts a **DTX**, DAOS's all-or-nothing rule for copies (Part 9).
10. **The leader fans out.** It forwards the write to the other copies (`ds_obj_remote_update` in [`src/object/srv_obj_remote.c`](https://github.com/daos-stack/daos/blob/v2.8.0/src/object/srv_obj_remote.c)) and writes its own copy.
11. **VOS reserves space.** `vos_update_begin` in [`src/vos/vos_io.c`](https://github.com/daos-stack/daos/blob/v2.8.0/src/vos/vos_io.c) decides where the data goes: **under 4 KiB goes to fast memory, everything else to NVMe**.
12. **The bytes move.** The server pulls them over RDMA, then `bio_iod_post` in [`src/bio/bio_buffer.c`](https://github.com/daos-stack/daos/blob/v2.8.0/src/bio/bio_buffer.c) writes them to the SSD through SPDK.
13. **The index is updated.** `vos_update_end` records the new version inside one crash-safe local transaction. (Crash-safe: if the power dies mid-way, it's as if the change never started.)
14. **The leader replies.** It says "success" once all copies are ready. The final paperwork is batched later by `dtx_batched_commit` in [`src/dtx/dtx_common.c`](https://github.com/daos-stack/daos/blob/v2.8.0/src/dtx/dtx_common.c): after 512 waiting entries or 10 seconds (`DTX_THRESHOLD_COUNT` and `DTX_COMMIT_THRESHOLD_AGE` in [`src/include/daos/dtx.h`](https://github.com/daos-stack/daos/blob/v2.8.0/src/include/daos/dtx.h)).
15. **The app's save returns.** dfuse's progress thread ([`src/client/dfuse/dfuse_core.c`](https://github.com/daos-stack/daos/blob/v2.8.0/src/client/dfuse/dfuse_core.c)) sees the event finish and replies to the kernel.

</details>

## The life of a read

Reading is simpler, because only one copy is needed.

1. `dfuse_cb_read` in [`src/client/dfuse/ops/read.c`](https://github.com/daos-stack/daos/blob/v2.8.0/src/client/dfuse/ops/read.c) first tries **caches and read-ahead** (fetching the next bit before you ask). Many reads never leave your machine.
2. If the data isn't cached, `dfs_read` calls `daos_array_read`, which creates one **fetch** task per dkey.
3. The client picks **one** healthy copy. There is no leader for reads.
4. On the server, `ds_obj_rw_handler` takes the short read path. `vos_fetch_begin` finds the **newest version at or before the read's epoch**.
5. The server reads the SSD first, then copies the bytes straight into the app's memory over RDMA. *(A write is the opposite order: grab the bytes from the client, then write the SSD.)*
6. The client checks the checksums, and dfuse replies to the kernel.

> **Remember:** a write is cut into chunks, routed by maths, signed off by all copies, and filed by date stamp. A read asks one healthy copy for the newest version.

## Next up

In **Part 6** we follow an admin command instead: what happens when someone types `dmg pool create`, and how the Go "office" side of DAOS works.

---

**DAOS from Zero** · Part 5 of 11 · [Series index](index.md) · [Glossary](glossary.md) · [← Previous](04-tour-of-the-codebase.md) · Next: [Creating a pool →](06-creating-a-pool.md)
