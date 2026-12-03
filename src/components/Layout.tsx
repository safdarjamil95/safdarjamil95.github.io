import type { ReactNode } from "react";
import { Footer } from "./Footer";
import { Navbar, type PortfolioPage } from "./Navbar";

export function Layout({ page = "home", rootPath, children }: { page?: PortfolioPage; rootPath?: string; children: ReactNode }) {
  return (
    <div id="home" className="page">
      <a className="skip-link" href="#main-content">Skip to content</a>
      <Navbar page={page} rootPath={rootPath} />
      <main id="main-content" tabIndex={-1}>
        {children}
      </main>
      <Footer />
    </div>
  );
}
