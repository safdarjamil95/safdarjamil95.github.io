import { useEffect, useState } from "react";
import { profile } from "../data/profile";

export type PortfolioPage = "home" | "research" | "publications" | "cv";

const links = [
  { label: "Home", id: "home" },
  { label: "Research", id: "research", path: "research/" },
  { label: "Publications", id: "publications", path: "publications/" },
  { label: "CV", id: "cv", path: "cv/" },
  { label: "Service", id: "service" },
];

export function Navbar({ page }: { page: PortfolioPage }) {
  const [currentHash, setCurrentHash] = useState(() => window.location.hash || "#home");

  useEffect(() => {
    const updateHash = () => setCurrentHash(window.location.hash || "#home");
    window.addEventListener("hashchange", updateHash);

    return () => window.removeEventListener("hashchange", updateHash);
  }, []);

  const onHomePage = page === "home";
  const homePath = onHomePage ? "" : "../";
  const rootPath = onHomePage ? "./" : "../";

  return (
    <header className="site-header">
      <a className="site-name" href={`${homePath}#home`}>{profile.shortName}</a>
      <nav aria-label="Main navigation">
        <ul className="site-nav">
          {links.map(({ label, id, path }) => {
            const sectionHash = `#${id}`;
            const href = path ? rootPath + path : homePath + sectionHash;
            const current = path ? id === page : onHomePage && currentHash === sectionHash;
            const currentMode = path ? "page" : "location";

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
