import { ArrowUpRight, ChevronDown } from "lucide-react";

import { SectionContainer } from "./section-container";

const systemsPapers = [
  {
    title: "Mooncake",
    subtitle: "A KVCache-centric Disaggregated Architecture for LLM Serving",
    topic: "LLM serving · KV cache",
    url: "https://arxiv.org/abs/2407.00079",
    summary: "What changes when KV-cache reuse becomes a central concern of the serving system?",
    idea: "Mooncake separates prefill and decode resources and builds a distributed KV-cache pool using CPU memory and storage. Its scheduler considers cache locality alongside available compute, connecting prefix reuse with request placement.",
    takeaway: "A cache hit is only part of the story. Moving cached state and waiting for a busy instance can offset the computation saved. Cache placement, network transfer, and scheduling need to be considered together.",
    question: "When is it faster to transfer a cached prefix to a less busy instance than to wait where it is already available? A useful experiment would vary prefix length, reuse, and arrival rate while measuring first-token latency and transfer cost.",
  },
  {
    title: "Hermes",
    subtitle: "Algorithm-System Co-design for Efficient Retrieval-Augmented Generation At-Scale",
    topic: "RAG · Distributed retrieval",
    url: "https://michaeltshen.github.io/Files/Hermes.pdf",
    summary: "Looking beyond the model to the retrieval infrastructure behind large-scale RAG.",
    idea: "Hermes partitions a large datastore into similarity-based indices and uses hierarchical search to focus work on promising partitions. It also adjusts CPU frequency to exploit differences in work across nodes.",
    takeaway: "RAG performance depends on how the datastore is organized and searched, as well as how the model runs. Retrieval quality, search latency, and energy use belong in the same evaluation.",
    question: "How sensitive is the partitioning strategy to a changing query mix? An experiment could shift the workload over time and track retrieval recall, tail latency, and the cost of rebuilding indices.",
  },
  {
    title: "The Cost of Dynamic Reasoning",
    subtitle: "Demystifying AI Agents and Test-Time Scaling from an AI Infrastructure Perspective",
    topic: "AI agents · Test-time scaling",
    url: "https://arxiv.org/abs/2506.04301",
    summary: "Better answers have a systems cost—and the way extra reasoning is executed matters.",
    idea: "The paper examines resource use, latency, and energy across agent designs and test-time scaling strategies. It compares sequential and parallel reasoning, making the infrastructure cost of additional reasoning visible alongside answer quality.",
    takeaway: "Reasoning strategies should be compared under a shared resource budget. More reasoning steps or more candidate paths may improve quality, but they also change latency and the amount of concurrent work the system must serve.",
    question: "With a fixed GPU budget, should GPUs cooperate to accelerate one reasoning path or run multiple paths concurrently? Comparing these choices at matched answer quality would connect reasoning strategy with hardware parallelism.",
  },
];

const iotPapers = [
  {
    title: "UWHear",
    subtitle: "Through-wall Extraction and Separation of Audio Vibrations Using Wireless Signals",
    url: "https://ziqi.plus/papers/UWHear.pdf",
    summary: "Uses ultra-wideband radar to recover and separate sound-producing vibrations from multiple sources, including through walls. A different way to approach audio sensing through the objects that vibrate.",
  },
  {
    title: "Bringing IoT to Sports Analytics",
    subtitle: "iBall · Embedded sensing",
    url: "https://www.cse.psu.edu/~mkg31/papers/cricket-nsdi-2017.pdf",
    summary: "Combines sensors and wireless measurements inside a cricket ball to estimate its trajectory and spin. A useful example of fusing imperfect measurements to recover motion that one sensor cannot capture alone.",
  },
  {
    title: "Emotion Recognition Using Wireless Signals",
    subtitle: "EQ-Radio · Contactless sensing",
    url: "https://eqradio.csail.mit.edu/files/eqradio-paper.pdf",
    summary: "Extracts heartbeat timing from radio reflections and uses physiological features for emotion classification. It connects wireless signal processing with machine learning without requiring worn sensors.",
  },
];

export function ReadingSection() {
  return (
    <SectionContainer id="reading" ariaLabelledby="reading-heading" className="bg-slate-50 dark:bg-slate-950">
      <p className="accent-text text-xs font-semibold uppercase tracking-[0.22em]">Learning in public</p>
      <h2 id="reading-heading" className="mt-3 text-3xl font-semibold text-slate-900 dark:text-white">Reading Notes</h2>
      <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-600 dark:text-slate-300">
        Notes from my reading in ML systems and wireless sensing: the central ideas, systems tradeoffs, and questions to explore next. These are evolving learning notes; open questions are starting points for experiments.
      </p>

      <h3 className="mt-10 text-xl font-semibold text-slate-900 dark:text-white">ML systems</h3>
      <div className="mt-5 grid items-start gap-5 lg:grid-cols-3">
        {systemsPapers.map((paper) => (
          <article key={paper.title} className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900/70 sm:p-6">
            <p className="accent-text text-xs font-medium">{paper.topic}</p>
            <h4 className="mt-3 text-xl font-semibold text-slate-900 dark:text-white">{paper.title}</h4>
            <p className="mt-2 text-xs leading-5 text-slate-500 dark:text-slate-400">{paper.subtitle}</p>
            <p className="mt-4 text-sm leading-7 text-slate-600 dark:text-slate-300">{paper.summary}</p>
            <details className="group mt-5 border-t border-slate-200 pt-4 dark:border-slate-800">
              <summary className="accent-text flex cursor-pointer list-none items-center justify-between gap-3 rounded-sm text-sm font-semibold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 [&::-webkit-details-marker]:hidden">
                Explore notes
                <ChevronDown size={16} aria-hidden className="shrink-0 transition-transform group-open:rotate-180" />
              </summary>
              <dl className="mt-5 space-y-5 text-sm leading-7">
                {[["Core idea", paper.idea], ["Takeaway", paper.takeaway], ["Open question", paper.question]].map(([label, text]) => (
                  <div key={label}>
                    <dt className="font-semibold text-slate-900 dark:text-slate-100">{label}</dt>
                    <dd className="mt-1 text-slate-600 dark:text-slate-300">{text}</dd>
                  </div>
                ))}
              </dl>
            </details>
            <a href={paper.url} target="_blank" rel="noreferrer" aria-label={`Read the ${paper.title} paper`} className="accent-text mt-5 inline-flex items-center gap-2 text-sm font-semibold hover:underline">
              Read paper <ArrowUpRight size={15} aria-hidden />
            </a>
          </article>
        ))}
      </div>

      <div className="mt-12 border-t border-slate-200 pt-8 dark:border-slate-800">
        <h3 className="text-xl font-semibold text-slate-900 dark:text-white">IoT &amp; wireless sensing</h3>
        <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">Short notes on sensing the physical world.</p>
        <div className="mt-5 grid gap-5 lg:grid-cols-3">
          {iotPapers.map((paper) => (
            <article key={paper.title} className="flex flex-col rounded-2xl border border-slate-200 bg-white/70 p-5 dark:border-slate-800 dark:bg-slate-900/40 sm:p-6">
              <h4 className="text-base font-semibold text-slate-900 dark:text-white">{paper.title}</h4>
              <p className="mt-2 text-xs leading-5 text-slate-500 dark:text-slate-400">{paper.subtitle}</p>
              <p className="mb-5 mt-3 text-sm leading-7 text-slate-600 dark:text-slate-300">{paper.summary}</p>
              <a href={paper.url} target="_blank" rel="noreferrer" aria-label={`Read the ${paper.title} paper`} className="accent-text mt-auto inline-flex items-center gap-2 text-sm font-semibold hover:underline">
                Read paper <ArrowUpRight size={15} aria-hidden />
              </a>
            </article>
          ))}
        </div>
      </div>
    </SectionContainer>
  );
}
