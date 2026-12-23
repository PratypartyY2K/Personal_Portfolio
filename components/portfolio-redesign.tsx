import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { educationTimelineItems, experienceTimelineItems, type TimelineItem } from "./experience/ExperienceTimeline";
import { iotPapers, readingGroups } from "./reading-section";
import { skills } from "./skills-section";
import { HolocronPreview } from "./holocron-preview";
import { RedesignThemeToggle } from "./redesign-theme-toggle";
import { projectCards, type ProjectCardData, type ProjectCaseStudy, type ProjectSlug } from "@/lib/projects";
import styles from "./portfolio-redesign.module.css";

const email = "mailto:pratyushkum4@gmail.com";
const featured = projectCards.filter((project) => project.featured);
type ReadingPaper = (typeof iotPapers)[number] & Partial<Pick<
  (typeof readingGroups)[number]["papers"][number], "topic" | "idea" | "takeaway" | "question"
>>;

const readingShelves: { name: string; papers: ReadingPaper[] }[] = [
  ...readingGroups,
  { name: "IoT systems", papers: iotPapers },
];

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
          <RedesignThemeToggle />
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
      <div className={styles.hero}>
        <div>
          <h1>Hello there<span>.</span></h1>
          <p className={styles.lead}>I’m Pratyush Kumar, a backend and distributed systems engineer.</p>
          <p>I like figuring out why systems slow down. I also like Star Wars enough to build a graph engine for its timelines.</p>
          <div className={styles.actions}>
            <Link href="/projects" className={styles.primary}>Explore my work</Link>
            <Link href="/experience">Experience</Link>
          </div>
        </div>
        <figure className={styles.skyline}>
          <Image src="/pratyush-skyline.webp" alt="Pratyush in front of the Manhattan skyline" width={1440} height={1080} sizes="(max-width: 680px) 100vw, 495px" preload />
          <figcaption>Manhattan skyline</figcaption>
        </figure>
      </div>
      <section id="projects" aria-labelledby="featured-heading">
        <h2 id="featured-heading">Featured work</h2>
        <ProjectList projects={featured} />
        <Link href="/projects">All projects <span aria-hidden="true">→</span></Link>
      </section>
      <section className={styles.personalProject}>
        <h2><Link href="/projects/holocron-timeline-engine">Holocron Timeline Engine <span aria-hidden="true">↗</span></Link></h2>
        <p>What happens to a Star Wars timeline when you remove one event? Follow the consequences through the graph.</p>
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
    <ul className={`${styles.rows} ${styles.timeline}`}>
      {items.map((item) => (
        <li key={item.title}>
          <p className={styles.meta}>{item.date}</p>
          <div>
            <h3>{item.title}</h3>
            {item.location && <p className={styles.meta}>{item.location}</p>}
            {item.impactLine && <p>{item.impactLine}</p>}
            {item.impactLines?.map((line) => <p key={line}>{line}</p>)}
            {item.highlights && <ul className={styles.bullets}>{item.highlights.map((line) => <li key={line}>{line}</li>)}</ul>}
          </div>
        </li>
      ))}
    </ul>
  );
}

const skillProjects: Record<keyof typeof skills, { slug: ProjectSlug; example: string }> = {
  "Systems & Core Languages": {
    slug: "mapreduce-framework",
    example: "Traced a C++ reducer bottleneck through EC2 performance sweeps.",
  },
  "Backend & Distributed Systems": {
    slug: "distributed-key-value-store",
    example: "Built a quorum-based store and measured tail latency during crash experiments.",
  },
  "Frameworks & Product Engineering": {
    slug: "fairshare",
    example: "Built expense, ledger, and settlement flows with Spring Boot and Next.js.",
  },
  "Frontend & UI": {
    slug: "holocron-timeline-engine",
    example: "Built timeline and simulation views for exploring causal dependencies.",
  },
  "Delivery, Testing & Observability": {
    slug: "app-aware-clipboard",
    example: "Automated regression checks for clipboard capture, privacy controls, and persistence.",
  },
  "Data & Persistence": {
    slug: "holocron-timeline-engine",
    example: "Used Neo4j to model dependencies and traverse the effects of removing an event.",
  },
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
            <p>I’m a Star Wars fan. <Link href="/projects/holocron-timeline-engine">Holocron</Link> grew out of a question I wanted to explore for fun: what happens to a timeline when one event never takes place?</p>
          </div>
          <Image src="/self_portrait.webp" alt="Pratyush Kumar" width={200} height={200} />
        </div>
      )}
      {section === "skills" && (
        <ul className={styles.skillGrid}>
          {Object.entries(skills).map(([name, { items }]) => {
            const project = skillProjects[name as keyof typeof skills];
            const card = projectCards.find(({ caseStudySlug }) => caseStudySlug === project.slug);
            return (
              <li key={name}>
                <h2>{name}</h2>
                <ul className={styles.skillTerms} aria-label="Tools and techniques">
                  {items.map((item) => <li key={item}>{item}</li>)}
                </ul>
                <div className={styles.skillExample}>
                  <p>{project.example}</p>
                  {card && <Link href={`/projects/${project.slug}`}>{card.title} <span aria-hidden="true">↗</span></Link>}
                </div>
              </li>
            );
          })}
        </ul>
      )}
      {section === "reading" && (
        <>
          {readingShelves.map((group) => (
            <section key={group.name}>
              <h2>{group.name}</h2>
              <ul className={styles.paperGrid}>
                {group.papers.map((paper) => (
                  <li key={paper.title}>
                    <article className={styles.paperCard}>
                      <div className={styles.paperCover}>
                        {paper.topic && <p className={styles.paperTopic}>{paper.topic}</p>}
                        <h3><a href={paper.url}>{paper.title}</a></h3>
                        <p>{paper.subtitle}</p>
                      </div>
                      <div className={styles.paperBody}>
                        <p>{paper.summary}</p>
                        {paper.idea && (
                          <details>
                            <summary>Reading notes</summary>
                            <dl>
                              <dt>Core idea</dt><dd>{paper.idea}</dd>
                              <dt>Takeaway</dt><dd>{paper.takeaway}</dd>
                              <dt>Open question</dt><dd>{paper.question}</dd>
                            </dl>
                          </details>
                        )}
                        <a className={styles.paperLink} href={paper.url} aria-label={`Read paper: ${paper.title}`}>
                          Read paper <span aria-hidden="true">↗</span>
                        </a>
                      </div>
                    </article>
                  </li>
                ))}
              </ul>
            </section>
          ))}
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
      {project.slug === "holocron-timeline-engine" && <HolocronPreview />}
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
