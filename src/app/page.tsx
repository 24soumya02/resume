import Image from "next/image";
import {
  ArrowRight,
  BadgeCheck,
  Bot,
  BrainCircuit,
  CheckCircle2,
  Cloud,
  Code2,
  Cpu,
  Database,
  Download,
  FileText,
  GraduationCap,
  Layers,
  Mail,
  MapPin,
  Network,
  Phone,
  Search,
  Server,
  Sparkles,
  Stethoscope,
  Sun,
  Terminal,
  Workflow,
} from "lucide-react";
import { DataBackground } from "@/components/data-background";
import { LinkedinIcon } from "@/components/icons";
import { Reveal } from "@/components/reveal";
import { SiteHeader } from "@/components/site-header";

const linkedinUrl = "https://www.linkedin.com/in/soumya-biswas-54a145264/";
const email = "soumya94biswas@gmail.com";
const phone = "+91 75582 44010";
const resumeUrl = "/Soumya_Biswas_Resume.pdf";

const stats = [
  { value: "~4 yrs", label: "Engineering experience" },
  { value: "AI + Data", label: "Core focus" },
  { value: "Kolkata", label: "Based in India" },
];

const focusAreas = [
  {
    icon: Database,
    title: "Data Engineering",
    description:
      "Designing ingestion and ETL/ELT workflows that turn raw application logs and API data into clean, queryable datasets.",
    stack: "Python · Airbyte · BigQuery · ClickHouse",
    accent: "from-cyan-400/20 to-sky-500/5",
    iconColor: "text-cyan-300",
  },
  {
    icon: Server,
    title: "Backend & APIs",
    description:
      "Building FastAPI services and scheduled workloads that move, process, and expose data reliably.",
    stack: "FastAPI · Flask · REST · Cloud Run",
    accent: "from-violet-400/20 to-fuchsia-500/5",
    iconColor: "text-violet-300",
  },
  {
    icon: Bot,
    title: "Generative AI",
    description:
      "Developing RAG workflows with embeddings, vector search, LLM orchestration, and retrieval evaluation.",
    stack: "RAG · Pinecone · LangChain · DSPy",
    accent: "from-emerald-400/20 to-teal-500/5",
    iconColor: "text-emerald-300",
  },
];

const experienceGroups = [
  {
    icon: Database,
    title: "Data Engineering & Automation",
    items: [
      "Built and maintained Python-based data ingestion and ETL workflows for application logs and operational data, moving data into BigQuery and ClickHouse.",
      "Processed structured and semi-structured JSON including parsing, field extraction, cleaning, validation, and transformation for downstream analytics.",
      "Worked with Airbyte for data integration and ELT synchronization, including troubleshooting destination permissions and sync issues.",
      "Developed scheduled data-fetching workflows for API and application logs with configurable mappings, time-window extraction, and backfill processing.",
      "Used SQL and analytical tables in BigQuery and ClickHouse to support reporting, exploration, and downstream applications.",
    ],
  },
  {
    icon: Server,
    title: "Backend & API Development",
    items: [
      "Developed and integrated Python REST APIs using FastAPI for data retrieval, processing, and application workflows.",
      "Worked with cloud-hosted services and scheduled jobs, including Cloud Run-based workloads and integrations with external APIs.",
      "Supported API-log ingestion and analytics workflows across production and pre-production environments.",
    ],
  },
  {
    icon: Sparkles,
    title: "AI, Search & Machine Learning",
    items: [
      "Built and tested retrieval-augmented generation workflows using embeddings, vector databases, semantic retrieval, and LLM integrations.",
      "Worked with Pinecone vector indexes, metadata filtering, embedding-based retrieval, and search evaluation for domain-specific content.",
      "Applied NLP and machine-learning techniques to text-processing and classification use cases.",
      "Explored LLM application workflows with LangChain, LangGraph, DSPy, and OpenRouter.",
    ],
  },
];

const projects = [
  {
    number: "01",
    icon: Search,
    title: "RAG-Based Domain Search & Retrieval",
    description:
      "Worked with vector-search pipelines involving embedding generation, metadata filtering, semantic retrieval, and LLM integration for domain-specific search.",
    tags: ["Python", "Pinecone", "Embeddings", "LLMs", "DSPy"],
    accent: "from-cyan-400 to-sky-500",
    glow: "group-hover:shadow-cyan-500/10",
  },
  {
    number: "02",
    icon: Workflow,
    title: "Automated Application Log ETL",
    description:
      "Developed workflows to fetch application and API logs, parse JSON payloads, transform records, and load data into analytical tables, with scheduled extraction and historical backfills.",
    tags: ["Python", "Axiom", "BigQuery", "ClickHouse", "FastAPI"],
    accent: "from-violet-400 to-fuchsia-500",
    glow: "group-hover:shadow-violet-500/10",
  },
  {
    number: "03",
    icon: Stethoscope,
    title: "Agentic Clinical Decision Support",
    description:
      "Designed an agent-based workflow integrating diagnosis, drug-interaction, and evidence-retrieval agents with stateful orchestration and API/dashboard integration.",
    tags: ["LangGraph", "Python", "FastAPI", "LLMs", "Vector DBs"],
    accent: "from-emerald-400 to-teal-500",
    glow: "group-hover:shadow-emerald-500/10",
  },
  {
    number: "04",
    icon: Sun,
    title: "Photovoltaic Module Fault Detection",
    description:
      "Developed a CNN-based fault-detection model for solar photovoltaic modules and applied hyperparameter tuning and regularization techniques.",
    tags: ["Deep Learning", "TensorFlow", "Keras", "CNN"],
    accent: "from-amber-400 to-orange-500",
    glow: "group-hover:shadow-amber-500/10",
  },
];

const skillGroups = [
  {
    icon: Code2,
    title: "Programming",
    items: ["Python", "SQL", "Pandas", "NumPy", "Object-Oriented Programming"],
    span: "",
  },
  {
    icon: Database,
    title: "Data Engineering",
    items: [
      "ETL/ELT",
      "Data Ingestion",
      "Data Cleaning",
      "JSON Processing",
      "Airbyte",
      "BigQuery",
      "ClickHouse",
      "MySQL",
    ],
    span: "",
  },
  {
    icon: Server,
    title: "Backend & APIs",
    items: ["FastAPI", "Flask", "REST APIs", "Microservices"],
    span: "",
  },
  {
    icon: BrainCircuit,
    title: "Generative AI & LLMs",
    items: [
      "RAG",
      "Embeddings",
      "Prompt Engineering",
      "Function Calling",
      "LangChain",
      "LangGraph",
      "DSPy",
      "OpenAI GPT",
      "Claude",
      "Gemini",
      "Llama",
    ],
    span: "lg:col-span-2",
  },
  {
    icon: Network,
    title: "Vector Search",
    items: [
      "Pinecone",
      "Weaviate",
      "FAISS",
      "Semantic Search",
      "Metadata Filtering",
      "Reranking",
    ],
    span: "",
  },
  {
    icon: Cpu,
    title: "Machine Learning",
    items: [
      "Scikit-learn",
      "PyTorch",
      "TensorFlow",
      "Keras",
      "Hugging Face Transformers",
      "NLP",
      "CNNs",
      "Model Evaluation",
    ],
    span: "",
  },
  {
    icon: Cloud,
    title: "Cloud & Delivery",
    items: ["GCP", "AWS", "Azure", "Cloud Run", "CI/CD", "Model Monitoring"],
    span: "lg:col-span-2",
  },
];

const education = [
  {
    degree: "Master of Business Administration (MBA)",
    school: "Indian Institute of Business Management & Studies, Mumbai",
    detail: "Grade A",
    period: "2021 – 2022",
  },
  {
    degree: "Bachelor of Engineering (B.E.)",
    school: "University of Engineering & Management, Jaipur",
    detail: "71.15%",
    period: "2012 – 2016",
  },
];

const certifications = [
  {
    title: "The Complete System of Prompt Engineering",
    issuer: "Udemy",
  },
  {
    title: "30-Days SQL Micro Course",
    issuer: "Skill Course · November 2025",
  },
];

const pipelineStages = [
  { label: "Ingest", icon: Database },
  { label: "Transform", icon: Layers },
  { label: "Embed", icon: BrainCircuit },
  { label: "Retrieve", icon: Search },
  { label: "Answer", icon: Sparkles },
];

export default function Home() {
  return (
    <>
      <DataBackground />
      <SiteHeader />
      <main id="top" className="relative z-10 flex-1 overflow-hidden">
        <div className="pointer-events-none absolute inset-x-0 top-0 h-[900px]">
          <div className="animate-pulse-glow absolute left-1/2 top-[-260px] h-[620px] w-[820px] -translate-x-1/2 rounded-full bg-cyan-500/10 blur-[130px]" />
          <div className="absolute right-[-180px] top-[180px] h-[420px] w-[420px] rounded-full bg-violet-600/10 blur-[120px]" />
          <div className="absolute left-[-160px] top-[520px] h-[380px] w-[380px] rounded-full bg-emerald-500/10 blur-[120px]" />
        </div>

        <section className="relative mx-auto max-w-6xl px-5 pb-20 pt-32 sm:px-8 sm:pt-36 lg:pb-28 lg:pt-44">
          <div className="grid items-center gap-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-cyan-400/20 bg-cyan-400/[0.07] px-3.5 py-1.5 text-xs font-medium text-cyan-200">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
                </span>
                Open to AI & Data Engineering opportunities
              </div>

              <h1 className="mt-7 text-4xl font-semibold leading-[1.08] tracking-tight text-slate-50 sm:text-5xl lg:text-6xl">
                Building{" "}
                <span className="text-gradient">intelligent data systems</span>{" "}
                and AI-powered products.
              </h1>

              <p className="mt-6 max-w-xl text-base leading-relaxed text-slate-400 sm:text-lg">
                I&apos;m Soumya Biswas, an AI/ML and Data Engineer with nearly 4
                years of experience building Python-based data workflows, ETL
                pipelines, backend APIs, and retrieval-augmented AI
                applications.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a
                  href="#projects"
                  className="group inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-400 to-sky-500 px-5 py-3 text-sm font-semibold text-slate-950 shadow-[0_0_30px_rgba(34,211,238,0.25)] transition-all hover:shadow-[0_0_40px_rgba(34,211,238,0.4)]"
                >
                  Explore projects
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </a>
                <a
                  href={resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-5 py-3 text-sm font-medium text-slate-200 backdrop-blur transition-colors hover:border-white/20 hover:bg-white/[0.08]"
                >
                  <Download className="h-4 w-4" />
                  View resume
                </a>
              </div>

              <div className="mt-7 flex flex-wrap items-center gap-5 text-sm text-slate-400">
                <a
                  href={linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 transition-colors hover:text-cyan-300"
                >
                  <LinkedinIcon className="h-4 w-4" />
                  LinkedIn
                </a>
                <a
                  href={`mailto:${email}`}
                  className="inline-flex items-center gap-2 transition-colors hover:text-cyan-300"
                >
                  <Mail className="h-4 w-4" />
                  {email}
                </a>
                <span className="inline-flex items-center gap-2">
                  <MapPin className="h-4 w-4" />
                  Kolkata, India
                </span>
              </div>

              <dl className="mt-10 grid max-w-lg grid-cols-3 gap-3">
                {stats.map((stat) => (
                  <div
                    key={stat.label}
                    className="rounded-2xl border border-white/[0.07] bg-white/[0.025] px-4 py-4 backdrop-blur"
                  >
                    <dt className="text-lg font-semibold tracking-tight text-slate-100 sm:text-xl">
                      {stat.value}
                    </dt>
                    <dd className="mt-1 text-[11px] leading-snug text-slate-500 sm:text-xs">
                      {stat.label}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="relative mx-auto w-full max-w-[480px]">
              <div className="animate-pulse-glow pointer-events-none absolute left-1/2 top-[150px] h-[380px] w-[380px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-tr from-cyan-500/25 via-violet-500/20 to-emerald-400/10 blur-[80px]" />
              <div className="pointer-events-none absolute left-1/2 top-[145px] h-[330px] w-[330px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-cyan-400/15 sm:h-[400px] sm:w-[400px]" />
              <div className="pointer-events-none absolute left-1/2 top-[145px] h-[360px] w-[360px] -translate-x-1/2 -translate-y-1/2 sm:h-[456px] sm:w-[456px]">
                <div className="animate-spin-slow relative h-full w-full rounded-full border border-white/[0.06]">
                  <span className="absolute left-1/2 top-0 h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan-400 shadow-[0_0_14px_rgba(34,211,238,0.9)]" />
                  <span className="absolute right-[7%] top-[68%] h-2 w-2 rounded-full bg-violet-400 shadow-[0_0_14px_rgba(167,139,250,0.9)]" />
                  <span className="absolute bottom-[7%] left-[17%] h-1.5 w-1.5 rounded-full bg-emerald-400 shadow-[0_0_14px_rgba(52,211,153,0.9)]" />
                </div>
              </div>

              <div className="relative flex justify-center">
                <div className="relative w-[272px] sm:w-[308px]">
                  <div className="rounded-full bg-gradient-to-br from-cyan-400 via-violet-500 to-emerald-400 p-[2px] shadow-[0_0_70px_rgba(34,211,238,0.22)]">
                    <div className="rounded-full bg-[#070b14] p-2.5">
                      <Image
                        src="/profile.jpg"
                        alt="Soumya Biswas, AI and Data Engineer"
                        width={620}
                        height={620}
                        priority
                        sizes="(min-width: 640px) 308px, 272px"
                        className="aspect-square w-full rounded-full object-cover"
                      />
                    </div>
                  </div>
                  <div className="absolute -bottom-3 left-1/2 flex -translate-x-1/2 items-center gap-2 whitespace-nowrap rounded-full border border-white/10 bg-[#0b1120]/95 px-4 py-1.5 font-mono text-[10px] text-slate-300 shadow-xl backdrop-blur-xl">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                    available for opportunities
                  </div>
                </div>
              </div>

              <div className="mt-9 text-center">
                <p className="text-lg font-semibold tracking-tight text-slate-100">
                  Soumya Biswas
                </p>
                <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.18em] text-cyan-300">
                  AI/ML Engineer · Data Engineer
                </p>
              </div>

              <div className="relative mx-auto mt-6 max-w-[430px] rounded-2xl border border-white/10 bg-[#080c16]/85 p-4 shadow-2xl shadow-black/50 backdrop-blur-xl">
                <div className="flex items-center justify-between border-b border-white/[0.07] pb-3">
                  <div className="flex items-center gap-2 font-mono text-[11px] text-slate-400">
                    <Terminal className="h-3.5 w-3.5 text-cyan-300" />
                    data-pipeline.status
                  </div>
                  <span className="inline-flex items-center gap-1.5 font-mono text-[10px] text-emerald-300">
                    <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
                    live
                  </span>
                </div>

                <div className="mt-4 grid grid-cols-5 gap-1.5">
                  {pipelineStages.map((stage, index) => (
                    <div
                      key={stage.label}
                      className="relative flex flex-col items-center gap-1.5 rounded-xl border border-white/[0.06] bg-white/[0.025] px-1 py-2.5"
                    >
                      <stage.icon className="h-3.5 w-3.5 text-cyan-300" />
                      <span className="text-[9px] font-medium text-slate-400 sm:text-[10px]">
                        {stage.label}
                      </span>
                      {index < pipelineStages.length - 1 ? (
                        <span className="absolute -right-1.5 top-1/2 hidden -translate-y-1/2 text-[10px] text-slate-600 sm:block">
                          →
                        </span>
                      ) : null}
                    </div>
                  ))}
                </div>

                <div className="mt-4 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-white/[0.06] bg-black/20 px-3 py-2.5 font-mono text-[10px]">
                  <span className="text-slate-400">
                    Python · Airbyte · FastAPI
                  </span>
                  <span className="text-emerald-400">
                    BigQuery · Pinecone
                  </span>
                </div>
              </div>

              <div className="animate-float absolute left-0 top-[78px] z-20 hidden items-center gap-2 rounded-xl border border-cyan-400/20 bg-[#0b1120]/90 px-3 py-2 shadow-xl shadow-cyan-500/10 backdrop-blur-xl sm:flex">
                <Database className="h-3.5 w-3.5 text-cyan-300" />
                <span className="text-[11px] font-medium text-slate-200">
                  ETL Pipelines
                </span>
              </div>

              <div className="animate-float-delayed absolute right-0 top-[212px] z-20 hidden items-center gap-2 rounded-xl border border-violet-400/20 bg-[#0b1120]/90 px-3 py-2 shadow-xl shadow-violet-500/10 backdrop-blur-xl sm:flex">
                <BrainCircuit className="h-3.5 w-3.5 text-violet-300" />
                <span className="text-[11px] font-medium text-slate-200">
                  RAG · Vector Search
                </span>
              </div>
            </div>
          </div>
        </section>

        <section id="about" className="relative mx-auto max-w-6xl scroll-mt-24 px-5 py-20 sm:px-8 lg:py-24">
          <Reveal>
            <div className="max-w-2xl">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-cyan-300">
                About
              </p>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight text-slate-50 sm:text-4xl">
                Engineering data that powers intelligent applications
              </h2>
              <p className="mt-5 text-base leading-relaxed text-slate-400">
                I work at the intersection of data engineering, backend
                development, and applied AI. My experience spans ingesting and
                transforming application data, automating recurring workflows,
                building API integrations, and supporting analytics and
                semantic-search use cases.
              </p>
            </div>
          </Reveal>

          <div className="mt-11 grid gap-4 md:grid-cols-3">
            {focusAreas.map((area, index) => (
              <Reveal key={area.title} delay={index * 100}>
                <article className="group h-full rounded-2xl border border-white/[0.07] bg-white/[0.025] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-white/15 hover:bg-white/[0.045]">
                  <div
                    className={`inline-flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br ${area.accent} ring-1 ring-inset ring-white/10`}
                  >
                    <area.icon className={`h-5 w-5 ${area.iconColor}`} />
                  </div>
                  <h3 className="mt-5 text-lg font-semibold text-slate-100">
                    {area.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-400">
                    {area.description}
                  </p>
                  <p className="mt-4 font-mono text-[11px] text-slate-500">
                    {area.stack}
                  </p>
                </article>
              </Reveal>
            ))}
          </div>
        </section>

        <section id="experience" className="relative scroll-mt-24 border-y border-white/[0.06] bg-white/[0.015]">
          <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 lg:py-24">
            <Reveal>
              <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                <div>
                  <p className="font-mono text-xs uppercase tracking-[0.2em] text-cyan-300">
                    Experience
                  </p>
                  <h2 className="mt-3 text-3xl font-semibold tracking-tight text-slate-50 sm:text-4xl">
                    Professional journey
                  </h2>
                </div>
                <p className="max-w-md text-sm leading-relaxed text-slate-400">
                  Nearly four years of hands-on work across data pipelines,
                  backend APIs, and production AI workflows.
                </p>
              </div>
            </Reveal>

            <div className="mt-12 grid gap-10 lg:grid-cols-[0.34fr_0.66fr]">
              <Reveal>
                <div className="lg:sticky lg:top-28">
                  <div className="rounded-2xl border border-white/[0.08] bg-gradient-to-b from-white/[0.05] to-white/[0.02] p-6">
                    <div className="flex items-center gap-3">
                      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-400/20 to-violet-500/20 ring-1 ring-inset ring-white/10">
                        <Sparkles className="h-5 w-5 text-cyan-300" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-slate-100">
                          AI/ML Engineer
                        </h3>
                        <p className="text-xs text-slate-500">
                          Senior Software Developer
                        </p>
                      </div>
                    </div>
                    <p className="mt-5 text-sm font-medium text-slate-200">
                      Clirnet Services Pvt. Ltd.
                    </p>
                    <p className="mt-1 text-sm text-slate-400">
                      Kolkata, India
                    </p>
                    <div className="mt-4 inline-flex items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-400/[0.07] px-3 py-1 text-xs font-medium text-emerald-300">
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                      Mar 2023 – Present
                    </div>

                    <div className="mt-6 space-y-2 border-t border-white/[0.07] pt-5">
                      {[
                        "ETL & Data Ingestion",
                        "API Development",
                        "RAG & Vector Search",
                        "LLM Workflows",
                      ].map((item) => (
                        <p
                          key={item}
                          className="flex items-center gap-2 text-xs text-slate-400"
                        >
                          <CheckCircle2 className="h-3.5 w-3.5 text-cyan-400" />
                          {item}
                        </p>
                      ))}
                    </div>
                  </div>
                </div>
              </Reveal>

              <div className="relative space-y-5">
                <div className="absolute left-[19px] top-6 hidden h-[calc(100%-3rem)] w-px bg-gradient-to-b from-cyan-400/40 via-violet-400/30 to-transparent sm:block" />
                {experienceGroups.map((group, index) => (
                  <Reveal key={group.title} delay={index * 90}>
                    <div className="relative sm:pl-14">
                      <div className="absolute left-0 top-6 hidden h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-[#0b1120] text-cyan-300 shadow-lg sm:flex">
                        <group.icon className="h-4 w-4" />
                      </div>
                      <article className="rounded-2xl border border-white/[0.07] bg-[#080c16]/70 p-6 backdrop-blur transition-colors hover:border-white/15">
                        <h3 className="text-lg font-semibold text-slate-100">
                          {group.title}
                        </h3>
                        <ul className="mt-4 space-y-3">
                          {group.items.map((item) => (
                            <li
                              key={item}
                              className="flex gap-3 text-sm leading-relaxed text-slate-400"
                            >
                              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gradient-to-r from-cyan-400 to-violet-400" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </article>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="projects" className="relative mx-auto max-w-6xl scroll-mt-24 px-5 py-20 sm:px-8 lg:py-24">
          <Reveal>
            <div className="max-w-2xl">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-cyan-300">
                Projects
              </p>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight text-slate-50 sm:text-4xl">
                Selected work
              </h2>
              <p className="mt-5 text-base leading-relaxed text-slate-400">
                A mix of data engineering, retrieval systems, agentic
                workflows, and applied machine learning.
              </p>
            </div>
          </Reveal>

          <div className="mt-11 grid gap-5 md:grid-cols-2">
            {projects.map((project, index) => (
              <Reveal key={project.title} delay={index * 90}>
                <article
                  className={`group relative flex h-full flex-col overflow-hidden rounded-2xl border border-white/[0.08] bg-white/[0.025] p-6 shadow-2xl shadow-transparent transition-all duration-300 hover:-translate-y-1 hover:border-white/15 hover:bg-white/[0.04] sm:p-7 ${project.glow}`}
                >
                  <div
                    className={`absolute inset-x-0 top-0 h-px bg-gradient-to-r ${project.accent} opacity-70`}
                  />
                  <div className="flex items-start justify-between gap-4">
                    <div
                      className={`inline-flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br ${project.accent} text-slate-950 shadow-lg`}
                    >
                      <project.icon className="h-5 w-5" />
                    </div>
                    <span className="font-mono text-xs text-slate-600">
                      {project.number}
                    </span>
                  </div>

                  <h3 className="mt-6 text-xl font-semibold tracking-tight text-slate-50">
                    {project.title}
                  </h3>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-400">
                    {project.description}
                  </p>

                  <div className="mt-6 flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-white/[0.08] bg-white/[0.03] px-2.5 py-1 font-mono text-[11px] text-slate-300"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </section>

        <section id="skills" className="relative scroll-mt-24 border-y border-white/[0.06] bg-white/[0.015]">
          <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 lg:py-24">
            <Reveal>
              <div className="max-w-2xl">
                <p className="font-mono text-xs uppercase tracking-[0.2em] text-cyan-300">
                  Skills
                </p>
                <h2 className="mt-3 text-3xl font-semibold tracking-tight text-slate-50 sm:text-4xl">
                  Tools and technologies
                </h2>
                <p className="mt-5 text-base leading-relaxed text-slate-400">
                  A practical toolkit spanning data pipelines, backend
                  services, LLM applications, and machine learning.
                </p>
              </div>
            </Reveal>

            <div className="mt-11 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {skillGroups.map((group, index) => (
                <Reveal
                  key={group.title}
                  delay={index * 60}
                  className={`h-full ${group.span}`}
                >
                  <article className="h-full rounded-2xl border border-white/[0.07] bg-[#080c16]/70 p-6 transition-colors hover:border-white/15">
                    <div className="flex items-center gap-3">
                      <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04] text-cyan-300">
                        <group.icon className="h-4 w-4" />
                      </div>
                      <h3 className="font-semibold text-slate-100">
                        {group.title}
                      </h3>
                    </div>
                    <div className="mt-5 flex flex-wrap gap-2">
                      {group.items.map((item) => (
                        <span
                          key={item}
                          className="rounded-lg border border-white/[0.07] bg-white/[0.03] px-2.5 py-1.5 text-xs text-slate-300 transition-colors hover:border-cyan-400/30 hover:text-cyan-200"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section className="relative mx-auto max-w-6xl px-5 py-20 sm:px-8 lg:py-24">
          <div className="grid gap-5 lg:grid-cols-2">
            <Reveal>
              <div className="h-full rounded-2xl border border-white/[0.08] bg-white/[0.025] p-6 sm:p-8">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-cyan-400/10 text-cyan-300">
                    <GraduationCap className="h-5 w-5" />
                  </div>
                  <h2 className="text-xl font-semibold text-slate-100">
                    Education
                  </h2>
                </div>

                <div className="mt-7 space-y-7">
                  {education.map((item) => (
                    <div
                      key={item.degree}
                      className="border-l border-white/10 pl-5"
                    >
                      <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                        <h3 className="font-medium text-slate-100">
                          {item.degree}
                        </h3>
                        <span className="font-mono text-xs text-slate-500">
                          {item.period}
                        </span>
                      </div>
                      <p className="mt-1.5 text-sm text-slate-400">
                        {item.school}
                      </p>
                      <p className="mt-1 text-xs font-medium text-cyan-300">
                        {item.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>

            <Reveal delay={120}>
              <div className="h-full rounded-2xl border border-white/[0.08] bg-white/[0.025] p-6 sm:p-8">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-violet-400/10 text-violet-300">
                    <BadgeCheck className="h-5 w-5" />
                  </div>
                  <h2 className="text-xl font-semibold text-slate-100">
                    Certifications
                  </h2>
                </div>

                <div className="mt-7 space-y-4">
                  {certifications.map((item) => (
                    <div
                      key={item.title}
                      className="flex items-start gap-4 rounded-xl border border-white/[0.07] bg-white/[0.025] p-4"
                    >
                      <BadgeCheck className="mt-0.5 h-4 w-4 shrink-0 text-emerald-300" />
                      <div>
                        <h3 className="text-sm font-medium text-slate-100">
                          {item.title}
                        </h3>
                        <p className="mt-1 text-xs text-slate-500">
                          {item.issuer}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-6 flex items-start gap-3 rounded-xl border border-cyan-400/15 bg-cyan-400/[0.04] p-4">
                  <FileText className="mt-0.5 h-4 w-4 shrink-0 text-cyan-300" />
                  <div>
                    <p className="text-sm text-slate-300">
                      Looking for the full details?
                    </p>
                    <a
                      href={resumeUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-1 inline-flex items-center gap-1.5 text-sm font-medium text-cyan-300 transition-colors hover:text-cyan-200"
                    >
                      Open my resume
                      <ArrowRight className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        <section id="contact" className="relative mx-auto max-w-6xl scroll-mt-24 px-5 pb-24 pt-6 sm:px-8 lg:pb-28">
          <Reveal>
            <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-cyan-500/[0.09] via-[#0a0f1c] to-violet-500/[0.11] p-8 sm:p-12">
              <div className="pointer-events-none absolute -right-20 -top-24 h-72 w-72 rounded-full bg-violet-500/20 blur-[90px]" />
              <div className="pointer-events-none absolute -bottom-28 -left-16 h-72 w-72 rounded-full bg-cyan-500/20 blur-[90px]" />

              <div className="relative grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
                <div>
                  <p className="font-mono text-xs uppercase tracking-[0.2em] text-cyan-300">
                    Contact
                  </p>
                  <h2 className="mt-4 max-w-xl text-3xl font-semibold tracking-tight text-slate-50 sm:text-4xl">
                    Let&apos;s build something intelligent together.
                  </h2>
                  <p className="mt-4 max-w-lg text-sm leading-relaxed text-slate-400 sm:text-base">
                    I&apos;m open to opportunities in AI/ML engineering, data
                    engineering, and backend development. Feel free to reach
                    out with roles, projects, or ideas.
                  </p>

                  <div className="mt-8 flex flex-wrap gap-3">
                    <a
                      href={`mailto:${email}`}
                      className="group inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-400 to-sky-500 px-5 py-3 text-sm font-semibold text-slate-950 shadow-[0_0_30px_rgba(34,211,238,0.25)] transition-all hover:shadow-[0_0_40px_rgba(34,211,238,0.4)]"
                    >
                      <Mail className="h-4 w-4" />
                      Send an email
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                    </a>
                    <a
                      href={linkedinUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/[0.05] px-5 py-3 text-sm font-medium text-slate-200 backdrop-blur transition-colors hover:border-white/25 hover:bg-white/[0.09]"
                    >
                      <LinkedinIcon className="h-4 w-4" />
                      Connect on LinkedIn
                    </a>
                  </div>
                </div>

                <div className="rounded-2xl border border-white/10 bg-[#070b14]/70 p-6 backdrop-blur">
                  <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-slate-500">
                    Reach out directly
                  </p>
                  <div className="mt-5 space-y-4">
                    <a
                      href={`mailto:${email}`}
                      className="group flex items-center gap-3.5 rounded-xl transition-colors"
                    >
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-cyan-300">
                        <Mail className="h-4 w-4" />
                      </div>
                      <div>
                        <p className="text-[11px] text-slate-500">Email</p>
                        <p className="text-sm text-slate-200 transition-colors group-hover:text-cyan-300">
                          {email}
                        </p>
                      </div>
                    </a>

                    <a
                      href={`tel:${phone.replace(/\s+/g, "")}`}
                      className="group flex items-center gap-3.5 rounded-xl transition-colors"
                    >
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-cyan-300">
                        <Phone className="h-4 w-4" />
                      </div>
                      <div>
                        <p className="text-[11px] text-slate-500">Phone</p>
                        <p className="text-sm text-slate-200 transition-colors group-hover:text-cyan-300">
                          {phone}
                        </p>
                      </div>
                    </a>

                    <div className="flex items-center gap-3.5">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-cyan-300">
                        <MapPin className="h-4 w-4" />
                      </div>
                      <div>
                        <p className="text-[11px] text-slate-500">
                          Location
                        </p>
                        <p className="text-sm text-slate-200">
                          Kolkata, India
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </section>
      </main>

      <footer className="relative z-10 border-t border-white/[0.06] bg-[#04060b]/80 backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-5 py-7 text-center sm:flex-row sm:px-8 sm:text-left">
          <div className="flex items-center gap-2.5">
            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-gradient-to-br from-cyan-400 to-violet-500 font-mono text-xs font-bold text-slate-950">
              SB
            </span>
            <span className="text-sm text-slate-400">
              © 2026 Soumya Biswas
            </span>
          </div>
          <div className="flex items-center gap-5 text-sm text-slate-500">
            <a
              href={linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-cyan-300"
            >
              LinkedIn
            </a>
            <a
              href={`mailto:${email}`}
              className="transition-colors hover:text-cyan-300"
            >
              Email
            </a>
            <a
              href={resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-cyan-300"
            >
              Resume
            </a>
          </div>
        </div>
      </footer>
    </>
  );
}
