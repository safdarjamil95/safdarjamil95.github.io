import { Layout } from "./components/Layout";
import { ProjectCard } from "./components/ProjectCard";
import { projects } from "./data/projects";

export function ResearchPage() {
  return (
    <Layout page="research">
      <section className="content-page" aria-labelledby="research-title">
        <h1 id="research-title" className="page-title">Research</h1>
        <div id="projects" className="entry-list">
          {projects.map((project) => <ProjectCard key={project.title} project={project} />)}
        </div>
      </section>
    </Layout>
  );
}
