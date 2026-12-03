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
      <p className="publication-authors">{publication.authors}</p>
      <p className="entry-meta">
        {publication.venue} {publication.year}
        {publication.status && ` · ${publication.status}`}
        {publication.firstAuthor && " · First author"}
      </p>
    </article>
  );
}
