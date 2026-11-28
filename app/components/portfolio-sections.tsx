import Link from "next/link";
import { capabilities, developmentWorkflow, education, engineeringStories, experience, independentWork, personalInterests, profile, projects } from "../content";
import { ContactForm } from "./contact-form";
import { SystemLab } from "./system-lab";

function SectionHeading({ label, title, standalone }: { label?: string; title: string; standalone: boolean }) {
  const Heading = standalone ? "h1" : "h2";
  return <div className="section-heading">
    {label && <p className="eyebrow">{label}</p>}
    <Heading>{title}</Heading>
  </div>;
}

export function AboutSection({ standalone = false }: { standalone?: boolean }) {
  const AsideHeading = standalone ? "h2" : "h3";
  const InterestHeading = standalone ? "h3" : "h4";
  return <section className="section shell about-section" id="about">
    <SectionHeading label="About me" title="How I got into product engineering" standalone={standalone} />
    <div className="about-layout">
      <div className="about-story">
        <p className="about-lead">I got into programming because I loved solving problems. What kept me interested was being able to try a solution and see it working in real time.</p>
        <p>At Associated Brands, I worked with business teams to turn regional sales data into reports and dashboards. At CIBC Caribbean, I built React interfaces from Figma and wrote .NET APIs that connected them to IBM master data. Building the team’s deployment pipeline got me interested in what happens after code review.</p>
        <p>At TurboVets, I followed that interest into AWS and observability. While rolling out browser monitoring, I saw a way to help the team understand feature adoption and workflow drop-off. I designed and built the analytics across the API, frontend, and dashboards, using pseudonymous events to protect sensitive data.</p>
        <p>My master’s research gave me a chance to explore computer vision and multimodal retrieval. I also worked in the university’s Office of Accessibility, testing software with screen readers and remediating PDFs. In Vermillion, I volunteer at St. Agnes Catholic Church, managing its library collection and providing IT support.</p>
        <p>I’m looking for a senior product or full-stack role where I can shape features, build them with a team, and see how they perform in production.</p>
        <Link className="about-link" href="/contact">Tell me what your team is building</Link>
      </div>
      <aside className="about-notes" aria-label="What I enjoy about engineering">
        <p className="eyebrow">What keeps me interested</p>
        <div><AsideHeading>Building</AsideHeading><p>Taking an idea from “could this work?” to something I can actually use.</p></div>
        <div><AsideHeading>Learning</AsideHeading><p>Picking up a new tool, reading the docs, and figuring out why it works that way.</p></div>
        <div><AsideHeading>Trying things</AsideHeading><p>Using AI and small experiments to test a theory, then checking what the results really mean.</p></div>
      </aside>
    </div>
    <div className="personal-interests">
      <div className="interests-heading"><p className="eyebrow">What I keep coming back to</p><AsideHeading>Curiosity doesn’t stay in one lane.</AsideHeading></div>
      {personalInterests.map(interest => <article className="interest-card" key={interest.number}><p className="eyebrow">{interest.label}</p><InterestHeading>{interest.title}</InterestHeading><p>{interest.description}</p></article>)}
    </div>
  </section>;
}

export function WorkSection({ standalone = false }: { standalone?: boolean }) {
  const ItemHeading = standalone ? "h2" : "h3";
  const DetailHeading = standalone ? "h3" : "h4";
  const visibleProjects = standalone ? projects : projects.slice(0, 4);
  return <section className="section shell" id="work">
    <div className="work-heading">
      <SectionHeading title="Selected work" standalone={standalone} />
      {!standalone && <Link className="work-index-link" href="/work">All case studies</Link>}
    </div>
    <div className="editorial-projects">
      {visibleProjects.map((project, index) => <article className={index === 0 ? "editorial-project featured-project" : "editorial-project"} key={project.id}>
        <div className="editorial-project-copy">
          <p className="eyebrow">{project.company} <span aria-hidden="true">·</span> {project.category}</p>
          <ItemHeading>{project.title}</ItemHeading>
          <p className="editorial-project-summary">{project.summary}</p>
          <p className="editorial-result">{project.result}</p>
          <ul className="tags" aria-label="Technologies">{project.tags.map(tag => <li key={tag}>{tag}</li>)}</ul>
          <Link className="case-study-link" href={`/work/${project.id}`} aria-label={`Read the case study for ${project.title}`}>Read case study</Link>
        </div>
        {index === 0 ? (
          <figure className="architecture-visual">
            <figcaption>Observability architecture</figcaption>
            <ol className="architecture-stack">
              {project.diagram.map((label, layer) => <li key={label}>
                <span className="architecture-symbol" aria-hidden="true" />
                <span><strong>{label}</strong><small>{["Application services and AWS", "Logs, traces, and metrics", "Dashboards and alerts"][layer]}</small></span>
              </li>)}
            </ol>
          </figure>
        ) : (
          <ol className="project-flow" aria-label="System flow">{project.diagram.map(label => <li key={label}>{label}</li>)}</ol>
        )}
        <details className="case-study">
          <summary>Inside the implementation <span aria-hidden="true">+</span></summary>
          <div className="case-study-body">
            {project.details.map(detail => <div key={detail.label}><DetailHeading>{detail.label}</DetailHeading><p>{detail.text}</p></div>)}
            <p className="work-note">{project.attribution ?? "Employer work. Source code and internal systems are private."}</p>
          </div>
        </details>
      </article>)}
    </div>
  </section>;
}

export function ExperienceSection({ standalone = false }: { standalone?: boolean }) {
  const ItemHeading = standalone ? "h2" : "h3";
  return <section className="section shell" id="experience">
    <SectionHeading label="Experience" title="Engineering experience and community work" standalone={standalone} />
    <div className="timeline">
      {experience.map(role => <article className="experience-row" key={role.company}>
        <div className="experience-date"><p>{role.dates}</p>{role.location && <span>{role.location}</span>}</div>
        <div>
          <p className="eyebrow">{role.company}</p><ItemHeading>{role.title}</ItemHeading><p>{role.summary}</p>
          <ul>{role.highlights.map(highlight => <li key={highlight}>{highlight}</li>)}</ul>
        </div>
      </article>)}
    </div>
    <article className="independent-work">
      <div><p className="eyebrow">{independentWork.company}</p><ItemHeading>{independentWork.title}</ItemHeading><p>{independentWork.dates} · {independentWork.location}</p></div>
      <div><p>{independentWork.summary}</p><ul>{independentWork.highlights.map(highlight => <li key={highlight}>{highlight}</li>)}</ul></div>
    </article>
  </section>;
}

export function CapabilitiesSection({ standalone = false }: { standalone?: boolean }) {
  const ItemHeading = standalone ? "h2" : "h3";
  const DegreeHeading = standalone ? "h3" : "h4";
  return <section className="section shell" id="capabilities">
    <SectionHeading label="Capabilities" title="What I work with" standalone={standalone} />
    <div className="capability-grid">
      {capabilities.map(group => <article className="capability" key={group.title}>
        <ItemHeading>{group.title}</ItemHeading><p>{group.description}</p>
        <ul className="tags">{group.skills.map(skill => <li key={skill}>{skill}</li>)}</ul>
      </article>)}
    </div>
    <div className="education">
      <div><ItemHeading className="eyebrow">Education</ItemHeading>{education.map(degree => <div className="degree" key={degree.title}><DegreeHeading>{degree.title}</DegreeHeading><p>{degree.school} · {degree.dates}</p><span>{degree.detail}</span></div>)}</div>
      <div>
        <p className="eyebrow">Continued learning</p><ItemHeading>Research and continued learning</ItemHeading>
        <p>My graduate work explored multimodal retrieval, image classification, and fraud detection.</p>
        <p className="credential-note">See coursework, research projects, and training on my <Link href="/resume">résumé</Link>.</p>
      </div>
    </div>
  </section>;
}

export function ApproachSection({ standalone = false }: { standalone?: boolean }) {
  const ItemHeading = standalone ? "h2" : "h3";
  const DetailHeading = standalone ? "h3" : "h4";
  return <section className="section shell" id="approach">
    <SectionHeading label="How I work" title="Good engineering starts before the code." standalone={standalone} />
    <div className="approach-grid">
      <article><span className="eyebrow">Understand</span><ItemHeading>Ask a few more questions.</ItemHeading><p>I like understanding how someone uses a tool before deciding what to build. At ABIL, a report needed more stakeholder input than the timeline allowed. I suggested a filtered dashboard people could use in the meantime, then rescoped the reporting work around their needs.</p></article>
      <article><span className="eyebrow">Build & verify</span><ItemHeading>Try it. Then check it.</ItemHeading><p>I use Claude Code, Codex, and Cursor to explore ideas, test theories, and challenge assumptions. I review the acceptance criteria, tests, and code, and keep changes small enough to explain. When I’m unsure, I go back to the docs or ask an agent to question my reasoning.</p></article>
      <article><span className="eyebrow">Collaborate</span><ItemHeading>Learn together.</ItemHeading><p>I enjoy helping someone get comfortable with a tool or a pattern. At CIBC, I mentored teammates on React, JavaScript, TypeScript, Azure, and Docker. I’ve also learned to share progress sooner, ask for reviews, and talk a problem through instead of overthinking it on my own.</p></article>
    </div>
    <div className="workflow-panel">
      <div className="workflow-intro"><p className="eyebrow">AI-assisted development</p><ItemHeading>How an idea becomes a reviewed change.</ItemHeading><p>This is the process I’ve built around Claude Code and Codex. The interesting part is deciding what should happen, then checking whether the implementation actually does it.</p></div>
      <ol className="workflow-steps">{developmentWorkflow.map(step => <li key={step.title}><strong>{step.title}</strong><p>{step.description}</p></li>)}</ol>
    </div>
    {standalone && <div className="lab-feature">
      <div><ItemHeading>Explore a full-stack system</ItemHeading><p>Use the controls to examine how the interface, APIs, and infrastructure fit together.</p></div>
      <SystemLab />
    </div>}
    <div className="engineering-stories">
      <div className="stories-intro"><p className="eyebrow">Things experience taught me</p><ItemHeading>The decisions behind the bullet points.</ItemHeading></div>
      {engineeringStories.map(story => <article className="engineering-story" key={story.id}><p className="eyebrow">{story.label} / {story.context}</p><DetailHeading>{story.title}</DetailHeading><p>{story.story}</p><div className="story-takeaway"><span>What I took from it</span><p>{story.takeaway}</p></div></article>)}
    </div>
  </section>;
}

export function ContactSection({ standalone = false }: { standalone?: boolean }) {
  const Heading = standalone ? "h1" : "h2";
  return <section className="contact shell" id="contact">
    <div className="contact-copy">
      <p className="eyebrow"><span className="status-dot" /> Contact</p>
      <Heading>Let’s talk about<br /><span className="gradient-text">your team’s work.</span></Heading>
      <p>I’m looking for a senior product or full-stack engineering role where I can help shape and deliver features. If that sounds like your team, let’s connect on LinkedIn.</p>
      <div className="contact-links"><a href={profile.github} target="_blank" rel="noopener noreferrer">GitHub ↗</a><a href={profile.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn ↗</a><Link href="/resume">Résumé ↗</Link><span>{profile.location}</span></div>
    </div>
    <ContactForm standalone={standalone} />
  </section>;
}
