import { BrainCircuit, Cpu, Database, Network } from "lucide-react";
import { Hero } from "./components/Hero";
import { Layout } from "./components/Layout";
import { Section } from "./components/Section";
import { programCommittees, recentNews, reviewing } from "./data/activities";
import { profile, researchInterests } from "./data/profile";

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
          {profile.biography.map((paragraph, index) => (
            <p key={index}>
              {paragraph.map((part) =>
                typeof part === "string" ? part : <a key={part.href} href={part.href}>{part.label}</a>,
              )}
            </p>
          ))}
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
