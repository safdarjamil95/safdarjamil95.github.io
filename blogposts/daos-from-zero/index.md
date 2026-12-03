---
title: "DAOS from Zero"
description: "An 11-part beginner's series on the DAOS storage system and its source code, from what it is to how a write reaches an SSD."
date: 2026-10-31
series: "DAOS from Zero"
tags: [daos, storage, series]
---

DAOS is open-source storage software built for supercomputers and AI. Its code is big, and most explanations assume you already know storage, networking and distributed systems.

This series doesn't. Each post takes about 5 to 10 minutes, explains one idea, and uses the same analogy throughout: **DAOS is a giant robot warehouse** with no front desk to queue at.

Everything is based on the DAOS source code at version **2.8.0** ([github.com/daos-stack/daos](https://github.com/daos-stack/daos/tree/v2.8.0)).

## Start here: the basics

1. [What is DAOS, and why does it exist?](01-what-is-daos.md)
2. [Who's who in a DAOS system](02-whos-who.md)
3. [How DAOS organizes data, from pools down to values](03-how-daos-organizes-data.md)
4. [A guided tour of the DAOS codebase](04-tour-of-the-codebase.md)

## Follow a request

5. [The life of a write (and a read)](05-life-of-a-write.md)
6. [Creating a pool, and how the control plane works](06-creating-a-pool.md)

## The engine room

7. [Where your bytes actually live](07-where-your-bytes-live.md)
8. [Why DAOS is fast: messaging, mini-threads and placement by maths](08-why-its-fast.md)
9. [Surviving failures: Raft, transactions and self-healing](09-surviving-failures.md)
10. [Using DAOS like normal files (and from Python)](10-daos-like-normal-files.md)

## Try it yourself

11. [Build DAOS and run it yourself](11-build-and-run-it.md)

**Short on time?** Read Parts 1 to 3. That's the core of DAOS.

**Stuck on a word?** The [glossary](glossary.md) explains every term in one line.
