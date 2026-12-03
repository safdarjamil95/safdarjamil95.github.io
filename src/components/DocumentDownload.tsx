import type { CvDocument } from "../data/cvDocuments";

export function DocumentDownload({ entry }: { entry: CvDocument }) {
  if (!entry.href) return null;

  return (
    <a
      className={entry.primary ? "primary-action" : "secondary-action"}
      href={entry.href}
      download={entry.filename}
      type="application/pdf"
    >
      Download {entry.title}
    </a>
  );
}
