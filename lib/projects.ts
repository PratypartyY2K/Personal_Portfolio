export type ProjectSlug =
  | "mapreduce-framework"
  | "fairshare"
  | "holocron-timeline-engine"
  | "agent-context-compaction"
  | "acoustic-material-classification"
  | "faithful-clinical-summarization"
  | "communication-avoiding-gemm"
  | "distributed-key-value-store"
  | "app-aware-clipboard"
  | "instructblip-image-captioning"
  | "ar-object-rendering-pipeline";

export interface ProjectCardData {
  title: string;
  featured?: boolean;
  label?: string;
  punchline: string;
  proof: string;
  bullets: string[];
  tech: string[];
  githubUrl: string;
  caseStudySlug: ProjectSlug;
}

export interface ProjectCaseStudy {
  slug: ProjectSlug;
  title: string;
  eyebrow: string;
  summary: string;
  whyItMatters: string;
  role: string;
  stack: string[];
  impact: Array<{ label: string; value: string }>;
  architecture: string[];
  hardProblems: Array<{ title: string; detail: string }>;
  results: string[];
  reliability: string[];
  tradeoffs: string[];
  githubUrl: string;
}

export const projectCards: ProjectCardData[] = [
  {
    featured: true,
    label: "Featured System",
    title: "Distributed MapReduce Framework",
    punchline:
      "C++ MapReduce engine deployed on EC2 with custom shuffle and performance tuning.",
    proof:
      "Identified and explained the reducer lock bottleneck behind major non-barrier slowdowns during AWS performance sweeps.",
    bullets: [
      "Built a distributed execution pipeline with mapper coordination, reducer services, and HDFS-backed output handling",
      "Implemented custom TCP shuffle with Protobuf serialization, bounded buffers, and optional barrier-based backpressure",
      "Ran AWS experiments across mapper counts, thread counts, and buffer sizes to isolate a reducer lock bottleneck",
    ],
    tech: ["C++", "gRPC", "Protobuf", "Concurrency", "AWS EC2", "HDFS"],
    githubUrl: "https://github.com/PratypartyY2K/cpp-mapreduce-framework",
    caseStudySlug: "mapreduce-framework",
  },
  {
    featured: true,
    label: "Featured Research",
    title: "Agent Context Compaction",
    punchline:
      "Study of how repeated context compaction affects tool-using agents’ accuracy and information retention.",
    proof:
      "In a 54-condition fixed-history replay, compaction reduced estimated active context by about 87–90%, while exact fact visibility and completed final-task accuracy fell under the tested generation budget.",
    bullets: [
      "Added synchronous and asynchronous small-model compaction to a MiroFlow agent, with snapshot merging and evidence checks",
      "Replayed six matched synthetic histories across zero to four compactions and measured context size, fact visibility, source quotations, and task completion",
      "Separated the controlled retention results from exploratory GAIA runs and request-scheduling measurements",
    ],
    tech: [
      "Python",
      "LLM Agents",
      "MiroFlow",
      "Context Compaction",
      "Evaluation",
    ],
    githubUrl: "https://github.com/PratypartyY2K/agent-context-compaction",
    caseStudySlug: "agent-context-compaction",
  },
  {
    title: "Acoustic Material Classification",
    punchline:
      "Research prototype using simulated and smartphone-recorded sound to classify materials.",
    proof:
      "Evaluated SVM and neural classifiers on COMSOL simulations and physical recordings; the current physical results use repeated views of the same objects, so generalization to new specimens remains untested.",
    bullets: [
      "Generated geometry-matched acoustic simulations for wood, steel, glass, and plastic and extracted channel-frequency-response features",
      "Recorded reflected audio with two smartphones across receiver orientations and compared SVM with a CFR-based neural model",
      "Tested simulation-to-recording adaptation and documented when transfer helped or hurt under different evaluation protocols",
    ],
    tech: [
      "Python",
      "COMSOL",
      "Acoustics",
      "SVM",
      "PyTorch",
      "Signal Processing",
    ],
    githubUrl:
      "https://github.com/PratypartyY2K/material-classification-using-acoustics-and-ml",
    caseStudySlug: "acoustic-material-classification",
  },
  {
    title: "FairShare",
    punchline:
      "Ledger-first expense tracker built for explainable balances, deterministic money handling, and safe retries.",
    proof:
      "Designed the system around persisted ledger effects, event history, and idempotent settlement confirmation instead of opaque balance calculators.",
    bullets: [
      "Built a Spring Boot backend and Next.js frontend for groups, expenses, ledgers, settlements, and history views",
      "Implemented equal, exact, percentage, and share-based splits with stable leftover-cent assignment and scale-2 money rules",
      "Added idempotent expense creation and settlement confirmation so retries cannot double-apply financially sensitive writes",
    ],
    tech: [
      "Java",
      "Spring Boot",
      "PostgreSQL",
      "Next.js",
      "TypeScript",
      "Ledger Design",
    ],
    githubUrl: "https://github.com/PratypartyY2K/faireshare-mono-repo",
    caseStudySlug: "fairshare",
  },
  {
    title: "Holocron Timeline Engine",
    punchline:
      "Graph-backed timeline system for causal traversal, break simulation, and world-state reconstruction.",
    proof:
      "Structured the backend around Neo4j traversals, chronology normalization, and request-scoped simulation logic instead of a shared in-memory graph.",
    bullets: [
      "Built a FastAPI backend, Next.js frontend, and Neo4j graph store to model events, entities, and causal dependencies",
      "Implemented what-if break simulation that propagates invalidation through downstream dependencies in topological order",
      "Reconstructed pre-event world state by replaying curated mutation history with checkpoints to reduce repeated replay cost",
    ],
    tech: [
      "FastAPI",
      "Next.js",
      "Neo4j",
      "Python",
      "TypeScript",
      "Graph Traversal",
    ],
    githubUrl: "https://github.com/PratypartyY2K/Holocron-Timeline-Engine",
    caseStudySlug: "holocron-timeline-engine",
  },
  {
    title: "Faithful Clinical Summarization",
    punchline:
      "Discharge-note summarization pipeline with a separate claim-level evaluation workflow.",
    proof:
      "Improved every reported overlap metric through narrative-only target filtering and built claim-level support, contradiction, and disagreement analysis beyond ROUGE alone.",
    bullets: [
      "The pipeline ingests and preprocesses MIMIC-III notes, trains the summarizer with QLoRA, and evaluates generated summaries",
      "A separate workflow trains a verifier to label individual claims as supported, contradicted, or unsupported by the source note",
      "The evaluation compares ROUGE and BERTScore with claim-level metrics and supports human annotation",
    ],
    tech: ["Python", "PyTorch", "QLoRA", "Gemma", "DeBERTa", "MIMIC-III"],
    githubUrl:
      "https://github.com/PratypartyY2K/faithful-clinical-summarization",
    caseStudySlug: "faithful-clinical-summarization",
  },
  {
    title: "Communication-Avoiding GEMM",
    punchline:
      "CPU and GPU matrix-multiplication study spanning cache-aware OpenMP, tiled CUDA execution, cuBLAS, and roofline analysis.",
    proof:
      "Measured about 15 TFLOP/s with cuBLAS and showed how tile size, launch overhead, cache behavior, and arithmetic intensity shape performance.",
    bullets: [
      "The benchmark compares naive and blocked CPU GEMM, a CAKE-inspired tiled GPU path, and a cuBLAS baseline",
      "The benchmark varies thread count and tile size for matrices up to 16,384 × 16,384, using an NVIDIA RTX A4500 for GPU runs",
      "Roofline analysis uses bandwidth measurements to distinguish memory-bound CPU behavior from compute-bound GPU execution",
    ],
    tech: ["CUDA", "C++", "cuBLAS", "OpenMP", "CMake", "Roofline Analysis"],
    githubUrl: "https://github.com/PratypartyY2K/cake-gemm-hpc",
    caseStudySlug: "communication-avoiding-gemm",
  },
  {
    title: "Distributed Key-Value Store (ABD)",
    punchline:
      "Quorum-based key-value store comparing linearizable ABD against a blocking baseline.",
    proof:
      "Benchmarked crash scenarios across 1, 3, and 5 replicas with latency instrumentation for concurrent workloads.",
    bullets: [
      "The ABD protocol uses timestamped values and majority quorums. Reads write the latest value back to a quorum",
      "The C++ client and replicas communicate over gRPC with Protobuf. A threaded load generator drives mixed read and write workloads",
      "The EC2 benchmark runs crash experiments across replica configurations and records p50, p95, and p99 latency",
    ],
    tech: ["C++", "gRPC", "Protobuf", "ABD Algorithm", "Distributed Systems"],
    githubUrl: "https://github.com/PratypartyY2K/distributed-key-value-store",
    caseStudySlug: "distributed-key-value-store",
  },
  {
    title: "App-Aware Clipboard Manager",
    punchline:
      "Clipboard history organized by source app, with sensitive-data controls and opt-in storage.",
    proof:
      "Focused on deterministic clipboard capture, app attribution, and privacy controls rather than superficial UI features.",
    bullets: [
      "PyQt6 captures clipboard changes as events. The app attributes clips to their source, deduplicates entries, and guards against feedback loops",
      "The app groups clips by source, applies heuristics to sensitive tokens, and optionally persists history in SQLite",
      "Automated tests cover capture, persistence, and UI interactions. CI reports coverage",
    ],
    tech: ["Python", "PyQt6", "SQLite", "pytest", "GitHub Actions"],
    githubUrl: "https://github.com/PratypartyY2K/app-aware-clipboard",
    caseStudySlug: "app-aware-clipboard",
  },
  {
    title: "InstructBLIP Image Captioning",
    punchline:
      "Vision-language experimentation toolkit for zero-shot evaluation and parameter-efficient Flickr8k fine-tuning.",
    proof:
      "Built reproducible zero-shot and QLoRA evaluation paths with multiple decoding strategies and standard caption-quality metrics.",
    bullets: [
      "The training pipeline fine-tunes InstructBLIP on the Flickr8k Karpathy split using 4-bit NF4 quantization and LoRA adapters",
      "The evaluator compares greedy and beam-search decoding using BLEU, ROUGE-L, CIDEr, and optional SPICE scoring",
      "The toolkit exports captions in COCO format and supports side-by-side comparisons with reference captions",
    ],
    tech: [
      "Python",
      "InstructBLIP",
      "QLoRA",
      "PyTorch",
      "Flickr8k",
      "COCO Eval",
    ],
    githubUrl: "https://github.com/PratypartyY2K/InstructBLIP_Improvement",
    caseStudySlug: "instructblip-image-captioning",
  },
  {
    title: "AR Object Rendering Pipeline",
    punchline:
      "Computer-vision pipeline that reconstructs a scene, finds a dominant plane, and renders a 3D object into video.",
    proof:
      "Implemented the geometry pipeline from plane fitting and coordinate-frame estimation through camera projection and frame-by-frame compositing.",
    bullets: [
      "The pipeline reads COLMAP reconstruction outputs and fits a dominant plane to the sparse 3D point cloud using RANSAC",
      "A plane-aligned coordinate frame anchors an icosahedron in the reconstructed scene",
      "The renderer projects the mesh through the recovered camera poses, rasterizes faces in depth order, and stitches the frames into a video",
    ],
    tech: ["Python", "OpenCV", "COLMAP", "NumPy", "RANSAC", "3D Geometry"],
    githubUrl: "https://github.com/PratypartyY2K/CSE_556_project_2",
    caseStudySlug: "ar-object-rendering-pipeline",
  },
];

const caseStudies: ProjectCaseStudy[] = [
  {
    slug: "agent-context-compaction",
    title: "What does an agent lose when its context shrinks by 90%?",
    eyebrow: "Agent Context Compaction · Research",
    summary:
      "Compacting a tool-using agent’s history cut its estimated active context by 87–90%. Under the tested generation budget, the agent also completed far fewer tasks correctly.",
    whyItMatters:
      "A short summary can preserve the gist of a tool response while dropping the number, source quotation, or calculation input the agent needs at the end. We measured those losses alongside the token savings.",
    role:
      "This team project extended MiroFlow with synchronous and asynchronous compaction and evaluated both modes using matched replays of tool histories.",
    stack: ["Python", "MiroFlow", "MiroThinker-8B", "Qwen2.5-1.5B"],
    impact: [
      { label: "Estimated active history", value: "About 3,418 tokens before compaction and 355–433 afterward" },
      { label: "Controlled evaluation", value: "54 replay conditions across six synthetic tool histories" },
      { label: "Completed and correct", value: "6/6 final tasks with full history and 0–1/6 per compacted condition group" },
    ],
    architecture: [
      "A smaller model summarizes the working history while preserving the original task. In synchronous mode, the agent waits for the summary before continuing.",
      "Asynchronous mode summarizes a saved snapshot while the agent can take one additional turn. At commit, it verifies the saved prefix and keeps the messages added after the snapshot alongside the summary.",
      "The evaluation replays the same tool observations for each matched case across a no-compaction control and one to four scheduled compactions in each mode. The six histories cover shipment certification and laboratory auditing.",
    ],
    hardProblems: [
      {
        title: "Keeping the evidence needed for the final answer",
        detail:
          "The compactor checks whether included quotations match observed tool output. A valid quotation can still leave out a necessary fact, so we tracked exact values, source-style quotations, and pairs of inputs required for a calculation.",
      },
      {
        title: "Distinguishing missing evidence from incomplete responses",
        detail:
          "Many standalone fact probes reached their 256-token output cap, including probes with full history. We measured visibility directly in the active context and scored final tasks separately, requiring a complete, parseable, fully correct JSON response within 1,024 generated tokens.",
      },
    ],
    results: [
      "All 24 directly recorded facts appeared in the full histories. After compaction, 15–18 of 24 remained visible as exact strings, depending on the schedule. The source-quotation proxy fell from 24/24 to 6/24 at every tested depth.",
      "For each mode, the number of completed and correct final tasks across one, two, three, and four compactions was 1, 0, 1, and 0 out of six. The full-history control completed all six correctly.",
      "Synchronous and asynchronous runs produced identical aggregate retention and accuracy results in this replay. Live scheduling latency remains a separate question.",
    ],
    reliability: [
      "All scheduled compaction commits succeeded in the completed replay. Each matched case used the same ordered tool observations and ground truth.",
      "The 54 conditions reuse six synthetic histories. Compaction count, checkpoint timing, and the evidence available at each checkpoint vary together, so the replay cannot isolate the effect of count alone.",
    ],
    tradeoffs: [
      "The tested configuration traded large context savings for a sharp drop in completed, correct answers. I would evaluate a compaction policy against the evidence required by the final task and report completion alongside token savings.",
      "A follow-up would vary checkpoint timing and output budget independently, then test retention and latency on live agent runs.",
    ],
    githubUrl: "https://github.com/PratypartyY2K/agent-context-compaction",
  },
  {
    slug: "acoustic-material-classification",
    title: "Can two phones tell what a surface is made of?",
    eyebrow: "Acoustic Material Classification · Research",
    summary:
      "One phone played a known signal while a second recorded how it changed near a target. A neural classifier reached 94% accuracy across four classes at held-out receiver orientations using repeated recordings of the same objects.",
    whyItMatters:
      "A simulator can generate labeled acoustic data more cheaply than repeated physical measurements. The question was whether that data would actually improve a classifier trained on smartphone recordings.",
    role:
      "This team project built the simulation and recording pipelines, compared a support vector machine with a neural classifier, and evaluated when transferring from simulation helped or hurt.",
    stack: ["Python", "COMSOL", "Signal Processing", "SVM", "PyTorch"],
    impact: [
      { label: "Simulation", value: "250 geometries with four materials and geometry-matched rigid references" },
      { label: "Physical measurements", value: "125 recordings across five receiver orientations, including a no-object control" },
      { label: "Held-out orientations", value: "94% neural classifier accuracy on four classes using the same objects" },
    ],
    architecture: [
      "COMSOL models wood, steel, glass, and plastic. A rigid reference for each geometry helps reduce geometry-related variation in the simulated frequency response.",
      "One smartphone plays a chirp and broadband noise while the second records at five orientations. The transmitter and target stay fixed. The physical dataset includes wood, fridge metal, plastic, cloth, and a no-object control.",
      "The pipeline aligns each recording with the transmitted signal and estimates the channel frequency response. That response captures direct sound, reflections, and the response of the speaker and microphone.",
    ],
    hardProblems: [
      {
        title: "Finding a useful signal in the room response",
        detail:
          "The no-object control still contained energy in the expected echo window. Broadband alignment improved repeatability, and features from the full channel outperformed features restricted to the presumed echo.",
      },
      {
        title: "Making the simulation comparison fair",
        detail:
          "The transfer evaluation used three shared classes and treated the fridge surface as a provisional stand-in for steel. We compared models trained on recordings alone with models adapted from simulation using nested evaluation.",
      },
    ],
    results: [
      "On held-out simulation geometries, the support vector machine reached 93.50% accuracy and the neural classifier reached 87.83%. On held-out physical orientations, they reached 88% and 94%, respectively. The physical task used cloth in place of glass.",
      "The main transfer protocol reduced neural accuracy from 91.11% to 78.22% in the original run and from 85.78% to 80.89% in the HPC reproduction. Weighted pooling of simulated and physical data did not improve the support vector machine.",
      "The revised neural protocol moved from 87.11% with physical data alone to 86.67% with adaptation in the original run. In the HPC reproduction it moved from 88.44% to 90.22%. The direction changed across environments, and the cause remains unresolved.",
    ],
    reliability: [
      "The HPC reproduction matched the original held-out simulation and four-class physical scores. Neural results average three training seeds.",
      "Holding out receiver orientations tests a change in recording angle for the same objects. Generalization to new specimens or independent recording sessions remains untested.",
    ],
    tradeoffs: [
      "The full-channel response was the strongest physical feature in this setup. It also carries information about the room, devices, and test objects, so its accuracy may change when those conditions change.",
      "The next test would freeze the models, record independent specimens and sessions, and include physical glass samples so the evaluation can test both generalization and transfer on better-matched labels.",
    ],
    githubUrl: "https://github.com/PratypartyY2K/material-classification-using-acoustics-and-ml",
  },
  {
    slug: "mapreduce-framework",
    title: "Distributed MapReduce Framework",
    eyebrow: "Case Study · Systems Performance",
    summary:
      "A distributed MapReduce framework in C/C++ that runs across EC2 instances with gRPC control, Protobuf-based shuffle records, and HDFS-backed output.",
    whyItMatters:
      "This is the clearest example of how I debug systems: measure first, find the actual bottleneck, and then change the design instead of guessing.",
    role: "Designed and implemented the framework end to end as part of graduate systems work, including evaluation across multiple cluster and buffer configurations.",
    stack: ["C++", "gRPC", "Protobuf", "AWS EC2", "HDFS", "pthreads"],
    impact: [
      {
        label: "Measured runtime",
        value: "About 38 seconds without a barrier versus 6 seconds with one on a large grep input",
      },
      {
        label: "Deployment",
        value: "Distributed across EC2 mapper, reducer, and master nodes",
      },
      {
        label: "Key insight",
        value:
          "More mapper concurrency slowed the job once the reducer became the bottleneck",
      },
    ],
    architecture: [
      "A master node coordinates workers and reducer instances over gRPC and loads runtime cluster configuration.",
      "Mapper workers run multi-threaded map logic, batch intermediate records, and stream them to the reducer over custom TCP shuffle channels.",
      "The reducer merges intermediate streams, invokes user-defined reduce functions, and writes final output to HDFS.",
    ],
    hardProblems: [
      {
        title: "Reducer lock contention in non-barrier mode",
        detail:
          "The reducer held the same mutex used by producer RPC handlers while parsing batches and calling reduce logic. That serialized the entire pipeline and made non-barrier mode dramatically slower on large runs.",
      },
      {
        title: "Scaling mapper count without overloading the reducer",
        detail:
          "Increasing mapper units from 1 to 4 increased shuffle pressure, socket activity, and reducer-side contention. The evaluation showed the reducer, not the mappers, was the real throughput limit.",
      },
      {
        title: "Buffer sizing and burst behavior",
        detail:
          "Larger buffers reduced flush frequency but also made the system burstier. Moderate buffer sizes delivered steadier flow once reducer lock scope and backpressure behavior were accounted for.",
      },
    ],
    results: [
      "Identified that barrier-off runs could become 6–7 times as long as barrier-on runs because the reducer serialized producer progress behind a shared lock.",
      "Found that adding more mapper units did not improve throughput once the single reducer saturated, which changed how I thought about scaling the system.",
      "Narrowed the best-performing configuration toward balanced mapper parallelism and moderate shuffle batch sizes instead of maxing out every concurrency knob.",
    ],
    reliability: [
      "Ran repeated evaluation sweeps across mapper counts, thread counts, buffer sizes, and barrier modes to compare means and variance rather than trusting one-off timings.",
      "Used bounded buffers and producer-consumer synchronization to avoid unbounded memory growth during shuffle pressure.",
      "Documented a concrete reducer-side fix: copy under lock, unlock, then parse and reduce outside the critical section.",
    ],
    tradeoffs: [
      "A single reducer simplified ordering and implementation, but it became the dominant scalability limit.",
      "TCP shuffle reduced overhead for bulk data transfer, but required explicit backpressure and concurrency management.",
      "Barrier mode improved stability under pressure, but reduced overlap between mappers and the reducer.",
    ],
    githubUrl: "https://github.com/PratypartyY2K/cpp-mapreduce-framework",
  },
  {
    slug: "fairshare",
    title: "FairShare",
    eyebrow: "Case Study · Backend Product Design",
    summary:
      "A ledger-first expense tracker that prioritizes explainable balances, deterministic money handling, and safe retries for financially sensitive writes.",
    whyItMatters:
      "Most expense apps stop at balances. I wanted a system that could explain every balance, preserve history, and avoid corrupting money movement when clients retry requests.",
    role: "Built the product architecture across a Spring Boot backend and Next.js frontend, with the backend centered on ledger effects, settlement flows, and explainability.",
    stack: [
      "Java 21",
      "Spring Boot",
      "PostgreSQL",
      "Flyway",
      "Next.js",
      "TypeScript",
    ],
    impact: [
      {
        label: "Money handling",
        value:
          "Deterministic scale-2 rounding with stable leftover-cent assignment",
      },
      {
        label: "Safety",
        value: "Idempotent expense creation and settlement confirmation",
      },
      {
        label: "Auditability",
        value:
          "Expense lifecycle events and confirmed transfers retained for explanation and history",
      },
    ],
    architecture: [
      "The backend stores groups, expenses, participant shares, ledger entries, confirmed transfers, and a thin event trail rather than treating balances as mutable standalone values.",
      "The frontend handles group workflows, ledger views, and history screens while the backend owns accounting correctness, transactional writes, and explanation endpoints.",
      "Schema changes flow through Flyway and the local system runs against PostgreSQL, with H2 used for automated tests.",
    ],
    hardProblems: [
      {
        title: "Deterministic rounding and leftover cents",
        detail:
          "Equal, percentage, and share-based splits all leave residue at scale 2. The system normalizes amounts, makes rounding explicit, and assigns leftover cents in a stable order so retries and updates do not reshuffle money between users.",
      },
      {
        title: "Safe retries on financially sensitive writes",
        detail:
          "Settlement confirmation and expense creation needed idempotency because duplicate writes immediately corrupt balances. I added explicit idempotency keys and confirmation IDs only where the correctness risk justified the complexity.",
      },
      {
        title: "Editing expenses without ledger drift",
        detail:
          "Expense updates recalculate target shares, compute deltas against prior state, and adjust ledger effects transactionally. The service takes a pessimistic lock on the expense row to serialize concurrent edits safely.",
      },
    ],
    results: [
      "Built a balance model that can answer not just 'who owes whom' but also 'why does this number exist?' by tracing expenses and transfers behind each user position.",
      "Kept the event history narrow enough to stay debuggable without committing the system to full event sourcing complexity.",
      "Verified the financially sensitive paths with integration tests around settlement confirmation, events, pagination, and auth policy.",
    ],
    reliability: [
      "Used Flyway migrations with Hibernate validation so schema drift fails fast rather than being silently patched at startup.",
      "Backed the main correctness paths with backend tests, including settlement confirmation, events and transfers, and pagination behavior.",
      "Chose a monolithic backend intentionally to keep accounting consistency inside straightforward transactions rather than spreading it across services too early.",
    ],
    tradeoffs: [
      "A monolith reduced domain isolation but simplified correctness for tightly coupled accounting logic.",
      "The system records event history for auditability, but stops short of full event sourcing to avoid unnecessary replay complexity.",
      "Caching was intentionally skipped in v1 to avoid invalidation bugs around edits, voids, and transfers before read latency became a proven issue.",
    ],
    githubUrl: "https://github.com/PratypartyY2K/faireshare-mono-repo",
  },
  {
    slug: "holocron-timeline-engine",
    title: "Holocron Timeline Engine",
    eyebrow: "Case Study · Graph Systems",
    summary:
      "A graph-backed timeline system that models events and causal dependencies in Neo4j, then supports traversal-heavy reads, break simulation, and world-state reconstruction.",
    whyItMatters:
      "This project let me work on a class of system that standard CRUD apps rarely touch: graph traversal, mutation replay, and simulation logic over request-scoped subgraphs.",
    role: "Built the full stack across a Next.js frontend, FastAPI backend, and Neo4j graph store, including traversal, validation, simulation, and replay logic.",
    stack: ["FastAPI", "Python", "Neo4j", "Next.js", "TypeScript", "Docker"],
    impact: [
      {
        label: "Core model",
        value:
          "Events as nodes, causal links as edges, state change represented through mutation relationships",
      },
      {
        label: "Simulation",
        value:
          "What-if break propagation through downstream dependencies in topological order",
      },
      {
        label: "Replay",
        value:
          "Universe state rebuilt from baseline state plus ordered prior mutations",
      },
    ],
    architecture: [
      "The frontend is a thin client over REST endpoints that render timelines, graph views, and simulation states.",
      "The FastAPI backend owns chronology normalization, traversal rules, break simulation, relationship validation, and world-state replay.",
      "Neo4j is the source of truth; the backend stays stateless with respect to graph topology and performs request-scoped traversal and simulation work.",
    ],
    hardProblems: [
      {
        title: "Chronology normalization across BBY/ABY boundaries",
        detail:
          "The backend stores chronology as signed integers with an internal zero so filtering, sorting, interval math, and replay can all work on a continuous numeric axis.",
      },
      {
        title: "Break simulation over downstream causal graphs",
        detail:
          "The simulation service computes a topological order over the downstream subgraph, then marks events as invalidated or unresolved based on surviving dependencies.",
      },
      {
        title: "State reconstruction without snapshotting every node",
        detail:
          "Instead of storing full snapshots on graph nodes, the system replays curated state mutations in chronology order and uses checkpoints to reduce repeated replay cost.",
      },
    ],
    results: [
      "Built a system that can answer dependency questions such as what must happen before an event and what breaks if one event is removed.",
      "Separated stateless read paths from ingestion and backfill jobs, which kept request handling simpler while preserving graph integrity.",
      "Used validation rules to reject invalid or contradictory relationships before they entered the graph.",
    ],
    reliability: [
      "Relationship writes validate endpoint existence, chronology rules, cycle constraints, and duplicate edges before persisting changes.",
      "Universe-state reads use checkpoints plus a database-derived version token to avoid stale reuse after graph writes.",
      "The project includes unit tests around the simulation path and CLI workflows for transform, ingest, audit, and mutation backfill.",
    ],
    tradeoffs: [
      "Neo4j made traversal-heavy reads natural, but deep graph queries and large payloads remain the main performance bottlenecks.",
      "Checkpointed in-process state is a simpler middle ground than pushing the system toward shared cache infrastructure too early.",
      "The frontend intentionally stays thin; most complexity is concentrated in the backend engine and repository layers.",
    ],
    githubUrl: "https://github.com/PratypartyY2K/Holocron-Timeline-Engine",
  },
];

const projectReviews = [
  {
    slug: "faithful-clinical-summarization",
    whyItMatters: "Discharge-note references varied from concise narratives to long timelines and problem lists. The project tested whether a more consistent target format would help a model generate usable summaries and explored how to check individual claims against source notes.",
    results: [
      "Filtering training targets to narrative summaries improved all reported text metrics. ROUGE-1 rose from 0.2541 to 0.2759, and BERTScore F1 rose from 0.8409 to 0.8432.",
    ],
    tradeoffs: [
      "Text similarity scores measure agreement with a reference. The repository treats claim verification and human annotation as a separate evaluation workflow. The reported score gains do not establish clinical accuracy.",
    ],
  },
  {
    slug: "communication-avoiding-gemm",
    whyItMatters: "Matrix multiplication performance depends on how much data can be reused before fetching it again. This study compared cache-blocked OpenMP implementations with tiled GPU execution and a full cuBLAS baseline.",
    results: [
      "Full cuBLAS peaked near 15 TFLOP/s on the tested RTX A4500. At matrix size 4,096, the tiled path reached about 13.3 TFLOP/s with a tile size of 2,048.",
    ],
    tradeoffs: [
      "Larger tiles improved reuse in the tested configurations, but the best settings varied with matrix size. The roofline analysis used measured bandwidth to help distinguish memory limits from compute limits.",
    ],
  },
  {
    slug: "distributed-key-value-store",
    whyItMatters: "The store compares a majority-quorum protocol with a baseline that waits for all replicas. A threaded client measures the cost of read and write coordination under concurrent traffic.",
    results: [
      "The benchmark swept deployments with one, three, and five replicas. The scripted EC2 crash experiment stopped one client during the run and logged throughput and p50, p95, and p99 read and write latencies.",
    ],
    tradeoffs: [
      "ABD reads can require a write-back round. This implementation uses physical timestamps, which the repository calls out as a limitation. The blocking baseline is more exposed to slow replicas.",
    ],
  },
  {
    slug: "app-aware-clipboard",
    whyItMatters: "A clipboard history tool needs to identify where a clip came from, handle repeated events, and avoid retaining sensitive content by default.",
    results: [
      "In-memory history is the default, with optional SQLite storage. Users can disable capture by app, and automated tests cover deduplication, persistence, capture controls, and GUI interactions.",
    ],
    tradeoffs: [
      "Source attribution can be unavailable when the operating system withholds permissions. The app reports an unknown source in that case. Token detection is heuristic.",
    ],
  },
  {
    slug: "instructblip-image-captioning",
    whyItMatters: "The toolkit makes it possible to compare a pretrained captioning model with parameter-efficient adaptation under a consistent Flickr8k evaluation protocol.",
    results: [
      "The repository provides a zero-shot benchmark for the 1,000-image Karpathy test split and exports captions for greedy and beam decoding. It reports BLEU, ROUGE-L, and CIDEr, with optional SPICE support.",
    ],
    tradeoffs: [
      "Automatic scores provide comparable measurements across runs. Reading generated captions alongside their references helps reveal errors in what the model describes.",
    ],
  },
  {
    slug: "ar-object-rendering-pipeline",
    whyItMatters: "To keep a virtual object in the same place as a camera moves, the geometry has to be anchored in reconstructed 3D space and projected using each frame’s camera pose.",
    results: [
      "The pipeline places an icosahedron on a plane fitted to a COLMAP point cloud, projects the mesh into each frame, and stitches the overlays into a video.",
    ],
    tradeoffs: [
      "Placement depends on the quality of the supplied reconstruction and on the fitted plane. The pipeline starts with recovered camera poses and sparse geometry.",
    ],
  },
] satisfies Pick<ProjectCaseStudy, "slug" | "whyItMatters" | "results" | "tradeoffs">[];

export const caseStudyMap = Object.fromEntries(
  caseStudies.map((project) => [project.slug, project]),
) as Partial<Record<ProjectSlug, ProjectCaseStudy>>;

export const projectReviewMap = Object.fromEntries(
  projectReviews.map((review) => [review.slug, review]),
) as Partial<Record<ProjectSlug, (typeof projectReviews)[number]>>;
