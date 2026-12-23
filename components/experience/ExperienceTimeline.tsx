export interface TimelineItem {
  date: string;
  title: string;
  location?: string;
  impactLine?: string;
  impactLines?: string[];
  description?: string;
  tech?: string[];
  highlights?: string[];
}

export const educationTimelineItems: TimelineItem[] = [
  {
    date: "Aug 2025 — May 2027",
    title: "The Pennsylvania State University — MS in Computer Science",
    location: "State College, PA",
    impactLines: [
      "GPA: 3.79 / 4.0",
      "Focus: Distributed systems, Inference Engineering, and High-Performance Computing",
    ],
    highlights: [
      "Built a distributed C++ MapReduce engine and used EC2 benchmarks to trace a scaling bottleneck to lock contention in the reducer",
      "Evaluated agent context compaction using controlled replays. Estimated active context shrank by 87-90%, while fewer final tasks completed correctly under the tested generation budget",
      "Investigated acoustic material classification with COMSOL simulations and smartphone recordings, comparing model performance at held-out recording angles and testing transfer from simulation to real audio",
      "Benchmarked matrix multiplication across OpenMP, CUDA, and cuBLAS, using roofline analysis to distinguish memory bandwidth limits from compute limits",
      "Implemented linearizable reads and writes in a quorum-based C++ key-value store and measured tail latency under replica failures on EC2",
    ],
  },
  {
    date: "Jul 2019 — May 2023",
    title:
      "Vellore Institute of Technology — BTech in Computer Science and Engineering",
    location: "Vellore, India",
    impactLines: [
      "GPA: 3.5 / 4.0",
      "Focus: systems, networks, cryptography, and core computer science fundamentals",
    ],
    highlights: [
      "Built a capstone around selective region and partial face-image encryption",
      "Coursework included algorithms, operating systems, database systems, computer networks, and data structures",
    ],
  },
];

export const experienceTimelineItems: TimelineItem[] = [
  {
    date: "Aug 2026 — Dec 2026",
    title: "Penn State — Graduate Teaching Assistant",
    location: "State College, PA",
    impactLine:
      "Delivered lectures and led recitations for CMPSC 201 (C++ for Engineers)",
    highlights: [
      "Designed quizzes, exams, and assignments and wrote grading rubrics for each",
      "Supervised a team of three learning assistants and coordinated grading and feedback for 100+ students",
    ],
  },
  {
    date: "Aug 2025 — May 2026",
    title: "Penn State — Graduate Learning Assistant",
    location: "State College, PA",
    impactLine:
      "Improved algorithmic proficiency for 60+ students by facilitating weekly lab sessions and real-time debugging support in C++ and MATLAB",
    highlights: [
      "Led guided problem-solving sessions that helped students debug faster and build stronger systems-programming intuition",
      "Provided structured feedback during labs and office hours to improve student confidence and assignment quality",
    ],
  },
  {
    date: "Jan 2023 — Jul 2025",
    title: "Enphase Energy — Software Engineer",
    location: "Bangalore, India",
    impactLine:
      "Reduced production integration failures by 25% by improving microservice reliability and applying TDD for systems serving 5,500+ daily users",
    tech: [
      "Java",
      "Ruby on Rails",
      "PostgreSQL",
      "Jenkins",
      "SonarQube",
      "DataDog",
      "RSpec",
    ],
    highlights: [
      "Optimized API performance and SQL query efficiency by fixing bottlenecks surfaced through DataDog monitoring, reducing database load",
      "Decreased manual regression testing by 50% by integrating quality gates into Jenkins CI/CD and tightening engineering standards",
      "Reduced onboarding ramp-up time by 65% by automating legacy workflows and mentoring new engineers on production systems",
      "Contributed to global compliance features that helped support product expansion into European markets",
    ],
  },
  {
    date: "Aug 2021 — Jan 2022",
    title: "Acies Consulting — Full-Stack Developer Intern",
    location: "Mumbai, India",
    impactLine:
      "Built workflow automation and data tooling that accelerated financial operations and improved backend interoperability",
    tech: [
      "Django",
      "JavaScript",
      "AJAX",
      "Python",
      "MySQL",
      "PostgreSQL",
      "Redis",
      "BeautifulSoup",
    ],
    highlights: [
      "Accelerated financial workflow setup from 3 days to 30 minutes by building interactive JavaScript and AJAX components for data operations",
      "Architected pluggable backend connectors so users could route workloads across MySQL, PostgreSQL, and Redis targets",
      "Automated stock-metric documentation with a Python and BeautifulSoup scraping pipeline for Yahoo Finance data",
    ],
  },
];

interface TimelineListProps {
  items: TimelineItem[];
  listId: string;
  openItem: string | null;
  onToggle: (itemId: string) => void;
}

export function TimelineList({
  items,
  listId,
  openItem,
  onToggle,
}: TimelineListProps) {
  return (
    <div className="space-y-8 lg:space-y-12">
      {items.map((item, index) => {
        const itemId = `${listId}-${index}`;
        const detailsId = `${itemId}-details`;
        const isOpen = openItem === itemId;
        const detailCount =
          (item.description ? 1 : 0) + (item.highlights?.length ?? 0);
        const hasDetails = detailCount > 0 || Boolean(item.tech?.length);

        const details = (
          <>
            {item.description ? (
              <p className="mt-3 text-[13px] leading-6 text-slate-600 dark:text-slate-300/90">
                {item.description}
              </p>
            ) : null}

            {item.highlights && item.highlights.length > 0 ? (
              <ul className="ml-3 mt-4 list-none space-y-2">
                {item.highlights.map((highlight) => (
                  <li key={highlight} className="flex items-start gap-3">
                    <span
                      className="accent-dot mt-2 h-2 w-2 flex-shrink-0 rounded-full"
                      aria-hidden
                    />
                    <p className="text-[13px] leading-6 text-slate-700 dark:text-slate-200">
                      {highlight}
                    </p>
                  </li>
                ))}
              </ul>
            ) : null}

            {item.tech && item.tech.length ? (
              <div className="mt-4 flex flex-wrap gap-2">
                {item.tech.map((technology) => (
                  <span
                    key={technology}
                    className="accent-chip rounded-md border px-2 py-1 text-xs"
                  >
                    {technology}
                  </span>
                ))}
              </div>
            ) : null}
          </>
        );

        return (
          <article
            key={item.title}
            className="relative border-l border-slate-200 pl-6 dark:border-slate-700"
          >
            <div className="accent-dot absolute -left-[7px] top-2 h-3 w-3 rounded-full" />

            <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
              {item.date}
            </p>
            <h3 className="mt-1 text-lg font-semibold text-slate-900 dark:text-slate-100">
              {item.title}
            </h3>
            {item.location ? (
              <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                {item.location}
              </p>
            ) : null}

            {item.impactLine ? (
              <p className="mt-3 text-[13px] font-semibold leading-6 text-slate-700 dark:text-slate-200">
                {item.impactLine}
              </p>
            ) : null}

            {item.impactLines && item.impactLines.length ? (
              <p className="mt-3 text-[13px] font-semibold leading-6 text-slate-700 dark:text-slate-200">
                {item.impactLines.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
              </p>
            ) : null}

            {hasDetails ? (
              <>
                <button
                  type="button"
                  className="accent-outline mt-4 inline-flex min-h-11 items-center rounded-full border border-slate-200 bg-white/75 px-4 py-2 text-xs font-semibold text-slate-700 transition dark:border-slate-700 dark:bg-slate-900/60 dark:text-slate-200 lg:hidden"
                  aria-expanded={isOpen}
                  aria-controls={detailsId}
                  onClick={() => onToggle(itemId)}
                >
                  {isOpen
                    ? "Hide details"
                    : `View ${detailCount || "technical"} detail${detailCount === 1 ? "" : "s"}`}
                  <span
                    aria-hidden
                    className={`ml-2 transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`}
                  >
                    ↓
                  </span>
                </button>

                <div id={detailsId} className={isOpen ? "lg:hidden" : "hidden"}>
                  {details}
                </div>

                <div className="hidden lg:block">{details}</div>
              </>
            ) : null}
          </article>
        );
      })}
    </div>
  );
}
