---
title: "A guided tour of the DAOS codebase"
description: "Which folders matter, which to skip, why DAOS uses C, Go and Python, and the outside libraries it is built on."
date: 2026-10-31
series: "DAOS from Zero"
part: 4
tags: [daos, codebase, c, go, beginners]
---

*Part 4 of 11 in **DAOS from Zero**. New here? We explain DAOS as a giant robot warehouse: storage servers are buildings, each **target** is a robot aisle with its own robot and shelves, and there's no front desk to queue at. [Part 1](01-what-is-daos.md) has the full picture. Stuck on a word? See the [glossary](glossary.md).*

The DAOS repository has thousands of files. You need about six folders to get started. Here's the map.

> **TL;DR:** C does the fast work, Go runs the office, Python tests things, and SCons builds it all.

## Top-level folders

| Folder / file | What it is | Analogy |
|---|---|---|
| [`src/`](https://github.com/daos-stack/daos/tree/v2.8.0/src) | All product code | The warehouse itself |
| [`site_scons/`](https://github.com/daos-stack/daos/tree/v2.8.0/site_scons) | Python plug-ins for the build tool | The construction crew's custom tools |
| [`utils/`](https://github.com/daos-stack/daos/tree/v2.8.0/utils) | Configs, scripts, Docker, packaging, test runners | The tool shed |
| [`deps/`](https://github.com/daos-stack/daos/tree/v2.8.0/deps) | Patches for outside libraries | Modifications to bought-in equipment |
| [`docs/`](https://github.com/daos-stack/daos/tree/v2.8.0/docs) | User, admin and developer docs | The library |
| [`ci/`](https://github.com/daos-stack/daos/tree/v2.8.0/ci) + [`Jenkinsfile`](https://github.com/daos-stack/daos/blob/v2.8.0/Jenkinsfile) | Automated tests that run on every change | Safety inspectors |
| [`SConstruct`](https://github.com/daos-stack/daos/blob/v2.8.0/SConstruct) | Where the build starts | The blueprint's cover page |
| [`VERSION`](https://github.com/daos-stack/daos/blob/v2.8.0/VERSION) | The release number (`2.8.0`) | The edition stamp |

## The 6 folders to learn first

| Folder | What it is |
|---|---|
| [`src/client`](https://github.com/daos-stack/daos/tree/v2.8.0/src/client) | What apps link to: libdaos, the file layer, Python bindings |
| [`src/control`](https://github.com/daos-stack/daos/tree/v2.8.0/src/control) | All the Go "office" code |
| [`src/engine`](https://github.com/daos-stack/daos/tree/v2.8.0/src/engine) | The server process that stores data |
| [`src/object`](https://github.com/daos-stack/daos/tree/v2.8.0/src/object) | Reading and writing objects |
| [`src/placement`](https://github.com/daos-stack/daos/tree/v2.8.0/src/placement) | The "where does it live" formula |
| [`src/vos`](https://github.com/daos-stack/daos/tree/v2.8.0/src/vos) | Each aisle's versioned ledger |

## Everything else (skim now, come back later)

| Folder | What it is | Analogy |
|---|---|---|
| [`src/gurt`](https://github.com/daos-stack/daos/tree/v2.8.0/src/gurt) | Basic toolbox: logging, hash tables, clocks, metrics | Shared supply closet |
| [`src/cart`](https://github.com/daos-stack/daos/tree/v2.8.0/src/cart) | Fast network messaging between machines | The conveyor network |
| [`src/common`](https://github.com/daos-stack/daos/tree/v2.8.0/src/common) | Shared helpers: checksums, B-trees, memory layer, task engine | Common tools |
| [`src/vea`](https://github.com/daos-stack/daos/tree/v2.8.0/src/vea) | Free-space allocator for SSDs | The shelf planner |
| [`src/bio`](https://github.com/daos-stack/daos/tree/v2.8.0/src/bio) | Talks to NVMe SSDs directly | The forklift crew |
| [`src/pool`](https://github.com/daos-stack/daos/tree/v2.8.0/src/pool), [`src/container`](https://github.com/daos-stack/daos/tree/v2.8.0/src/container) | Pool and container services | Unit and box-set records |
| [`src/rdb`](https://github.com/daos-stack/daos/tree/v2.8.0/src/rdb), [`src/rsvc`](https://github.com/daos-stack/daos/tree/v2.8.0/src/rsvc) | Replicated database on Raft | Clerks who keep identical ledgers |
| [`src/dtx`](https://github.com/daos-stack/daos/tree/v2.8.0/src/dtx) | Distributed transactions | "All copies sign, or none" |
| [`src/rebuild`](https://github.com/daos-stack/daos/tree/v2.8.0/src/rebuild) | Self-healing after failures | Restocking after an aisle fire |
| [`src/chk`](https://github.com/daos-stack/daos/tree/v2.8.0/src/chk) | Disaster-recovery checker | Auditors after a disaster |
| [`src/mgmt`](https://github.com/daos-stack/daos/tree/v2.8.0/src/mgmt) | Engine side of management | The floor's superintendent |
| [`src/security`](https://github.com/daos-stack/daos/tree/v2.8.0/src/security) | Access-control checks | Door badge readers |
| [`src/pipeline`](https://github.com/daos-stack/daos/tree/v2.8.0/src/pipeline) | Experimental server-side filtering | "Count the red boxes and tell me" |
| [`src/proto`](https://github.com/daos-stack/daos/tree/v2.8.0/src/proto) | Message formats shared by Go and C | Standard order forms |
| [`src/include`](https://github.com/daos-stack/daos/tree/v2.8.0/src/include) | Header files (the list of available functions) | The catalogue of parts |
| [`src/utils`](https://github.com/daos-stack/daos/tree/v2.8.0/src/utils) | C tools such as `ddb`, `dlck`, `self_test`, `daos_metrics` | Maintenance tools |
| [`src/tests`](https://github.com/daos-stack/daos/tree/v2.8.0/src/tests) | C tests, plus Python functional tests in [`src/tests/ftest`](https://github.com/daos-stack/daos/tree/v2.8.0/src/tests/ftest) | Quality control |

**Inside [`src/include`](https://github.com/daos-stack/daos/tree/v2.8.0/src/include):** files named `daos_*.h` are the public API that apps use. `daos/` holds internal and client-side helpers, and `daos_srv/` holds server-only ones.

**Naming tip** (from [`src/README.md`](https://github.com/daos-stack/daos/blob/v2.8.0/src/README.md)): functions starting with `dc_` run on the **client**. Functions starting with `ds_` run on the **server**.

## Languages, and why

| Language | Used for | Why |
|---|---|---|
| **C** | Data path (engine, client) | Every microsecond counts, and it needs direct hardware access |
| **Go** | Control plane | Safe, and good at networking and command-line tools |
| **Python** | Build (SCons), tests, pydaos | Easy scripting |
| **Java** | Hadoop/Spark access | Fits those big-data tools |
| **Protobuf** | Message formats | So Go and C can read the same forms |

Roughly: about 1,000 C files and about 700 Go files (not counting third-party Go code in [`src/control/vendor`](https://github.com/daos-stack/daos/tree/v2.8.0/src/control/vendor)). C and Go are where the real work is.

## The outside libraries DAOS is built on

Exact versions are pinned in [`utils/build.config`](https://github.com/daos-stack/daos/blob/v2.8.0/utils/build.config).

| Library | What it does | Analogy |
|---|---|---|
| **Mercury** | Turns "call a function on another machine" into network messages | The conveyor's order-slip system |
| **libfabric (OFI)** | Drivers for fast networks (TCP, InfiniBand, Slingshot) | The belt tracks |
| **UCX** | An alternative network driver layer (often used with NVIDIA InfiniBand) | A second set of tracks |
| **Argobots** | Very lightweight "mini-threads" | One robot juggling 50 small jobs |
| **PMDK** | Safe storage on memory that survives power-off | A ledger written in ink |
| **SPDK** | Talks to NVMe SSDs directly, skipping the kernel | A private express lane to the shelves |
| **ISA-L** | Fast maths for checksums and erasure coding | A built-in calculator |
| **protobuf-c** | C reader for the shared message forms | Form reader |
| **fused** | DAOS's copy of FUSE, which lets a program pretend to be a folder | A disguise |
| **Raft** | Lets several machines agree on one answer even if some crash | The clerks' voting rulebook |

Raft is included as a git submodule in [`src/rdb/raft`](https://github.com/daos-stack/daos/tree/v2.8.0/src/rdb/raft). After switching versions, run `git submodule update`, or Raft will be the wrong version.

> **Remember:** C for speed, Go for management, Python for tests. [`utils/build.config`](https://github.com/daos-stack/daos/blob/v2.8.0/utils/build.config) pins every ingredient.

## Next up

In **Part 5** we follow one photo from the moment an app saves it to the moment it lands on an SSD, naming the real functions along the way.

---

**DAOS from Zero** · Part 4 of 11 · [Series index](index.md) · [Glossary](glossary.md) · [← Previous](03-how-daos-organizes-data.md) · Next: [The life of a write →](05-life-of-a-write.md)
