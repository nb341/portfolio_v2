import type { Metadata } from "next";
import Link from "next/link";
import { capabilities, education, experience, independentWork, profile, researchProjects, training } from "../content";
import { PrintButton } from "../components/print-button";

export const metadata: Metadata = {
  title: "Résumé | Narindra Balkissoon",
  description: "Full-stack, cloud, platform, accessibility, volunteering, and technical support experience.",
  openGraph: { title: "Résumé | Narindra Balkissoon", description: "Full-stack, cloud, platform, accessibility, volunteering, and technical support experience." },
};

export default function ResumePage() {
  return <main className="resume-page">
    <div className="resume-toolbar"><Link href="/">← Back to portfolio</Link><PrintButton /></div>
    <article className="resume-document">
      <header>
        <p className="eyebrow">Résumé</p><h1>{profile.resumeName}</h1>
        <p className="resume-role">Product Engineer · Full Stack & Cloud</p>
        <div className="resume-contact">
          <span>{profile.location}</span>
          <a href={profile.linkedin}>linkedin.com/in/narindra-balkissoon</a>
          <a href={profile.github}>github.com/nb341</a>
        </div>
      </header>
      <section><h2>Summary</h2><p>{profile.summary}</p></section>
      <section><h2>Technical skills</h2>{capabilities.map(group => <p key={group.title}><strong>{group.title}:</strong> {group.skills.join(", ")}</p>)}</section>
      <section>
        <h2>Experience & volunteering</h2>
        {[...experience, independentWork].map(role => <div className="resume-job" key={role.company}>
          <div className="resume-job-heading"><h3>{role.title}</h3><span>{role.dates}</span></div>
          <p className="resume-company">{role.company}{role.location ? ` · ${role.location}` : ""}</p>
          <p>{role.summary}</p><ul>{role.highlights.map(highlight => <li key={highlight}>{highlight}</li>)}</ul>
        </div>)}
      </section>
      <section>
        <h2>Research projects</h2>
        {researchProjects.map(project => <div className="resume-degree" key={project.title}><h3>{project.title}</h3><p>{project.description}</p></div>)}
      </section>
      <section>
        <h2>Education</h2>
        {education.map(degree => <div className="resume-degree" key={degree.title}><h3>{degree.title}</h3><p>{degree.school} · {degree.dates}</p>{degree.detail && <p>{degree.detail}</p>}</div>)}
      </section>
      <section>
        <h2>Courses & credentials</h2>
        <ul>{training.map(course => <li key={course}>{course}</li>)}</ul>
      </section>
    </article>
  </main>;
}
