import portrait from "../../assets/DAT08333.JPEG?url";
import { cvDocuments } from "../data/cvDocuments";
import { profile } from "../data/profile";
import { DocumentDownload } from "./DocumentDownload";

export function Hero() {
  const { scholar, github, linkedin } = profile.links;
  const availableDocuments = cvDocuments.filter((entry) => entry.href);

  return (
    <section className="hero" aria-labelledby="profile-name">
      <img
        className="portrait"
        src={portrait}
        alt={profile.shortName}
        width={3000}
        height={2000}
      />
      <div className="hero-content" id="cv">
        <h1 id="profile-name">{profile.name}</h1>
        <p className="hero-role">{profile.title}</p>
        <p className="hero-affiliation">{profile.organization}, {profile.location}</p>
        <p className="hero-tagline">{profile.tagline}</p>
        {availableDocuments.length > 0 && (
          <div className="hero-links document-actions">
            {availableDocuments.map((entry) => <DocumentDownload key={entry.id} entry={entry} />)}
          </div>
        )}
        <div className="hero-links">
          <a className="profile-link" href={scholar.href} aria-label={scholar.label}>Scholar</a>
          <a className="profile-link" href={github.href}>{github.label}</a>
          <a className="profile-link" href={linkedin.href}>{linkedin.label}</a>
        </div>
      </div>
    </section>
  );
}
