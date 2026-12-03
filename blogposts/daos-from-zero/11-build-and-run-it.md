---
title: "Build DAOS and run it yourself"
description: "Build DAOS from source, start a one-machine test system with fake hardware, run the tests, and follow a reading order through the code."
date: 2026-10-31
series: "DAOS from Zero"
part: 11
tags: [daos, tutorial, build, beginners]
---

*Part 11 of 11 in **DAOS from Zero**. New here? We explain DAOS as a giant robot warehouse: storage servers are buildings, each **target** is a robot aisle with its own robot and shelves, and there's no front desk to queue at. [Part 1](01-what-is-daos.md) has the full picture. Stuck on a word? See the [glossary](glossary.md).*

Reading code sticks much better once you've seen it run. This final post gets DAOS running on one machine and gives you a path through the code.

> **TL;DR:** use Linux, build with SCons, start a one-machine test system, run the tests, then read the code from the overview docs inward.

## First: you need Linux

- DAOS is **Linux-only**. On Windows or macOS, use a **Linux virtual machine** (a computer simulated inside yours) or **Docker** on a Linux host.
- Version 2.8 supports EL 9.6/9.7, SLES 15 SP6/SP7 and openSUSE Leap 15.6, on x86_64 only ([`docs/release/support_matrix.md`](https://github.com/daos-stack/daos/blob/v2.8.0/docs/release/support_matrix.md)).

## Build it

From [`docs/QSG/build_from_scratch.md`](https://github.com/daos-stack/daos/blob/v2.8.0/docs/QSG/build_from_scratch.md):

```bash
git clone --recurse-submodules https://github.com/daos-stack/daos.git   # get the code and its Raft submodule
cd daos && git checkout v2.8.0 && git submodule update --init           # pin to the version this series covers
sudo ./utils/scripts/install-el9.sh             # install the system packages DAOS needs
python3 -m venv venv && source venv/bin/activate   # a private Python sandbox
pip install -r requirements-build.txt          # the build tools
scons --jobs $(nproc) --config=force --build-deps=yes install   # build DAOS and its libraries (slow the first time)
source utils/sl/setup_local.sh                 # let your shell find the new programs
```

- The build guide still shows `install-el8.sh`. For 2.8, use `install-el9.sh`, or [`utils/scripts/install-leap15.sh`](https://github.com/daos-stack/daos/blob/v2.8.0/utils/scripts/install-leap15.sh) on SUSE.
- Output lands in `install/`.
- Build only one half with `scons client install` or `scons server install`.

## Run a one-machine test system

This setup uses fake hardware: ordinary memory pretends to be persistent memory, and a file pretends to be an SSD. The server steps come from [`docs/dev/development.md`](https://github.com/daos-stack/daos/blob/v2.8.0/docs/dev/development.md); the rest from [`docs/QSG/tour.md`](https://github.com/daos-stack/daos/blob/v2.8.0/docs/QSG/tour.md).

```bash
daos_server start -o utils/config/examples/daos_server_local.yml   # start the server with fake hardware
dmg -i storage format                          # format storage (-i = insecure, no certificates)
daos_agent &                                   # start the client helper (its config needs allow_insecure: true)
dmg pool create --size 10G Pool1               # create a storage unit
daos cont create --type POSIX Pool1 Cont1      # create a file-style container in it
dfuse --m=/tmp/daos_test1 --pool=Pool1 --cont=Cont1   # mount it as a normal folder
```

Now `/tmp/daos_test1` is a folder backed by DAOS. Try copying files into it.

- You need **hugepages**: big blocks of memory set aside in advance, because SPDK needs memory that never moves. See [`docs/admin/deployment.md`](https://github.com/daos-stack/daos/blob/v2.8.0/docs/admin/deployment.md). If DAOS complains about memory at startup, check this first.
- You may need to change `fabric_iface: eth0` in the config to match your network card.
- **Easier option:** Docker. See [`docs/QSG/docker.md`](https://github.com/daos-stack/daos/blob/v2.8.0/docs/QSG/docker.md) and set `LINUX_DISTRO=el9`.

## Run the tests

| What | How |
|---|---|
| C unit tests | [`utils/run_utest.py`](https://github.com/daos-stack/daos/blob/v2.8.0/utils/run_utest.py) |
| Go unit tests | [`src/control/run_go_tests.sh`](https://github.com/daos-stack/daos/blob/v2.8.0/src/control/run_go_tests.sh) |
| Single-machine smoke tests | [`utils/node_local_test.py`](https://github.com/daos-stack/daos/blob/v2.8.0/utils/node_local_test.py) |
| Client API test suite | `daos_test` (source: [`src/tests/suite/daos_test.c`](https://github.com/daos-stack/daos/blob/v2.8.0/src/tests/suite/daos_test.c)) |
| Multi-machine functional tests | [`src/tests/ftest/launch.py`](https://github.com/daos-stack/daos/blob/v2.8.0/src/tests/ftest/launch.py) |

## A reading order for the code

1. [`README.md`](https://github.com/daos-stack/daos/blob/v2.8.0/README.md), then [`docs/overview/architecture.md`](https://github.com/daos-stack/daos/blob/v2.8.0/docs/overview/architecture.md) and [`docs/overview/storage.md`](https://github.com/daos-stack/daos/blob/v2.8.0/docs/overview/storage.md)
2. [`src/README.md`](https://github.com/daos-stack/daos/blob/v2.8.0/src/README.md): the internals map and naming rules
3. [`src/include/daos_obj.h`](https://github.com/daos-stack/daos/blob/v2.8.0/src/include/daos_obj.h): the core API you'll see everywhere
4. [`src/client/api/README.md`](https://github.com/daos-stack/daos/blob/v2.8.0/src/client/api/README.md), then [`src/client/dfs/README.md`](https://github.com/daos-stack/daos/blob/v2.8.0/src/client/dfs/README.md)
5. [`src/engine/README.md`](https://github.com/daos-stack/daos/blob/v2.8.0/src/engine/README.md), then the top comment of [`src/engine/srv.c`](https://github.com/daos-stack/daos/blob/v2.8.0/src/engine/srv.c)
6. [`src/object/README.md`](https://github.com/daos-stack/daos/blob/v2.8.0/src/object/README.md), then [`src/placement/README.md`](https://github.com/daos-stack/daos/blob/v2.8.0/src/placement/README.md)
7. [`src/vos/README.md`](https://github.com/daos-stack/daos/blob/v2.8.0/src/vos/README.md): long, but the heart of the system
8. [`src/bio/README.md`](https://github.com/daos-stack/daos/blob/v2.8.0/src/bio/README.md) and [`src/vea/README.md`](https://github.com/daos-stack/daos/blob/v2.8.0/src/vea/README.md)
9. [`src/rsvc/README.md`](https://github.com/daos-stack/daos/blob/v2.8.0/src/rsvc/README.md), [`src/rdb/README.md`](https://github.com/daos-stack/daos/blob/v2.8.0/src/rdb/README.md), then [`src/pool/README.md`](https://github.com/daos-stack/daos/blob/v2.8.0/src/pool/README.md)
10. [`docs/overview/transaction.md`](https://github.com/daos-stack/daos/blob/v2.8.0/docs/overview/transaction.md), [`docs/overview/fault.md`](https://github.com/daos-stack/daos/blob/v2.8.0/docs/overview/fault.md), then [`src/rebuild/README.md`](https://github.com/daos-stack/daos/blob/v2.8.0/src/rebuild/README.md)
11. [`src/control/README.md`](https://github.com/daos-stack/daos/blob/v2.8.0/src/control/README.md), then [`src/control/server/README.md`](https://github.com/daos-stack/daos/blob/v2.8.0/src/control/server/README.md)
12. Finally, trace [Part 5](05-life-of-a-write.md) yourself, starting at [`src/client/dfuse/ops/write.c`](https://github.com/daos-stack/daos/blob/v2.8.0/src/client/dfuse/ops/write.c)

## When the docs don't match

A few of the project's own docs lag behind 2.8:

- [`docs/QSG/build_from_scratch.md`](https://github.com/daos-stack/daos/blob/v2.8.0/docs/QSG/build_from_scratch.md) shows `install-el8.sh`; 2.8 supports EL 9 only.
- [`docs/QSG/docker.md`](https://github.com/daos-stack/daos/blob/v2.8.0/docs/QSG/docker.md) still defaults to `el8`; set `LINUX_DISTRO=el9`.
- Some READMEs mention `access_points`. In 2.8 that setting is called `mgmt_svc_replicas`.
- [`docs/release/release_notes.md`](https://github.com/daos-stack/daos/blob/v2.8.0/docs/release/release_notes.md) is a placeholder. The real 2.8 details are in [`docs/release/support_matrix.md`](https://github.com/daos-stack/daos/blob/v2.8.0/docs/release/support_matrix.md).

> **Remember:** use Linux, build with SCons, start the one-machine setup, run the tests, and read from the overview docs inward.

## That's the series

You've gone from "what is DAOS?" to tracing a write through the code. If you'd like a single page to come back to, the [glossary](glossary.md) has every term from the series in one place.

---

**DAOS from Zero** · Part 11 of 11 · [Series index](index.md) · [Glossary](glossary.md) · [← Previous](10-daos-like-normal-files.md)
