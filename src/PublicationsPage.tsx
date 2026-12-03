import { Layout } from "./components/Layout";
import { PublicationItem } from "./components/PublicationItem";
import { profile } from "./data/profile";
import { publications } from "./data/publications";

export function PublicationsPage() {
  return (
    <Layout page="publications">
      <section className="content-page" aria-labelledby="publications-title">
        <h1 id="publications-title" className="page-title">Publications</h1>
        <div className="section-links">
          <a href={profile.links.scholar.href}>{profile.links.scholar.label}</a>
          <a href={profile.links.dblp.href}>{profile.links.dblp.label}</a>
        </div>
        <div className="entry-list">
          {publications.map((publication) => (
            <PublicationItem key={publication.title} publication={publication} />
          ))}
        </div>
      </section>
    </Layout>
  );
}
