import { profile } from "../data/profile";

export type PortfolioPage = "home" | "research" | "publications" | "cv";

const links = [
  { label: "Home", id: "home", path: "" },
  { label: "Research", id: "research", path: "research/" },
  { label: "Publications", id: "publications", path: "publications/" },
  { label: "CV", id: "cv", path: "cv/" },
];

export function Navbar({ page }: { page: PortfolioPage }) {
  const rootPath = page === "home" ? "./" : "../";

  return (
    <header className="site-header">
      <a className="site-name" href={`${rootPath}#home`}>{profile.shortName}</a>
      <nav aria-label="Main navigation">
        <ul className="site-nav">
          {links.map(({ label, id, path }) => (
            <li key={id}>
              <a href={rootPath + path} aria-current={id === page ? "page" : undefined}>{label}</a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
