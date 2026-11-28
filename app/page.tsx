import Link from "next/link";
import { PortfolioFrame } from "./components/portfolio-frame";
import { AboutSection, ApproachSection, CapabilitiesSection, ContactSection, ExperienceSection, WorkSection } from "./components/portfolio-sections";
import { metrics, profile } from "./content";

export default function Home() {
  const [firstName, lastName] = profile.name.split(" ", 2);

  return <PortfolioFrame>
    <section className="hero shell" id="home" aria-labelledby="hero-title">
      <div className="hero-copy">
        <p className="eyebrow hero-role">Full-stack product engineer</p>
        <h1 id="hero-title">{firstName}<br /><span>{lastName}</span></h1>
        <p className="hero-description">I build accessible interfaces, APIs, and cloud infrastructure for healthcare, banking, and enterprise software.</p>
        <div className="actions">
          <Link className="button primary" href="/#work">Selected work</Link>
          <Link className="button secondary" href="/resume">View résumé</Link>
        </div>
        <p className="hero-availability">{profile.location} <span aria-hidden="true">·</span> Open to remote roles</p>
      </div>
      <div className="hero-art" aria-hidden="true" />
    </section>
    <dl className="proof-strip shell" id="impact" aria-label="Production impact">
      {metrics.map(metric => <div className="proof-stat" key={metric.label}>
        <dt>{metric.label}</dt>
        <dd className="proof-value">{metric.value}<span>{metric.unit}</span></dd>
        <dd className="proof-context">{metric.context}</dd>
      </div>)}
    </dl>
    <WorkSection />
    <AboutSection />
    <ExperienceSection />
    <CapabilitiesSection />
    <ApproachSection />
    <ContactSection />
  </PortfolioFrame>;
}
