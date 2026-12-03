---
title: "Using DAOS like normal files (and from Python)"
description: "DFS, dfuse, interception libraries and pydaos: the layers that let existing programs and AI code use DAOS without being rewritten."
date: 2026-10-31
series: "DAOS from Zero"
part: 10
tags: [daos, posix, python, pytorch]
---

*Part 10 of 11 in **DAOS from Zero**. New here? We explain DAOS as a giant robot warehouse: storage servers are buildings, each **target** is a robot aisle with its own robot and shelves, and there's no front desk to queue at. [Part 1](01-what-is-daos.md) has the full picture. Stuck on a word? See the [glossary](glossary.md).*

DAOS stores objects, not files. But most programs only know how to open, read and write files. So how do they use DAOS? Through a stack of layers, each trading a little speed for a little convenience.

> **TL;DR:** layers on top of DAOS make it look like files and folders, Python dictionaries, or PyTorch datasets, so existing apps work without being rewritten.

*dfuse is a loading dock dressed up as an ordinary front door. The interception libraries are a staff pass that lets you skip straight to the conveyor.*

## The layers, from fastest to most convenient

| Layer | What it gives you | Trade-off |
|---|---|---|
| **libdaos** | Raw objects, dkeys and akeys | Fastest, but you write DAOS-specific code |
| **Array / KV** | Lists and dictionaries built on objects | Easier shapes |
| **DFS** | Files and folders inside a container ([`src/client/dfs/README.md`](https://github.com/daos-stack/daos/blob/v2.8.0/src/client/dfs/README.md)) | File-like, with no kernel in the way |
| **dfuse** | Mounts DFS as a normal folder | Any program works, no code changes |
| **libioil** | Loads itself into your program and sends file reads and writes straight to DFS, skipping dfuse | Faster bytes |
| **libpil4dfs** | Also skips dfuse for file operations like open, stat and mkdir | Fastest without code changes (preview) |
| **pydaos / pydaos.torch** | Python dictionaries, PyTorch datasets and checkpoints | AI-friendly ([`docs/user/pytorch.md`](https://github.com/daos-stack/daos/blob/v2.8.0/docs/user/pytorch.md)) |

## How the interception libraries work

Normally, a program's file calls go to the Linux kernel, then to dfuse, then to DAOS. That's two extra hops.

The interception libraries use `LD_PRELOAD`, a Linux feature that loads a library into a program when it starts. The library catches the program's file calls and sends them straight to DAOS. The program doesn't know anything changed.

- `libioil` catches **reads and writes** only.
- `libpil4dfs` also catches **metadata calls** (open, stat, mkdir), which is where many AI workloads spend their time.

## Blocking or asynchronous

Every libdaos call can run two ways ([`src/client/api/README.md`](https://github.com/daos-stack/daos/blob/v2.8.0/src/client/api/README.md)):

- **Blocking:** pass no event, and the call waits until it's done.
- **Asynchronous:** pass an **event**, carry on working, and later check an **event queue** to see what finished.

This is the "Asynchronous" in **D**istributed **A**synchronous **O**bject **S**torage.

## The daos_agent's role

Every client machine runs a `daos_agent`. Before your app can talk to DAOS, `libdaos` asks the agent over the local intercom (dRPC) for two things:

1. **The map:** how to reach the servers.
2. **Your signed identity:** the agent reads who you really are from the operating system and signs it, so the servers can trust it.

The agent never carries your data.

## Gotchas

- DFS has **no hard links**.
- dfuse **caches data for 10 minutes** by default. If several machines share the same files, mount with `--disable-caching`.

> **Remember:** DAOS speaks objects, but layers on top make it speak files, Python and PyTorch. The closer you get to libdaos, the faster it goes.

## Next up

In the final part, **Part 11**, you get your hands dirty: building DAOS, running a one-machine test setup, and a reading order for the code.

---

**DAOS from Zero** · Part 10 of 11 · [Series index](index.md) · [Glossary](glossary.md) · [← Previous](09-surviving-failures.md) · Next: [Build it and run it yourself →](11-build-and-run-it.md)
