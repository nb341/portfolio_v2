import Link from "next/link";
import type { ReactNode } from "react";
import { profile } from "../content";
import { AmbientScene } from "./ambient-scene";
import { Navigation } from "./navigation";
import { ScrollButton } from "./scroll-button";

export function PortfolioFrame({ children }: { children: ReactNode }) {
  return <>
    <AmbientScene />
    <Navigation />
    <main id="main-content" className="portfolio-content" tabIndex={-1}>{children}</main>
    <footer className="footer shell">
      <Link className="wordmark" href="/" aria-label="NB — Narin Balkissoon home">NB<span>.</span></Link>
      <p>© {new Date().getFullYear()} {profile.name}</p>
      <ScrollButton target="main-content" className="text-button">Back to top</ScrollButton>
    </footer>
  </>;
}
