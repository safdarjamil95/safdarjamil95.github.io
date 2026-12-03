---
title: "What is DAOS, and why does it exist?"
description: "DAOS in plain English: a storage system built for supercomputers and AI, and why old file systems can't keep up with today's hardware."
date: 2026-10-31
series: "DAOS from Zero"
part: 1
tags: [daos, storage, hpc, beginners]
---

*Part 1 of 11 in **DAOS from Zero**, a beginner's walk through the DAOS storage system and its source code (version 2.8.0). No storage background needed.*

Imagine 10,000 computers all trying to save their work at the same moment. With a traditional storage system, they all end up waiting in one queue. DAOS was built so that queue never forms.

> **TL;DR:** DAOS is free, open-source software that turns many storage servers into one very fast, shared place to keep data.

## What the name means

**DAOS** stands for **D**istributed **A**synchronous **O**bject **S**torage:

- **Distributed:** it is spread over many machines.
- **Asynchronous:** your program can ask for something and keep working while it happens.
- **Object storage:** data is kept as labelled items, not as a tree of files and folders.

The pitch: **supercomputers and AI jobs should never have to wait on storage.**

DAOS is built for **modern fast hardware** (fast memory, fast SSDs, fast networks), not for old spinning disks. The code lives at [github.com/daos-stack/daos](https://github.com/daos-stack/daos).

## One picture to keep in your head: a robot warehouse

This whole series uses one analogy. Picture a giant warehouse run by robots:

| In the warehouse... | ...in DAOS it's called |
|---|---|
| A building | a **server** (one storage computer) |
| A robot aisle with its own robot and shelves | a **target** |
| A storage unit you rent, spread over many aisles | a **pool** |
| A labelled set of boxes in your unit | a **container** |
| A barcoded filing cabinet | an **object** |

We'll add more rows (floors, the office, date stamps) when we need them.

A normal file system is like an old library with **one librarian** who stamps every book in and out, so a queue forms. DAOS removes the librarian. Each robot aisle works on its own, so thousands of shoppers can drop off and pick up at the same time.

## Why DAOS exists

Old storage was designed around slow disks. Now that the hardware is fast, the old *software* is the slow part. Every unusual design choice in DAOS (no locks, no lookups, no operating system in the way) comes from this one idea.

### The problem with traditional storage

- **Traditional parallel file systems** (Lustre, for example) spread files across many disks. But dedicated **metadata servers** still track every file's name, size, owner and timestamps.
  - *A big library with many shelves and one front desk.*
- They follow **POSIX**, the standard rules for files and folders (open, read, write, permissions).
  - Keeping those rules exact across 10,000 machines takes a lot of **locking** (making everyone else wait while one person edits, like the "occupied" sign on a toilet door) and central bookkeeping.
- Every request passes through the **operating system kernel** (the core of Linux, which acts as a gatekeeper for hardware), and each pass costs time.

### What changed

New hardware answers in **microseconds** (millionths of a second), not milliseconds:

- **SCM / persistent memory:** memory that keeps its data when the power goes off.
- **NVMe SSDs:** very fast flash drives.
- **RDMA networks:** one machine copies data straight into another machine's memory.

So locks, kernel calls and central bookkeeping became the slowest part of the system.

### What DAOS does differently

| Old way | DAOS way |
|---|---|
| Every request queues at the kernel | **Skips the gatekeeper.** DAOS talks to the network card and SSDs directly from a normal program ("user space", also called "OS bypass"). |
| Files and folders | **Key-value objects** (Part 3) |
| Overwrites data in place | **Never overwrites.** Every write is a new, date-stamped version. |
| Locks everywhere | **No locks.** Conflicts are caught using version stamps, and you simply retry. |
| One metadata server | **Locations are computed by maths,** so there's nothing to look up. |
| Relies on another tool for safety | **Built in:** spare copies, automatic repair, checksums (fingerprints that catch corrupted data) and snapshots (saved versions you can go back to). |

The project's own architecture overview is in [`docs/overview/architecture.md`](https://github.com/daos-stack/daos/blob/v2.8.0/docs/overview/architecture.md) if you want the official version.

### Who uses it

- **HPC** (High-Performance Computing): huge simulations that save "checkpoints" from thousands of processes at once.
- **AI training:** reading millions of small samples, fast.
- **Big-data analytics.**
- Apps that still need normal files get a **file-system layer** on top (Part 10).

> **Remember:** DAOS is a warehouse full of independent robot aisles, with no single front desk to queue at. It exists because the hardware got fast and the old software didn't.

## Next up

In **Part 2** we meet the players: your app, the client helper, the server programs, and the split between the "management office" and the "conveyor belts".

---

**DAOS from Zero** · Part 1 of 11 · [Series index](index.md) · [Glossary](glossary.md) · Next: [Who's who in a DAOS system →](02-whos-who.md)
