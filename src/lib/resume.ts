/**
 * Resume content — the single source of truth for /resume.
 * The page renders this data as HTML; "Download PDF" prints it (see @media print in src/index.css).
 *
 * Positioning: software architect / principal engineer. Decisions first, scope second,
 * outcomes in team voice. Tool inventories belong in skills, not in bullets.
 * Everything that happened at an employer lives under that employer — there is no separate
 * projects section; open source is the only thing filed outside employment.
 */

export interface ResumeSkillGroup {
  label: string
  items: string[]
}

export interface ResumeCluster {
  label: string
  bullets: string[]
}

export interface ResumeRole {
  company: string
  location: string
  period: string
  title: string
  context?: string
  clusters?: ResumeCluster[]
  bullets?: string[]
}

export interface ResumeCertification {
  name: string
  meta: string
}

export interface ResumeOpenSource {
  name: string
  note: string
  label: string
  href: string
}

export interface ResumeData {
  name: string
  title: string
  location: string
  email: string
  phone: string
  linkedin: string
  website: string
  availability: string
  profile: string[]
  skillGroups: ResumeSkillGroup[]
  roles: ResumeRole[]
  openSource: ResumeOpenSource[]
  awards: string[]
  certifications: ResumeCertification[]
  education: string[]
}

export const resume: ResumeData = {
  name: 'Yatheesh Konduru',
  title: 'Software Architect | Principal Engineer',
  location: 'Bangalore, India · IST (UTC+5:30)',
  email: 'yatheesh.konduru@outlook.com',
  phone: '+91 95025 05616',
  linkedin: 'linkedin.com/in/yatheeshkonduru',
  website: 'yk0.in',
  availability: 'Open to Software Architect, Principal Engineer, and Staff Engineer roles — remote (EU hours).',
  profile: [
    'Software Architect and Principal Engineer with 15 years taking enterprise systems from requirements to release: setting the architecture, leading the teams that build it, and owning the technology-stack decisions that follow from it. Most recent scope is two enterprise platforms in industrial condition monitoring, serving 10,000+ users across Europe and India.',
    'Works across the stack where the architecture demands it — offline-first hybrid desktop, real-time data visualization, design-system governance, delivery and identity — and has shipped an AI platform layer on the Model Context Protocol and retrieval over production documentation. Led a 15-engineer program with 5 direct reports.',
  ],
  skillGroups: [
    {
      label: 'Architecture',
      items: [
        'System & domain boundaries',
        'Micro-frontends (Module Federation)',
        'Design systems & component governance',
        'Offline-first & hybrid desktop',
        'API & integration architecture',
        'Technology evaluation',
      ],
    },
    {
      label: 'Frontend',
      items: [
        'React, TypeScript',
        'Data visualization (Highcharts, D3.js, Canvas)',
        'Accessibility (WCAG 2.1 AA)',
        'Performance budgets',
      ],
    },
    {
      label: 'Backend & data',
      items: ['Node.js, Python, REST', 'WebSockets', 'PostgreSQL, Redis', 'Background jobs & queues'],
    },
    {
      label: 'Cloud & delivery',
      items: ['Docker, Kubernetes', 'GitHub Actions, CI/CD', 'Azure AD', 'Monitoring & observability'],
    },
    {
      label: 'AI platform',
      items: [
        'Model Context Protocol (MCP, FastMCP)',
        'LLM APIs, structured outputs, function calling',
        'Streaming interfaces',
        'RAG — ingestion, embeddings, hybrid search, reranking',
        'Evaluation & guardrails',
      ],
    },
  ],
  roles: [
    {
      company: 'ABB India',
      location: 'Bangalore',
      period: 'Jun 2022 – Present',
      title: 'Senior R&D Engineer · Solution Architect, TRLens & ESS',
      context:
        'Led a 15-engineer program across two enterprise platforms, with 5 direct reports and full ownership of architecture, delivery, and technology-stack decisions.',
      clusters: [
        {
          label: 'Architecture & platform ownership',
          bullets: [
            'Owned the architecture of two enterprise platforms — TRLens for hybrid field diagnostics and ESS for real-time operational data visualization — used daily by field teams across Europe and India.',
            'Chose an offline-first React + Electron architecture with local persistence and explicit sync and conflict-resolution rules over a thin-client model, so diagnostics stayed usable through long sessions on unreliable networks.',
            'Defined the hybrid desktop-cloud boundary and its Azure AD integration, so distributed field teams reached the same diagnostic data under one identity model.',
            'Carried the same foundations into a portfolio of self-service tools — campaign, reporting, asset management — instead of per-product reimplementations.',
          ],
        },
        {
          label: 'AI platform',
          bullets: [
            'Built an MCP server (Python, FastMCP) exposing telemetry, health diagnostics, and retrieval to LLM clients with streaming responses and anomaly alerts — tools designed as a stable contract rather than per-prompt glue.',
            'Designed a generative UI layer where structured model output selects and assembles report components — charts, tables, KPI cards — instead of fixed dashboards, with PDF and CSV export.',
            'Architected retrieval over hardware and software documentation: ingestion and chunking, embeddings, hybrid search and reranking, citations, and exposure as tools alongside live telemetry.',
          ],
        },
        {
          label: 'Delivery & leadership',
          bullets: [
            'Established the delivery path with GitHub Actions, Docker, and Kubernetes, cutting deployment time by 60%.',
            'Led GitHub Copilot adoption across the team through workshops and written practice, improving coding efficiency by 30%, and kept decision records current so the architecture outlived the handover.',
            'Ran requirements workshops with field engineers in Switzerland; set the frontend testing strategy (80%+ coverage) and the performance work for large signal datasets.',
          ],
        },
      ],
    },
    {
      company: 'Accenture',
      location: 'Bangalore',
      period: 'Dec 2020 – May 2022',
      title: 'Senior Analyst',
      bullets: [
        'Built real-time transaction monitoring dashboards for a fintech remittance platform, defining behaviour directly with business stakeholders.',
        'Created self-service reporting that let business users build their own reports, cutting IT dependency by 70%.',
        'Introduced TDD with 80%+ coverage in a regulated environment with no separate test phase, and integrated third-party payment APIs into unified views.',
      ],
    },
    {
      company: 'Infosys',
      location: 'Chennai',
      period: 'Jan 2015 – Dec 2020',
      title: 'Technology Analyst / Senior Systems Engineer',
      bullets: [
        'Delivered enterprise web applications and admin dashboards across several client domains, modernising legacy interfaces.',
        'Worked in small autonomous teams, adopting Agile and DevOps practices as the delivery model.',
      ],
    },
  ],
  openSource: [
    {
      name: 'One Man Shop',
      note: 'open-source, offline-first POS for small shops — one Wails v3 codebase to macOS, Windows, and Android, with WebSocket sync for a second-screen display.',
      label: 'one-man-shop.vercel.app',
      href: 'https://one-man-shop.vercel.app',
    },
  ],
  awards: [
    'Most Valuable Player — organisation-wide recognition for GenAI initiatives',
    'Spot Awards (multiple) — UI innovation, tooling, and consistent ownership',
  ],
  certifications: [
    { name: 'Azure Fundamentals', meta: 'Microsoft · 2023' },
    { name: 'SAFe 5 Practitioner', meta: 'Scaled Agile · 2022' },
  ],
  education: ['B.Tech, Information Technology — JNTUA University, 2012'],
}
