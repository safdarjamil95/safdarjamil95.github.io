import portrait from "../../assets/DAT08333.JPEG?url";
import { profile } from "../data/profile";

export function Hero() {
  const { scholar, linkedin } = profile.links;

  return (
    <section className="hero" aria-labelledby="profile-name">
      <img
        className="portrait"
        src={portrait}
        alt={profile.shortName}
        width={3000}
        height={2000}
      />
      <div className="hero-content">
        <h1 id="profile-name">{profile.name}</h1>
        <p className="hero-role">{profile.title}</p>
        <p className="hero-affiliation">{profile.organization}, {profile.location}</p>
        <p className="hero-tagline">{profile.tagline}</p>
        <div className="hero-links">
          <a className="profile-link" href={scholar.href} aria-label={scholar.label}>Scholar</a>
          <a className="profile-link" href={linkedin.href}>{linkedin.label}</a>
        </div>
      </div>
    </section>
  );
}
