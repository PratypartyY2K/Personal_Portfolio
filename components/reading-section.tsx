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

export const readingGroups = [
  { name: "ML systems", papers: systemsPapers },
  { name: "Inference and memory", papers: [
    {
      title: "PagedAttention",
      subtitle: "Efficient Memory Management for Large Language Model Serving with PagedAttention",
      url: "https://arxiv.org/abs/2309.06180",
      topic: "KV cache",
      summary: "Why reserve room for an entire answer before the first token arrives?",
      idea: "vLLM maps logical blocks of attention keys and values to physical blocks allocated as a sequence grows.",
      takeaway: "Two requests can share a prefix while their answers grow independently. The last block of each answer can still waste space.",
      question: "How does block size affect memory waste and throughput when answer lengths vary widely?",
    },
    {
      title: "Sarathi-Serve",
      subtitle: "Taming Throughput-Latency Tradeoff in LLM Inference with Sarathi-Serve",
      url: "https://www.usenix.org/conference/osdi24/presentation/agrawal",
      topic: "Scheduling",
      summary: "Why can one long prompt make an answer already streaming to another user pause?",
      idea: "Sarathi-Serve splits prompt processing into chunks and schedules them alongside ongoing token generation.",
      takeaway: "Smaller chunks shorten the work between successive tokens, but can make prompt processing less efficient.",
      question: "Which chunk size keeps gaps between tokens short during a burst of long prompts?",
    },
    {
      title: "FlexGen",
      subtitle: "High-Throughput Generative Inference of Large Language Models with a Single GPU",
      url: "https://arxiv.org/abs/2303.06865",
      topic: "Offloading",
      summary: "How can a single GPU run a model larger than its memory?",
      idea: "FlexGen plans where weights, activations and attention state live across GPU memory, CPU memory and disk. It processes batches in blocks to reuse weights across requests.",
      takeaway: "A large batch spreads transfer costs across many outputs. A single user may still wait a long time for the first token.",
      question: "How many requests must be waiting before batching pays for the extra data movement?",
    },
    {
      title: "LIMINAL",
      subtitle: "Exploring the Frontiers of LLM Decode Performance",
      url: "https://arxiv.org/abs/2507.14397",
      topic: "Performance modeling",
      summary: "What limits the speed of generating the next token?",
      idea: "LIMINAL models hardware limits on decoding, accounting for computation, memory traffic and communication across devices.",
      takeaway: "A performance bound depends on what work can overlap. Adding devices may reduce local work while increasing communication.",
      question: "How close can a real deployment get to the bound when experts receive uneven numbers of tokens?",
    },
  ] },
  { name: "Hardware and benchmarking", papers: [
    {
      title: "Newton",
      subtitle: "A DRAM-maker’s Accelerator-in-Memory (AiM) Architecture for Machine Learning",
      url: "https://ieeexplore.ieee.org/document/9251855",
      topic: "In-memory computing",
      summary: "What if the processor could leave the weights in DRAM?",
      idea: "Newton places arithmetic units near DRAM banks so they can perform matrix–vector operations using data already in memory.",
      takeaway: "The benefit depends on how much data would otherwise cross the memory interface. Work that stays on the host still counts toward runtime.",
      question: "How does increasing batch size change the advantage over a GPU that can reuse weights?",
    },
    {
      title: "SambaNova SN40L",
      subtitle: "Scaling the AI Memory Wall with Dataflow and Composition of Experts",
      url: "https://arxiv.org/abs/2405.07518",
      topic: "Dataflow architecture",
      summary: "How can a system keep a large collection of specialized models available?",
      idea: "SN40L combines a reconfigurable dataflow processor with three memory tiers. Its composition of experts design routes a request to a specialized model.",
      takeaway: "Capacity determines which models fit. The pattern of requests determines how often the system needs to move their weights.",
      question: "What happens to tail latency when traffic suddenly shifts to a rarely used expert?",
    },
    {
      title: "PBench",
      subtitle: "Workload Synthesizer with Real Statistics for Cloud Analytics Benchmarking",
      url: "https://arxiv.org/abs/2506.16379",
      topic: "Cloud analytics",
      summary: "How much of a production workload can a benchmark reproduce from statistics?",
      idea: "PBench uses workload statistics to synthesize queries for benchmarking cloud analytics systems.",
      takeaway: "Two workloads can have similar typical queries but put very different pressure on the system when their most expensive queries overlap.",
      question: "Do the same query plans cause the longest delays in the original and synthetic workloads?",
    },
  ] },
  { name: "AI security and confidential computing", papers: [
    {
      title: "Graviton",
      subtitle: "Trusted Execution Environments on GPUs",
      url: "https://www.usenix.org/conference/osdi18/presentation/volos",
      topic: "GPU isolation",
      summary: "What does it cost to move data into a protected GPU workload?",
      idea: "Graviton uses the GPU command processor to isolate execution and protect memory from an untrusted host operating system.",
      takeaway: "Small transfers can leave GPU cores idle during encryption. Large transfers make the total cost of protecting each byte more visible.",
      question: "How much application time would a dedicated transfer engine save across different copy sizes?",
    },
    {
      title: "Confidential Inference Systems",
      subtitle: "Design Principles and Security Risks",
      url: "https://www-cdn.anthropic.com/8bdb51c584ff7c2eaa286e44311b0a45b57c3ec4.pdf",
      topic: "Anthropic whitepaper",
      summary: "How do you diagnose a slow service when its inputs must stay private?",
      idea: "The whitepaper traces how prompts and weights move through a confidential inference service, including key delivery and the software running inside the protected environment.",
      takeaway: "Protecting model weights and protecting user prompts are separate guarantees. Debugging tools can expose either one.",
      question: "Could coarse memory and utilization metrics help diagnose failures without revealing individual prompt lengths?",
    },
    {
      title: "Securing AI Agents with Information-Flow Control",
      subtitle: "Tracking trust and confidentiality across tool calls",
      url: "https://arxiv.org/abs/2505.23643",
      topic: "Agent security",
      summary: "What should an agent be allowed to do after reading an untrusted document?",
      idea: "The system tracks how information flows through an agent and checks proposed actions against security policies.",
      takeaway: "A document can supply facts for a summary without having the authority to change who receives it.",
      question: "Which everyday tasks would require a user to explicitly approve a change in trust?",
    },
    {
      title: "Defeating Prompt Injections by Design",
      subtitle: "Separating planning from execution in CaMeL",
      url: "https://arxiv.org/abs/2503.18813",
      topic: "Agent security",
      summary: "Can an agent use information from an email without following instructions inside it?",
      idea: "CaMeL separates the model that plans actions from the model that reads untrusted content. An interpreter enforces policies on how values can be used.",
      takeaway: "The distinction becomes concrete when an email supplies a meeting time. Reading that time and choosing whom to invite require different permissions.",
      question: "How often would a calendar assistant need clarification when the intended guests appear only in the email?",
    },
  ] },
];

export const iotPapers = [
  {
    title: "FingerIO",
    subtitle: "Using Active Sonar for Fine-Grained Finger Tracking",
    url: "https://fingerio.cs.washington.edu/",
    summary: "FingerIO tracks a moving finger from echoes picked up by a device’s microphones, turning the space beside a phone into an input surface.",
  },
  {
    title: "Millimeter Wave Communications",
    subtitle: "From Point-to-Point Links to Agile Network Connections",
    url: "https://web.cs.ucla.edu/~omid/Papers/Hotnets16b.pdf",
    summary: "Narrow beams help millimeter-wave signals reach a receiver. The challenge is finding the right direction quickly as devices move or switch peers.",
  },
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
        I’m reading about how systems move data, share hardware and protect private information. Each open question is an idea for a future experiment.
      </p>

      {readingGroups.map(({ name, papers }) => (
        <details key={name} open={papers === systemsPapers} className="[&[open]>summary>svg]:rotate-180 mt-6 border-t border-slate-200 pt-5 dark:border-slate-800">
          <summary className="flex cursor-pointer list-none items-center gap-3 text-xl font-semibold text-slate-900 dark:text-white [&::-webkit-details-marker]:hidden">
            {name}
            <span className="accent-text ml-auto text-sm">{papers.length}</span>
            <ChevronDown size={18} aria-hidden className="shrink-0" />
          </summary>
          <div className="mt-5 grid items-start gap-5 lg:grid-cols-3">
            {papers.map((paper) => (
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
                <a href={paper.url} target="_blank" rel="noreferrer" aria-label={`Read paper — ${paper.title}`} className="accent-text mt-5 inline-flex items-center gap-2 text-sm font-semibold hover:underline">
                  Read paper <ArrowUpRight size={15} aria-hidden />
                </a>
              </article>
            ))}
          </div>
        </details>
      ))}

      <div className="mt-12 border-t border-slate-200 pt-8 dark:border-slate-800">
        <h3 className="text-xl font-semibold text-slate-900 dark:text-white">IoT &amp; wireless systems</h3>
        <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">Short notes on sensing and communication.</p>
        <div className="mt-5 grid gap-5 lg:grid-cols-3">
          {iotPapers.map((paper) => (
            <article key={paper.title} className="flex flex-col rounded-2xl border border-slate-200 bg-white/70 p-5 dark:border-slate-800 dark:bg-slate-900/40 sm:p-6">
              <h4 className="text-base font-semibold text-slate-900 dark:text-white">{paper.title}</h4>
              <p className="mt-2 text-xs leading-5 text-slate-500 dark:text-slate-400">{paper.subtitle}</p>
              <p className="mb-5 mt-3 text-sm leading-7 text-slate-600 dark:text-slate-300">{paper.summary}</p>
              <a href={paper.url} target="_blank" rel="noreferrer" aria-label={`Read paper — ${paper.title}`} className="accent-text mt-auto inline-flex items-center gap-2 text-sm font-semibold hover:underline">
                Read paper <ArrowUpRight size={15} aria-hidden />
              </a>
            </article>
          ))}
        </div>
      </div>
    </SectionContainer>
  );
}
