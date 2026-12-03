import { profile } from "../data/profile";

export function Footer() {
  return (
    <footer id="contact" className="site-footer">
      <div>
        <h2>Contact</h2>
        <address>
          <a href={profile.links.linkedin.href}>{profile.links.linkedin.label}</a>
          <p>{profile.location}</p>
        </address>
      </div>
      <a href="#home">Back to top</a>
    </footer>
  );
}
