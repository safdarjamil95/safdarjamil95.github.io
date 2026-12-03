import { DocumentDownload } from "./components/DocumentDownload";
import { ExperienceCard } from "./components/ExperienceCard";
import { Layout } from "./components/Layout";
import { Section } from "./components/Section";
import { SkillGroup } from "./components/SkillGroup";
import { cvDocuments } from "./data/cvDocuments";
import { experience } from "./data/experience";
import { awards, education, skillGroups } from "./data/profile";
import { publications } from "./data/publications";

const dateFormat = new Intl.DateTimeFormat("en-US", { dateStyle: "long", timeZone: "UTC" });
const cvPublications = publications.filter((publication) =>
  publication.status === "Accepted" || publication.firstAuthor,
);

export function CvPage() {
  return (
    <Layout page="cv">
      <section className="content-page" aria-labelledby="cv-title">
        <h1 id="cv-title" className="page-title">Curriculum Vitae and Professional Résumé</h1>
        <div className="cv-documents">
          {cvDocuments.map((entry) => (
            <section key={entry.id} className="cv-document" aria-labelledby={entry.id}>
              <h2 id={entry.id}>{entry.title}</h2>
              <p>{entry.description}</p>
              {entry.href ? (
                <>
                  <p className="cv-document-date">
                    Last updated <time dateTime={entry.updated}>{dateFormat.format(new Date(entry.updated))}</time>
                  </p>
                  <DocumentDownload entry={entry} />
                </>
              ) : (
                <p className="cv-document-date">PDF unavailable.</p>
              )}
            </section>
          ))}
        </div>
      </section>

      <Section id="cv-summary" title="CV Summary">
        <div className="cv-group" id="experience">
          <h3>Industry &amp; Research Experience</h3>
          <div className="entry-list">
            {experience.map((item) => (
              <ExperienceCard key={item.role} item={item} />
            ))}
          </div>
        </div>

        <div className="cv-group" id="education">
          <h3>Education</h3>
          <div className="entry-list">
            {education.map((item) => (
              <article key={item.degree} className="entry">
                <div className="entry-heading">
                  <h4>{item.degree}</h4>
                  <p className="entry-meta">{item.period}</p>
                </div>
                <p className="entry-meta">{item.institution}, {item.location}</p>
                {(item.details.length > 0 || item.advisor) && (
                  <ul className="detail-list">
                    {item.details.map((detail) => <li key={detail}>{detail}</li>)}
                    {item.advisor && (
                      <li>Advised by <a href={item.advisor.href}>{item.advisor.label}</a></li>
                    )}
                  </ul>
                )}
              </article>
            ))}
          </div>
        </div>

        <div className="cv-group">
          <h3>Selected Publications</h3>
          <ul className="detail-list">
            {cvPublications.map((publication) => (
              <li key={publication.title}>
                {publication.title}. {publication.venue} {publication.year}.
                {publication.status && ` ${publication.status}.`}
              </li>
            ))}
          </ul>
        </div>

        <div className="cv-group" id="skills">
          <h3>Technical Skills</h3>
          <div className="skill-grid">
            {skillGroups.map((group) => <SkillGroup key={group.title} group={group} />)}
          </div>
        </div>

        <div className="cv-group" id="awards">
          <h3>Awards &amp; Honors</h3>
          <ul className="detail-list">
            {awards.map((award) => <li key={award}>{award}</li>)}
          </ul>
        </div>
      </Section>
    </Layout>
  );
}
