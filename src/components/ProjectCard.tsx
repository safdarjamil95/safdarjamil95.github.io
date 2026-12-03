import type { Project } from "../data/projects";
import { publications } from "../data/publications";

type ProjectCardProps = { project: Project };

export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <article className="entry project">
      <h2>{project.title}</h2>
      <p>{project.problem}</p>
      <p>{project.approach}</p>
      <p className="entry-meta">{project.keywords.join(" · ")}</p>
      {project.sourceCode && (
        <p className="entry-meta">
          <a href={project.sourceCode.href}>{project.sourceCode.name} source code</a>
        </p>
      )}
      <h3>Related Publications</h3>
      <ul className="detail-list">
        {project.publications.map((title) => {
          const link = publications.find((publication) => publication.title === title)?.link;

          return <li key={title}>{link ? <a href={link}>{title}</a> : title}</li>;
        })}
      </ul>
    </article>
  );
}
