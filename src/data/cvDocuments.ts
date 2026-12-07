const suppliedPdfs: Partial<Record<string, string>> = import.meta.glob<string>("../../assets/pdf/Safdar_Jamil_{Academic_CV,Industry_Resume}.pdf", {
  eager: true,
  import: "default",
  query: "?url&no-inline",
});

export const cvDocuments = [
  {
    id: "academic-cv",
    title: "Academic CV",
    filename: "Safdar_Jamil_Academic_CV.pdf",
    updated: "2026-12-07",
    primary: true,
    description:
      "For faculty searches, academic research roles, and research collaborators. It covers publications, teaching, academic service, awards, education, and professional experience.",
  },
  {
    id: "industry-resume",
    title: "Industry Résumé",
    filename: "Safdar_Jamil_Industry_Resume.pdf",
    updated: "2026-12-07",
    primary: false,
    description:
      "For industry hiring teams and technical recruiters. It focuses on systems engineering, technical skills, professional experience, and relevant research contributions.",
  },
].map((entry) => ({
  ...entry,
  href: suppliedPdfs[`../../assets/pdf/${entry.filename}`],
}));

export type CvDocument = (typeof cvDocuments)[number];
