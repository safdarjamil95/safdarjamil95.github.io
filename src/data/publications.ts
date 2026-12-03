import { researchCode, type SourceCode } from "./projects";

export type Publication = {
  year: number;
  venue: string;
  title: string;
  authors: string;
  link?: string;
  sourceCode?: SourceCode;
  status?: "Accepted";
  firstAuthor?: boolean;
};

export const publications: Publication[] = [
  {
    year: 2027,
    venue: "IEEE ICDE",
    title: "DiaLSM: Towards Write-Stall-Free Performance via Shard-based LSM-tree",
    authors: "Hongsu Byun, Safdar Jamil, Honghyeon Yoo, Sungyong Park, Myungcheol Lee, Xubin He, Zhichao Cao, Youngjae Kim",
    link: "https://arxiv.org/abs/2609.14370",
    status: "Accepted",
  },
  {
    year: 2025,
    venue: "ACM ICS",
    title: "DedupKV: A Space-Efficient and High-Performance Key-Value Store via Fine-Grained Deduplication",
    authors: "Safdar Jamil, Awais Khan, Xubin He, Youngjae Kim",
    link: "https://dblp.org/rec/conf/ics/Jamil0H025",
    sourceCode: researchCode.dedupKV,
    firstAuthor: true,
  },
  {
    year: 2025,
    venue: "IEEE Access",
    title: "Leveraging Pre-Built Catalogs and Object-Level Scheduling to Eliminate I/O Bottlenecks",
    authors:
      "Seoyeong Lee, Junghwan Park, Yoo-Chan Kim, Safdar Jamil, Awais Khan, Seung Woo Son, Jae-Kook Lee, So-Sik Ahn, Taeyoung Hong, Youngjae Kim",
    link: "https://ieeexplore.ieee.org/document/10935346",
  },
  {
    year: 2025,
    venue: "IEEE IPDPS",
    title: "KVAccel: A Novel Write Accelerator for LSM-Tree-Based KV Stores with Host-SSD Collaboration",
    authors:
      "KiHwan Kim, Hyunsung Chung, Seonghoon Ahn, Junhyeok Park, Safdar Jamil, Hongsu Byun, Myungcheol Lee, Jinchun Choi, Youngjae Kim",
    link: "https://arxiv.org/abs/2410.21760",
  },
  {
    year: 2024,
    venue: "IEEE Access",
    title: "Efficient Data Placement in Deduplication Enabled ZenFS via CRC-Based Prediction",
    authors: "Safdar Jamil, Joseph Ro, Joo-Young Hwang, Youngjae Kim",
    link: "https://dblp.org/rec/journals/access/JamilRHK24",
    firstAuthor: true,
  },
  {
    year: 2024,
    venue: "IEEE MASCOTS",
    title: "Towards A Unified Garbage Collection Strategy in ZNS Key-Value Store File Systems Using Same-Victim GC",
    authors:
      "Hamin Hwangbo, Joseph Ro, Sungjin Byeon, Safdar Jamil, Junyoung Han, Jooyoung Hwang, Youngjae Kim",
    link: "https://ieeexplore.ieee.org/document/10786550",
  },
  {
    year: 2023,
    venue: "ACM TECS",
    title: "An Analytical Model-based Capacity Planning Approach for Building CSD-based Storage Systems",
    authors:
      "Hongsu Byun, Safdar Jamil, Jungwook Han, Sungyong Park, Myungcheol Lee, Changsoo Kim, Beongjun Choi, Youngjae Kim",
    link: "https://dblp.org/rec/journals/tecs/ByunJHPLKCK24",
  },
  {
    year: 2023,
    venue: "HotStorage",
    title: "A Free-Space Adaptive Runtime Zone-Reset Algorithm for Enhanced ZNS Efficiency",
    authors: "Sungjin Byeon, Joseph Ro, Safdar Jamil, Jeon-Uk Kang, Youngjae Kim",
    link: "https://dblp.org/rec/conf/hotstorage/ByeonRJK23",
  },
  {
    year: 2023,
    venue: "ACM SAC",
    title: "MFence: Defending Against Memory Access Interference in Disaggregated Cloud Memory Platform",
    authors:
      "Jinhoon Lee, Yeonwoo Jung, Suyeon Lee, Safdar Jamil, Sungyong Park, Kwangwon Koh, Hongyeon Kim, Kangho Kim, Youngjae Kim",
    link: "https://dl.acm.org/doi/10.1145/3555776.3577714",
  },
  {
    year: 2022,
    venue: "IEEE Access",
    title: "Future-based Persistent Spatial Data Structure for NVM-based Manycore Machines",
    authors: "Abdul Salam, Safdar Jamil, Sungwon Jung, Sung-Soon Park, Youngjae Kim",
    link: "https://dblp.org/rec/journals/access/SalamJJPK22",
  },
  {
    year: 2022,
    venue: "Cluster Computing",
    title: "Scalable NUMA-aware Persistent B+-Tree for Non-Volatile Memory Devices",
    authors: "Safdar Jamil, Abdul Salam, Awais Khan, Burgstaller Bernd, Sung-Soon Park, Youngjae Kim",
    link: "https://dblp.org/rec/journals/cluster/JamilSKBPK23",
    sourceCode: researchCode.f3Tree,
    firstAuthor: true,
  },
  {
    year: 2022,
    venue: "PDSW at SC",
    title: "DENKV: Addressing Design Trade-offs of Key-value Stores for Scientific Applications",
    authors: "Safdar Jamil, Awais Khan, Kihyun Kim, Jae-Kook Lee, Dosik Ahn, Taeyoung Hong, Sarp Oral, Youngjae Kim",
    link: "https://dblp.org/rec/conf/pdsw/JamilKKLAHOK22",
    sourceCode: researchCode.dedupKV,
    firstAuthor: true,
  },
  {
    year: 2022,
    venue: "USENIX FAST WIP",
    title: "Exploring Data Deduplication in LSM Tree-based Key-Value Stores",
    authors: "Safdar Jamil, Awais Khan, Youngjae Kim",
    link: "https://www.usenix.org/conference/fast22/presentation/jamil",
    firstAuthor: true,
  },
  {
    year: 2021,
    venue: "AMGCC / ACSOS-C",
    title: "Towards Scalable Manycore-aware Persistent B+-Tree for Efficient Indexing in Cloud Environment",
    authors: "Safdar Jamil, Awais Khan, Burgstaller Bernd, Youngjae Kim",
    link: "https://dblp.org/rec/conf/acsos/JamilKBK21",
    sourceCode: researchCode.f3Tree,
    firstAuthor: true,
  },
  {
    year: 2021,
    venue: "IEEE Access",
    title: "Parallelizing Shared File I/O operations of NVM File System for Manycore Servers",
    authors: "June-Hyung Kim, Youngjae Kim, Safdar Jamil, Chang-Gyu Lee, Sungyong Park",
    link: "https://ieeexplore.ieee.org/document/9336709",
  },
  {
    year: 2020,
    venue: "IEEE MASCOTS",
    title: "A NUMA-aware NVM File System Design for Manycore Server Applications",
    authors: "June-Hyung Kim, Youngjae Kim, Safdar Jamil, Sungyong Park",
    link: "https://ieeexplore.ieee.org/document/9285968",
  },
  {
    year: 2020,
    venue: "IEEE NVMSA",
    title: "ScaleML: Machine Learning based Heap Memory Object Scaling Prediction",
    authors: "Joongeon Park, Safdar Jamil, Awais Khan, Matt Sangkeun Lee, Youngjae Kim",
    link: "https://dblp.org/rec/conf/nvmsa/ParkJKL020",
  },
  {
    year: 2020,
    venue: "IEEE Access",
    title: "Optimizing Heap Memory Object Placement in the Hybrid Memory System with Energy Constraints",
    authors: "Taeuk Kim, Safdar Jamil, Joongeon Park, Youngjae Kim",
    link: "https://dblp.org/rec/journals/access/KimJPK20",
  },
];
