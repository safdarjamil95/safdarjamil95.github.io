export const profile = {
  shortName: "Safdar Jamil",
  name: "Safdar Jamil, Ph.D.",
  title: "Systems Researcher | System Software Engineer",
  organization: "MangoBoost Inc.",
  location: "Seoul, South Korea",
  email: "safdar.jamil@mangoboost.io",
  office: "7Fl. Nambusunhwan-ro 2072, Gwanak-gu, Seoul, South Korea",
  tagline:
    "Building efficient data and storage systems for modern computing and AI workloads.",
  biography: [
    "I am a systems researcher and System Software Engineer at MangoBoost, South Korea. My research focuses on designing high-performance, scalable, and resource-efficient computer systems, particularly storage systems, key-value databases, distributed data systems, and emerging memory and storage technologies.",
    "I received my Ph.D. in Computer Science and Engineering from Sogang University under the supervision of Prof. Youngjae Kim. My doctoral research investigated techniques for improving the performance and space efficiency of key-value databases.",
    "My broader research interests lie at the intersection of computer systems, data management, and hardware–software co-design. I am particularly interested in bridging academic systems research with practical industrial challenges and developing efficient infrastructure for next-generation computing workloads.",
  ],
  links: {
    email: { label: "Email", href: "mailto:safdar.jamil@mangoboost.io" },
    scholar: {
      label: "Google Scholar",
      href: "https://scholar.google.com/citations?hl=en&user=cLMURSwAAAAJ",
    },
    linkedin: { label: "LinkedIn", href: "https://www.linkedin.com/in/safdarjamil95" },
    dblp: { label: "DBLP", href: "https://dblp.org/pid/267/9736" },
  },
};

export const education = [
  {
    degree: "Integrated MS-Ph.D. in Computer Science and Engineering",
    institution: "Sogang University",
    location: "Seoul, South Korea",
    period: "March 2018 - February 2025",
    details: [
      "Dissertation: Deduplication Approaches for High-Performance and Space-Efficient Key-Value Databases",
      "Advisor: Prof. Youngjae Kim",
    ],
  },
  {
    degree: "Bachelor of Computer Systems Engineering",
    institution: "Mehran University of Engineering and Technology",
    location: "Pakistan",
    period: "January 2013 - December 2016",
    details: [],
  },
];

export const researchInterests = [
  { icon: "storage", title: "Storage & Data Systems", description: "Key-value stores, LSM-trees and storage optimization." },
  { icon: "cpu", title: "Emerging Architectures", description: "Persistent memory, ZNS SSDs and hardware–software co-design." },
  { icon: "network", title: "Distributed Systems", description: "Distributed storage and disaggregated architectures." },
  { icon: "ai", title: "AI Infrastructure", description: "Storage and data systems for AI workloads." },
] as const;

export const skillGroups = [
  { title: "Programming", items: ["C", "C++", "C#", "Python"] },
  {
    title: "Systems",
    items: ["Linux", "Distributed systems", "Database systems", "File systems"],
  },
  {
    title: "Storage",
    items: ["RocksDB", "SQLite", "Lustre", "PMDK", "Non-volatile memory"],
  },
  { title: "Parallel Programming", items: ["MPI", "pthreads", "std::future"] },
  { title: "Benchmarking", items: ["YCSB", "FIO", "IOR"] },
  { title: "Tools", items: ["gcc", "gdb", "Git", "LaTeX", "Gnuplot"] },
];

export const awards = [
  "USENIX FAST Student/Travel Grant, 2023",
  "ACSOS Student Grant, 2021",
  "Global Fellowship, Sogang University",
  "Korea Software Congress Student Grant, 2018",
  "Microsoft Student Partner, 2015",
];
