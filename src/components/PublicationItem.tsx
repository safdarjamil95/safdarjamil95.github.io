import { profile } from "../data/profile";
import type { Publication } from "../data/publications";

type PublicationItemProps = {
  publication: Publication;
};

export function PublicationItem({ publication }: PublicationItemProps) {
  return (
    <article className="entry publication">
      <h2>
        {publication.link ? <a href={publication.link}>{publication.title}</a> : publication.title}
      </h2>
      <p className="publication-authors">
        {publication.authors.split(/(,\s*)/).map((part, index) =>
          part === profile.shortName ? <strong key={index}>{part}</strong> : part,
        )}
      </p>
      <p className="entry-meta publication-meta">
        <span>
          {publication.venue} {publication.year}
          {publication.status && ` · ${publication.status}`}
        </span>
        {publication.firstAuthor && <span className="publication-first-author">First Author</span>}
        {publication.sourceCode && (
          <a href={publication.sourceCode.href} aria-label={`Source code for ${publication.title}`}>Source code</a>
        )}
      </p>
    </article>
  );
}
