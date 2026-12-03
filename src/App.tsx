import { BrainCircuit, Cpu, Database, Network } from "lucide-react";
import { Hero } from "./components/Hero";
import { Layout } from "./components/Layout";
import { ProjectCard } from "./components/ProjectCard";
import { PublicationItem } from "./components/PublicationItem";
import { Section } from "./components/Section";
import { programCommittees, recentNews, reviewing } from "./data/activities";
import { profile, researchInterests } from "./data/profile";
import { projects } from "./data/projects";
import { publications } from "./data/publications";

const interestIcons = { storage: Database, cpu: Cpu, network: Network, ai: BrainCircuit };

const activityDateFormat = new Intl.DateTimeFormat("en-US", {
  month: "short",
  year: "numeric",
  timeZone: "UTC",
});

function formatActivityDate(date: string) {
  return date.length === 4 ? date : activityDateFormat.format(new Date(date));
}

function App() {
  return (
    <Layout>
      <Hero />

      <Section id="about" title="About Me" className="about">
        <div className="biography">
          {profile.biography.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
        </div>
      </Section>

      <Section id="interests" title="Research Interests" className="interests">
        <ul className="interest-grid">
          {researchInterests.map(({ icon, title, description }) => {
            const Icon = interestIcons[icon];

            return (
              <li key={title}>
                <Icon size={27} aria-hidden="true" />
                <div>
                  <h3>{title}</h3>
                  <p>{description}</p>
                </div>
              </li>
            );
          })}
        </ul>
      </Section>

      <Section id="news" title="Recent News" className="news">
        <ul className="news-list">
          {recentNews.map(({ date, text }) => (
            <li key={text}>
              <time dateTime={date}>{formatActivityDate(date)}</time>
              <p>{text}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section id="research" title="Research">
        <div id="projects" className="entry-list">
          {projects.map((project) => <ProjectCard key={project.title} project={project} />)}
        </div>
      </Section>

      <Section id="publications" title="Publications">
        <div className="section-links">
          <a href={profile.links.scholar.href}>{profile.links.scholar.label}</a>
          <a href={profile.links.dblp.href}>{profile.links.dblp.label}</a>
        </div>
        <div className="entry-list">
          {publications.map((publication) => (
            <PublicationItem key={publication.title} publication={publication} />
          ))}
        </div>
      </Section>

      <Section id="service" title="Academic Service">
        <div className="service-grid">
          <div>
            <h3>Program Committees</h3>
            <ul className="committee-list">
              {programCommittees.map(({ conference, role, href, invitationDate }) => (
                <li key={conference}>
                  <a href={href}>{conference}</a>
                  <p>{role}</p>
                  <p>
                    Invitation received <time dateTime={invitationDate}>{formatActivityDate(invitationDate)}</time>
                  </p>
                </li>
              ))}
            </ul>
            <h3>Teaching</h3>
            <p>Delivered seven invited undergraduate lectures in the Department of Computer Science and Engineering at Sogang University.</p>
          </div>
          <div>
            <h3>Peer Review</h3>
            <ul className="detail-list">
              {reviewing.map((venue) => <li key={venue}>{venue}</li>)}
            </ul>
          </div>
        </div>
      </Section>
    </Layout>
  );
}

export default App;
