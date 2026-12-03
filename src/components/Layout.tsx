import type { ReactNode } from "react";
import { Footer } from "./Footer";
import { Navbar, type PortfolioPage } from "./Navbar";

export function Layout({ page = "home", children }: { page?: PortfolioPage; children: ReactNode }) {
  return (
    <div id="home" className="page">
      <a className="skip-link" href="#main-content">Skip to content</a>
      <Navbar page={page} />
      <main id="main-content" tabIndex={-1}>
        {children}
      </main>
      <Footer />
    </div>
  );
}
