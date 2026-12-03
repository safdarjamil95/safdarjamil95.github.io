export const programCommittees = [
  {
    conference: "IEEE IPDPS 2027",
    role: "Invited program committee member",
    href: "https://www.ipdps.org/",
    invitationDate: "2026-08",
  },
  {
    conference: "ICPP 2026",
    role: "Program committee member",
    href: "https://icpp2026.github.io/",
    invitationDate: "2026-05",
  },
];

export const recentNews = [
  ...programCommittees.map(({ conference, invitationDate }) => ({
    date: invitationDate,
    text: `Invited to serve on the Program Committee of ${conference}.`,
  })),
  { date: "2026-09", text: "DiaLSM accepted for publication at IEEE ICDE 2027." },
  { date: "2025-12", text: "Joined MangoBoost as a System Software Engineer." },
  { date: "2025-06", text: "DedupKV published at ACM ICS 2025." },
  { date: "2025-02", text: "Completed my Ph.D. at Sogang University." },
].sort((left, right) => right.date.localeCompare(left.date));

export const reviewing = [
  "ACM Transactions on Architecture and Code Optimization",
  "IEEE Transactions on Computers",
  "ACM Transactions on Storage",
  "ACM Transactions on Computer Systems",
  "IEEE Access",
  "The Journal of Supercomputing",
  "Journal of Cloud Computing",
];
