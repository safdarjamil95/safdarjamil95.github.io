export type SourceCode = { name: string; href: string };

export const researchCode = {
  dedupKV: { name: "DedupKV", href: "https://github.com/safdarjamil95/DedupKV" },
  f3Tree: { name: "F3-tree", href: "https://github.com/safdarjamil95/F3-tree" },
} satisfies Record<string, SourceCode>;

export const projects = [
  {
    title: "Deduplication-Enabled LSM-Tree Key-Value Store / DENKV",
    sourceCode: researchCode.dedupKV,
    problem:
      "LSM-tree key-value stores offer high write throughput but can suffer write amplification, space amplification, and costly duplicate value storage in data-intensive scientific workloads.",
    approach:
      "Designed DENKV and related deduplication mechanisms that preserve LSM-tree performance characteristics while introducing asynchronous partly inline deduplication during flush and key-value separation to reduce redundant storage.",
    keywords: ["LSM-tree", "RocksDB", "Deduplication", "Key-value separation", "YCSB", "Scientific data"],
    publications: [
      "DedupKV: A Space-Efficient and High-Performance Key-Value Store via Fine-Grained Deduplication",
      "DENKV: Addressing Design Trade-offs of Key-value Stores for Scientific Applications",
      "Exploring Data Deduplication in LSM Tree-based Key-Value Stores",
    ],
  },
  {
    title: "NUMA-Aware Persistent B+-Tree and Persistent R-Tree",
    sourceCode: researchCode.f3Tree,
    problem:
      "Persistent-memory indexing on manycore NUMA systems must balance scalability, consistency, locality, and read-side concurrency.",
    approach:
      "Developed NUMA-aware persistent index structures including F3-tree and MPR-tree, using future objects, durable linearizability, and lock-free read operations for scalable indexing.",
    keywords: ["Persistent memory", "NUMA", "B+-tree", "R-tree", "PMDK", "Durable linearizability"],
    publications: [
      "Scalable NUMA-aware Persistent B+-Tree for Non-Volatile Memory Devices",
      "Future-based Persistent Spatial Data Structure for NVM-based Manycore Machines",
      "Towards Scalable Manycore-aware Persistent B+-Tree for Efficient Indexing in Cloud Environment",
    ],
  },
  {
    title: "Heap Memory Object Placement on Hybrid DRAM/NVM Systems",
    problem:
      "Hybrid DRAM/NVM systems expose different latency, bandwidth, and energy characteristics, making object placement a systems-level optimization problem.",
    approach:
      "Modeled an ILP-based object placement planner, eMAP, and an energy-aware migration module, eMDyn, to place and move heap objects across DRAM and NVM under performance and energy constraints.",
    keywords: ["Hybrid memory", "DRAM", "NVM", "ILP", "Energy constraints", "Runtime migration"],
    publications: [
      "Optimizing Heap Memory Object Placement in the Hybrid Memory System with Energy Constraints",
      "ScaleML: Machine Learning based Heap Memory Object Scaling Prediction",
    ],
  },
];

export type Project = (typeof projects)[number];
