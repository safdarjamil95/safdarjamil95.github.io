---
title: "How DAOS organizes data, from pools down to values"
description: "Pool, container, object, dkey, akey, value and epoch: the seven words that make up DAOS's data model, explained with a photo-app example."
date: 2026-10-31
series: "DAOS from Zero"
part: 3
tags: [daos, storage, data-model, beginners]
---

*Part 3 of 11 in **DAOS from Zero**. New here? We explain DAOS as a giant robot warehouse: storage servers are buildings, each **target** is a robot aisle with its own robot and shelves, and there's no front desk to queue at. [Part 1](01-what-is-daos.md) has the full picture. Stuck on a word? See the [glossary](glossary.md).*

If you learn only one thing about DAOS, learn this post. These words show up in almost every function in the codebase.

> **TL;DR:** DAOS stores data like nested labels: pool → container → object → dkey → akey → value. Nothing is overwritten; every change gets a date stamp called an **epoch**.

## The ladder

![Nested boxes: System contains Pool, which contains Container, then Object, dkey, akey, and finally the Value](images/data-ladder.svg)

| Level | Plain English | Warehouse analogy | Photo-app example |
|---|---|---|---|
| **System** | The whole DAOS install | The warehouse company | cluster `prod` |
| **Pool** | Reserved space spread over many targets | Your rented storage unit | `photos-pool`, 10 TB |
| **Container** | A dataset inside a pool | A labelled box set | `user-photos` |
| **Object** | One item, named by a 128-bit ID | A barcoded filing cabinet | One user's album |
| **dkey** (distribution key) | First-level key; decides which target holds the data | A drawer | `album=2024-paris` |
| **akey** (attribute key) | Second-level key inside a dkey | A folder in the drawer | `photo_001`, `caption` |
| **Value** | The bytes | The pages in the folder | JPEG bytes, "Eiffel Tower!" |

## The key rules

- **Everything under one dkey stays together.** It lands on the same target, or on the same small group of targets when the object is protected by copies. Data that is used together stays together.
- **Objects carry no owner, size or timestamp.** There's just an ID and a "recipe" for how they are spread and protected (see [`docs/overview/storage.md`](https://github.com/daos-stack/daos/blob/v2.8.0/docs/overview/storage.md)).
- **The object ID itself says where the object lives.** Nobody keeps a lookup table. (Part 8 shows how.)
- A value comes in one of two kinds (defined in [`src/include/daos_obj.h`](https://github.com/daos-stack/daos/blob/v2.8.0/src/include/daos_obj.h)):
  - **Single value:** replaced whole, like a sticky note (`DAOS_IOD_SINGLE`).
  - **Array:** a row of numbered records you can read or write piece by piece, like a row of lockers (`DAOS_IOD_ARRAY`).

## Versions: epochs

- Every write gets an **epoch**: a date stamp.
  - Problem: no two computers' clocks agree exactly.
  - Fix: DAOS uses a **Hybrid Logical Clock**: real time plus a tie-breaker counter, so every machine puts the stamps in the same order. (It's a 64-bit number, made in [`src/gurt/hlc.c`](https://github.com/daos-stack/daos/blob/v2.8.0/src/gurt/hlc.c).)
- Old versions are **kept, not overwritten.**
  - *Like Google Docs version history: "show me the album as of last Tuesday."*
- A **snapshot** is a bookmark on an epoch that cleanup must not delete.
- **Aggregation** is a background cleanup that merges old versions nobody can see any more.

The official deep dive is [`docs/overview/transaction.md`](https://github.com/daos-stack/daos/blob/v2.8.0/docs/overview/transaction.md).

## The photo app, step by step

1. The admin creates the pool `photos-pool`.
2. The app creates the container `user-photos` (type POSIX, so it can look like a folder).
3. Alice's album is an object with a long ID number. Think of it as the cabinet's barcode. (128-bit just means "a very long number, so IDs never run out".)
4. The dkey `2024-paris` sends all her Paris photos to the same place.
5. The akey `photo_001` holds an **array** of JPEG bytes. The akey `caption` holds a **single value**.
6. She edits the caption. That creates a new version at a new epoch. The old caption still exists until cleanup.

> **Remember:** pool = your rented unit → container = a box set → object = a barcoded filing cabinet → dkey = a drawer (the drawer decides the aisle) → akey = a folder → value = the pages. Every page carries a date stamp (epoch).

## Next up

In **Part 4** we stop talking about warehouses and open the actual code: which folders matter, which languages are used, and why.

---

**DAOS from Zero** · Part 3 of 11 · [Series index](index.md) · [Glossary](glossary.md) · [← Previous](02-whos-who.md) · Next: [A guided tour of the codebase →](04-tour-of-the-codebase.md)
