import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { educationTimelineItems, experienceTimelineItems, type TimelineItem } from "./experience/ExperienceTimeline";
import { iotPapers, readingGroups } from "./reading-section";
import { skills } from "./skills-section";
import { projectCards, type ProjectCardData, type ProjectCaseStudy } from "@/lib/projects";
import styles from "./portfolio-redesign.module.css";

const email = "mailto:pratyushkum4@gmail.com";
const featured = projectCards.filter((project) => project.featured);

export const sectionTitles = {
  experience: "Experience",
  about: "About",
  skills: "Skills",
  reading: "Reading",
  contact: "Contact",
};

export function RedesignShell({ children }: { children: ReactNode }) {
  return (
    <div className={styles.site}>
      <a className={styles.skip} href="#main-content">Skip to content</a>
      <header className={styles.header}>
        <div className={styles.container}>
          <Link href="/" className={styles.homeLink}>Home</Link>
          <nav aria-label="Main navigation">
            <Link href="/projects">Projects</Link>
            <Link href="/experience">Experience</Link>
            <Link href="/about">About</Link>
            <Link href="/contact">Contact</Link>
          </nav>
        </div>
      </header>
      <main className={`${styles.container} ${styles.main}`} id="main-content" tabIndex={-1}>
        {children}
      </main>
      <footer className={styles.footer}>
        <div className={styles.container}>
          <nav aria-label="Footer navigation">
            <Link href="/skills">Skills</Link>
            <Link href="/reading">Reading</Link>
            <a href={email}>Email</a>
          </nav>
        </div>
      </footer>
    </div>
  );
}

function ProjectList({ projects, showGitHub = false }: { projects: ProjectCardData[]; showGitHub?: boolean }) {
  return (
    <ul className={styles.rows}>
      {projects.map((project) => (
        <li key={project.title}>
          <div className={styles.projectHeading}>
            <h3>
              <Link href={`/projects/${project.caseStudySlug}`}>{project.title}</Link>
            </h3>
            {showGitHub && (
              <a href={project.githubUrl} aria-label={`${project.title} on GitHub`}>GitHub</a>
            )}
          </div>
          <p>{project.punchline}</p>
          {project.featured && <p className={styles.proof}>{project.proof}</p>}
        </li>
      ))}
    </ul>
  );
}

export function RedesignHome() {
  return (
    <>
      <div className={styles.intro}>
        <h1>Pratyush Kumar</h1>
        <p className={styles.lead}>Backend and distributed systems engineer</p>
        <p>At Enphase Energy, I helped reduce production integration failures by 25% on services supporting 5,500+ daily users.</p>
        <div className={styles.actions}>
          <Link href="/projects" className={styles.primary}>Explore my work</Link>
        </div>
      </div>
      <section id="projects" aria-labelledby="featured-heading">
        <h2 id="featured-heading">Featured work</h2>
        <ProjectList projects={featured} />
        <Link href="/projects">All projects <span aria-hidden="true">→</span></Link>
      </section>
    </>
  );
}

export function RedesignProjects() {
  return (
    <>
      <h1>Projects</h1>
      <section aria-labelledby="featured-heading">
        <h2 id="featured-heading">Featured work</h2>
        <ProjectList projects={featured} showGitHub />
      </section>
      <section aria-labelledby="more-heading">
        <h2 id="more-heading">More projects</h2>
        <ProjectList projects={projectCards.filter((project) => !project.featured)} showGitHub />
      </section>
    </>
  );
}

function Timeline({ items }: { items: TimelineItem[] }) {
  return (
    <ul className={styles.rows}>
      {items.map((item) => (
        <li key={item.title}>
          <h3>{item.title}</h3>
          <p className={styles.meta}>{item.date}{item.location && ` · ${item.location}`}</p>
          {item.impactLine && <p>{item.impactLine}</p>}
          {item.impactLines?.map((line) => <p key={line}>{line}</p>)}
          {item.highlights && <ul className={styles.bullets}>{item.highlights.map((line) => <li key={line}>{line}</li>)}</ul>}
        </li>
      ))}
    </ul>
  );
}

const skillProjects: Partial<Record<keyof typeof skills, [string, string]>> = {
  "Systems & Core Languages": ["mapreduce-framework", "Distributed MapReduce Framework"],
  "Backend & Distributed Systems": ["mapreduce-framework", "Distributed MapReduce Framework"],
  "Frameworks & Product Engineering": ["fairshare", "FairShare"],
  "Frontend & UI": ["holocron-timeline-engine", "Holocron Timeline Engine"],
  "Delivery, Testing & Observability": ["agent-context-compaction", "Agent Context Compaction"],
  "Data & Persistence": ["fairshare", "FairShare"],
};

export function RedesignSection({ section }: { section: keyof typeof sectionTitles }) {
  return (
    <>
      <h1>{sectionTitles[section]}</h1>
      {section === "experience" && (
        <>
          <section><h2>Work</h2><Timeline items={experienceTimelineItems} /></section>
          <section><h2>Education</h2><Timeline items={educationTimelineItems} /></section>
        </>
      )}
      {section === "about" && (
        <div className={styles.profile}>
          <div>
            <p>I’m Pratyush, a software engineer focused on backend reliability, distributed systems, and performance. I like tracing a slow or unreliable system back to the part that actually needs to change.</p>
            <p>Previously, I worked on production services at Enphase Energy. I’m pursuing an MS in Computer Science at Penn State, where I’ve been exploring how to measure the performance and reliability of distributed systems and tool-using agents.</p>
          </div>
          <Image src="/self_portrait.webp" alt="Pratyush Kumar" width={200} height={200} />
        </div>
      )}
      {section === "skills" && (
        <ul className={styles.rows}>
          {Object.entries(skills).map(([name, group]) => {
            const project = skillProjects[name as keyof typeof skills];
            return (
              <li key={name}>
                <h2>{name}</h2>
                <p>{group.items.join(", ")}</p>
                {project && <Link href={`/projects/${project[0]}`}>{project[1]}</Link>}
              </li>
            );
          })}
        </ul>
      )}
      {section === "reading" && (
        <>
          {readingGroups.map((group) => (
            <section key={group.name}>
              <h2>{group.name}</h2>
              <ul className={styles.rows}>
                {group.papers.map((paper) => (
                  <li key={paper.title}>
                    <h3><a href={paper.url}>{paper.title}</a></h3>
                    <p>{paper.takeaway}</p>
                    <details><summary>More notes</summary><p>{paper.idea}</p><p>{paper.question}</p></details>
                  </li>
                ))}
              </ul>
            </section>
          ))}
          <section>
            <h2>IoT systems</h2>
            <ul className={styles.rows}>
              {iotPapers.map((paper) => (
                <li key={paper.title}><h3><a href={paper.url}>{paper.title}</a></h3><p>{paper.summary}</p></li>
              ))}
            </ul>
          </section>
        </>
      )}
      {section === "contact" && (
        <>
          <p>Have a backend, systems, or performance problem you’d like to discuss? Send me an email.</p>
          <ul className={styles.bullets}>
            <li><a href={email}>pratyushkum4@gmail.com</a></li>
            <li><a href="https://linkedin.com/in/pratyushkumar123">LinkedIn</a></li>
            <li><a href="https://github.com/PratypartyY2K">GitHub</a></li>
          </ul>
        </>
      )}
    </>
  );
}

export function RedesignCaseStudy({ project }: { project: ProjectCaseStudy }) {
  return (
    <article>
      <Link href="/projects">← All projects</Link>
      <p className={styles.meta}>{project.eyebrow}</p>
      <h1>{project.title}</h1>
      <p className={styles.lead}>{project.summary}</p>
      <p>{project.whyItMatters}</p>
      <p>{project.role}</p>
      <p><a href={project.githubUrl}>View repository</a></p>
      <dl className={styles.results}>
        {project.impact.map(({ label, value }) => (
          <div key={label}><dt>{label}</dt><dd>{value}</dd></div>
        ))}
      </dl>
      <section>
        <h2>Technical approach</h2>
        <p className={styles.meta}>{project.stack.join(" · ")}</p>
        {project.architecture.map((line) => <p key={line}>{line}</p>)}
      </section>
      <section>
        <h2>Engineering challenges</h2>
        {project.hardProblems.map(({ title, detail }) => (
          <div key={title}><h3>{title}</h3><p>{detail}</p></div>
        ))}
      </section>
      {[
        { title: "Results", items: project.results },
        { title: "Validation and limitations", items: project.reliability },
        { title: "Tradeoffs", items: project.tradeoffs },
      ].map(({ title, items }) => (
        <section key={title}>
          <h2>{title}</h2>
          <ul className={styles.bullets}>{items.map((item) => <li key={item}>{item}</li>)}</ul>
        </section>
      ))}
    </article>
  );
}
