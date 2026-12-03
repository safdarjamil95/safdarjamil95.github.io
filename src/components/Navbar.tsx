import { useEffect, useState } from "react";
import { profile } from "../data/profile";

const links = [
  { label: "Home", id: "home" },
  { label: "Research", id: "research" },
  { label: "Publications", id: "publications" },
  { label: "CV", id: "cv" },
  { label: "Service", id: "service" },
];

export function Navbar({ page }: { page: "home" | "cv" }) {
  const [currentHash, setCurrentHash] = useState(() => window.location.hash || "#home");

  useEffect(() => {
    const updateHash = () => setCurrentHash(window.location.hash || "#home");
    window.addEventListener("hashchange", updateHash);

    return () => window.removeEventListener("hashchange", updateHash);
  }, []);

  const onCvPage = page === "cv";
  const homePath = onCvPage ? "../" : "";
  const cvPath = onCvPage ? "./" : "./cv/";
  const currentMode = onCvPage ? "page" : "location";

  return (
    <header className="site-header">
      <a className="site-name" href={`${homePath}#home`}>{profile.shortName}</a>
      <nav aria-label="Main navigation">
        <ul className="site-nav">
          {links.map(({ label, id }) => {
            const sectionHash = `#${id}`;
            const cvLink = id === "cv";
            const href = cvLink ? cvPath : homePath + sectionHash;
            const current = onCvPage ? cvLink : !cvLink && currentHash === sectionHash;

            return (
              <li key={id}>
                <a href={href} aria-current={current ? currentMode : undefined}>{label}</a>
              </li>
            );
          })}
        </ul>
      </nav>
    </header>
  );
}
