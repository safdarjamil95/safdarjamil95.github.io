---
title: "Who's who in a DAOS system"
description: "Clients, agents, servers, engines and targets: the programs that make up DAOS, and why management and data never share a road."
date: 2026-10-31
series: "DAOS from Zero"
part: 2
tags: [daos, storage, architecture, beginners]
---

*Part 2 of 11 in **DAOS from Zero**. New here? We explain DAOS as a giant robot warehouse: storage servers are buildings, each **target** is a robot aisle with its own robot and shelves, and there's no front desk to queue at. [Part 1](01-what-is-daos.md) has the full picture. Stuck on a word? See the [glossary](glossary.md).*

When something goes wrong in DAOS, the first question is: *which program is it?* This post gives you the cast list, so you know where to look.

> **TL;DR:** Apps on **client** machines talk to **engines** on **server** machines. A separate **control plane** manages everything but never carries your data.

## The players

| Player | Plain English | Warehouse analogy |
|---|---|---|
| **Your app** | The program that wants to store data | A shopper |
| **libdaos** | The library your app links to | Your phone line to the loading dock |
| **daos_agent** | Small trusted helper on each client machine | Your own badge kiosk: it vouches for who you are and hands you the warehouse map. Every client machine has its own, so nobody queues. |
| **daos_server** | Manager program on each storage machine | The building supervisor |
| **daos_engine** | The process that actually stores data | One warehouse floor |
| **Target** | A slice of an engine with its own CPU core, memory and SSD share | One robot aisle |
| **Rank** | The engine's unique number | The floor number |
| **dmg** | Admin command-line tool | The head office's phone |
| **daos** | User command-line tool | A self-service kiosk |

A **CPU core** is one of a processor chip's independent "brains". Giving each target its own core means aisles never fight over a robot.

The "office" programs (`daos_agent`, `daos_server`, `dmg`, `daos`) are written in **Go**. The "data movers" (`libdaos`, `daos_engine`) are written in **C**. Part 4 explains why.

## Control plane vs data plane

This split is the most important idea in this post.

- **Control plane = the management office.** It sets things up, watches health, handles admin commands and checks IDs. Code: [`src/control`](https://github.com/daos-stack/daos/tree/v2.8.0/src/control) (Go).
- **Data plane = the conveyor belts and robots.** It stores and fetches your bytes as fast as it can. Code: [`src/engine`](https://github.com/daos-stack/daos/tree/v2.8.0/src/engine) and its neighbours (C).

*The office hires the robots, hands out keys and spots broken aisles, but it never touches a parcel. The conveyor belts move every parcel, and they never do paperwork.*

## The three "phone lines"

DAOS programs talk to each other in three different ways (described in [`src/README.md`](https://github.com/daos-stack/daos/blob/v2.8.0/src/README.md)):

1. **gRPC + TLS:** the office's **locked phone line with caller ID**. It works between machines, it's encrypted, and both sides prove who they are. Used by `dmg`, `daos_agent` and `daos_server`.
2. **dRPC:** the **intercom inside one building**. It only connects programs on the same machine, through a special local file called a Unix socket. Used between `daos_server` and the engine, and between `libdaos` and `daos_agent`.
3. **CaRT over RDMA:** the **conveyor belt**. One machine's memory is copied straight into another's, with no middleman. Only your actual data travels this way.

## The picture

![DAOS architecture: the app's data goes straight to daos_engine over CaRT and RDMA; management goes through daos_server over gRPC](images/architecture.svg)

Read it like this:

- The **thick yellow line** is the only road your data takes: from your app, through `libdaos`, straight into a target on the engine.
- The **dashed lines** carry management messages only, to `daos_server`.
- The **dotted lines** are the local intercom (dRPC) inside one machine.

## Why this matters when you read the code

- A bug about **starting servers, formatting disks or permissions** is probably in Go, under [`src/control`](https://github.com/daos-stack/daos/tree/v2.8.0/src/control).
- A bug about **reading or writing data** is probably in C, under [`src/engine`](https://github.com/daos-stack/daos/tree/v2.8.0/src/engine), [`src/object`](https://github.com/daos-stack/daos/tree/v2.8.0/src/object) or [`src/vos`](https://github.com/daos-stack/daos/tree/v2.8.0/src/vos).

> **Remember:** the office (control plane, Go) manages, and the conveyor (data plane, C) moves the data. They never swap jobs.

## Next up

In **Part 3** we open a storage unit and see how DAOS organizes the data inside it: pools, containers, objects, and two kinds of keys.

---

**DAOS from Zero** · Part 2 of 11 · [Series index](index.md) · [Glossary](glossary.md) · [← Previous](01-what-is-daos.md) · Next: [How DAOS organizes data →](03-how-daos-organizes-data.md)
