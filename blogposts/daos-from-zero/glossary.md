---
title: "DAOS from Zero: glossary"
description: "Every term from the DAOS from Zero series, explained in one plain line each."
date: 2026-10-31
series: "DAOS from Zero"
tags: [daos, glossary]
---

*The companion reference for **DAOS from Zero**, a beginner's walk through the DAOS storage system (version 2.8.0). Start the series at [Part 1](01-what-is-daos.md).*

**The 12 words you really need:** pool, container, object, dkey, akey, epoch, target, engine, client, control plane, data plane, RDMA. Everything else is here for when you meet it.

| Term | One plain line |
|---|---|
| **ACL** | Access Control List: the guest list of who may do what to a pool or container |
| **Aggregation** | Background job that merges old versions to free space |
| **akey** | Attribute key: the second-level key under a dkey (a folder in the drawer) |
| **Argobots / ABT** | Library of lightweight user-level threads |
| **Array (value)** | A value made of fixed-size records you can read or write in ranges |
| **Async (asynchronous)** | "Start this and tell me when it's done", so the program can keep working |
| **AUTH_SYS** | A standard Unix-style identity (user + groups, borrowed from NFS); in DAOS the agent fills it in and signs it |
| **B+tree** | A sorted lookup structure (like a phone book) used for whole values |
| **BIO** | Blob I/O: the module that talks to NVMe SSDs via SPDK |
| **Blob** | A big chunk of SSD space carved out for one pool on one target |
| **Bulk transfer** | Moving large data directly between machines' memory (RDMA) |
| **CaRT** | DAOS's messaging system: sends "run this" requests, moves big data directly, and broadcasts to many servers at once |
| **Certificate** | A digital ID card a program shows to prove who it is |
| **Checker (CR)** | Offline tool that repairs pool and container metadata after disasters |
| **Checkpoint** | Saving in-RAM metadata to SSD so the log can be trimmed |
| **Checksum** | A fingerprint of data used to detect corruption |
| **Client** | A compute machine running apps that use DAOS |
| **Consensus** | Several machines agreeing on one answer even if some crash |
| **Container** | A dataset inside a pool, with its own objects and snapshots |
| **Control plane** | Management side (Go): setup, membership, admin, security |
| **CoS** | Commit-on-Share: a to-do list of copy-updates that are agreed but not yet stamped final |
| **Core (CPU core)** | One of a processor chip's independent "brains" |
| **daos (CLI)** | User command-line tool for pools, containers and files |
| **daos_agent** | Trusted helper on each client: gives server addresses and signs identity |
| **daos_engine** | The C server process that stores data |
| **daos_server** | The Go manager process on each storage machine |
| **Data plane** | The fast data-moving side (C engines and client library) |
| **DAV** | DAOS's memory allocator used for MD-on-SSD |
| **DFS** | DAOS File System: files and folders on top of objects |
| **dfuse** | Mounts a DAOS container as a normal Linux folder |
| **Dictate** | Checker last resort: declare one surviving copy of pool records "the truth" |
| **dkey** | Distribution key: the first-level key (a drawer), decides which target (or target group) holds the data |
| **dmg** | Admin command-line tool |
| **DMA buffer** | Memory both the network card and SSD can access directly |
| **Docker** | A tool for running software in a sealed, ready-made Linux box (a container image) |
| **DOWN / DOWNOUT / UPIN** | Target states: up and in use / broken, being repaired / broken, repair finished |
| **dRPC** | The intercom: local RPC over a Unix socket on one machine |
| **DTX** | DAOS distributed transaction: all copies or none |
| **EC (erasure coding)** | Data pieces plus parity pieces; lost pieces can be recomputed |
| **Engine** | One DAOS server process (a warehouse floor), usually one per CPU socket |
| **Epoch** | The date stamp (a 64-bit version number) on every write |
| **EV-tree** | Index for array data by byte range and epoch |
| **Event / Event Queue (EQ)** | Ways to run calls in the background and collect results |
| **Exclude** | Marking a target as dead in the pool map |
| **Fault domain** | Hardware that can fail together (a node, a rack) |
| **FUSE** | Linux feature letting a normal program act as a filesystem |
| **fused** | DAOS's own copy of the FUSE library, used to build dfuse |
| **GC** | Garbage collection: freeing deleted items gradually |
| **Gossip** | Machines passing health news to a few random peers, which pass it on |
| **gRPC** | The office's locked phone line: network RPC used by the control plane |
| **GURT** | DAOS's shared utility library (logs, hashes, clocks, metrics) |
| **Handle** | The ticket an app holds while a pool or container is open |
| **Hash** | Turning a name into a number, like turning a name into a locker number |
| **Hex** | A way of writing numbers with digits 0–9 and a–f, often starting `0x` |
| **HLC** | Hybrid Logical Clock: real time plus a counter, so machines agree on order |
| **HPC** | High-Performance Computing (supercomputers) |
| **Hugepages** | Big blocks of memory the OS sets aside in advance; SPDK needs them |
| **ilog** | Incarnation log: when an object or key existed |
| **Interception library** | `libioil`/`libpil4dfs`: hijack file calls to skip dfuse |
| **ISA-L / ISA-L crypto** | Intel libraries for fast checksums, erasure coding, compression and hashing on the CPU |
| **IV** | Incast Variable: a value pushed to every engine through a phone tree |
| **Jump consistent hash** | Formula that spreads keys evenly with little reshuffling when you add aisles |
| **Kernel** | The core of the operating system; the gatekeeper for hardware |
| **KiB / MiB / TB** | About a thousand / a million / a trillion bytes |
| **Leader** | The one replica in charge (for Raft or for a DTX) |
| **libdaos** | The main C client library |
| **libfabric (OFI)** | Driver layer for high-speed networks |
| **Locking** | Making everyone else wait while one party edits |
| **MD-on-SSD** | Running with metadata in RAM, protected by a log on SSD |
| **Mercury** | RPC library CaRT is built on |
| **Module** | A plug-in service (pool, obj...) loaded by the engine |
| **MS (Management Service)** | Replicated Go service holding system membership (the head office's records team) |
| **MVCC** | Multi-Version Concurrency Control: versions instead of locks |
| **NVMe** | Very fast SSDs that plug straight into the computer's main circuit board slot (PCIe) |
| **Object** | Data item in a container (a barcoded filing cabinet), named by a 128-bit ID |
| **Object class** | Recipe for sharding and protection (S1, RP_3G1, EC_4P2G1) |
| **Offset** | Position in a file, counted in bytes from the start |
| **OID** | Object ID: 128 bits, 96 of them yours |
| **Optane** | Intel's discontinued persistent-memory product that DAOS was first designed around |
| **OS bypass** | Talking to hardware directly from a normal program, skipping the kernel |
| **Paging** | Keeping only in-use data in RAM and loading the rest from SSD on demand |
| **Parity** | Extra computed data used to rebuild lost pieces |
| **PCIe** | The fast slot on a computer's main board that SSDs and network cards plug into |
| **Pipeline** | Experimental server-side filtering and aggregation |
| **Placement** | Computing where an object lives from its ID and the pool map |
| **PMDK** | Library for crash-safe structures in persistent memory |
| **Pool** | Reserved storage spread over many targets (your rented unit) |
| **Pool map** | Versioned tree of targets and their health |
| **Pool service (PS)** | Raft-replicated service holding pool and container metadata |
| **POSIX** | The standard file and folder rules |
| **Protobuf** | Compact message format shared by Go and C |
| **Punch** | DAOS's delete: a "deleted at epoch E" marker |
| **Raft** | Consensus protocol: leader plus majority agreement |
| **Rank** | An engine's unique number in the system |
| **RAS event** | A reliability alert (engine died, disk faulty) |
| **RDB** | Replicated database on Raft |
| **RDMA** | Remote Direct Memory Access: memory-to-memory network copy |
| **rd_fac (RF)** | Redundancy factor: how many failures data must survive |
| **Rebuild** | Re-creating lost copies after a failure |
| **Redundancy group** | The set of shards (copies or data+parity pieces) that protect each other |
| **Reintegrate / Drain / Extend** | Bring a target back / empty it on purpose / add new ones |
| **Replica** | A full copy of data (or of a service) |
| **RPC** | Remote Procedure Call: asking another machine to run a function |
| **rsvc** | Framework for replicated services |
| **SCM / PMem** | Storage-class (persistent) memory: fast and survives power loss |
| **SCons** | The Python-based build tool DAOS uses |
| **Scheduler** | Engine logic choosing which mini-thread runs next |
| **Shard** | One piece of an object on one target |
| **Single value** | A value stored and replaced whole |
| **SMD** | Per-server metadata: which SSD and blob belongs to which target |
| **Snapshot** | A bookmarked epoch that cleanup won't delete |
| **SPDK** | Library for driving NVMe SSDs from user space |
| **Superblock** | Small file telling an engine its system and rank |
| **svc_rf** | Service redundancy factor: how many pool-service copies may fail (copies = 2 × svc_rf + 1) |
| **SWIM** | Gossip protocol for detecting dead engines |
| **System** | One whole DAOS installation |
| **Target** | A slice of an engine (a robot aisle) with its own core, memory and SSD share |
| **Tech preview** | A feature you can try, but not yet for production |
| **TLS** | Encryption plus certificates for network connections |
| **Tree** | A sorted lookup structure that finds things fast, like a phone book |
| **TRIM** | Telling an SSD that a block of space is free again |
| **TSE** | Task scheduler engine: client calls as dependent tasks |
| **UCX** | An alternative network driver layer, often used with InfiniBand |
| **ULT** | User-level thread (Argobots), cheap to switch |
| **Unix socket** | A special local file two programs on the same machine use to talk |
| **UNS** | Unified Namespace: a folder "signpost" pointing to a container |
| **User space** | Normal programs, outside the kernel |
| **UUID** | A long unique ID, like a serial number |
| **VEA** | Versioned Extent Allocator: hands out SSD blocks |
| **VM** | Virtual machine: a computer simulated inside another computer |
| **VMD** | Intel hardware that lets you light up a drive's LED and swap SSDs without powering down |
| **VOS** | Versioning Object Store: each target's local database |
| **WAL** | Write-ahead log: changes logged before they count |
| **Xstream** | One worker (OS thread) glued to one CPU core |

---

**DAOS from Zero** · [Series index](index.md) · [Start at Part 1 →](01-what-is-daos.md)
