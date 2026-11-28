export const profile = {
  name: "Narin Balkissoon", resumeName: "Narindra Balkissoon", location: "Vermillion, SD",
  github: "https://github.com/nb341", linkedin: "https://linkedin.com/in/narindra-balkissoon",
  summary: "Product engineer with 5+ years in software development, including graduate research. I build accessible interfaces, APIs, and cloud infrastructure for healthcare, banking, and enterprise applications. My work spans technical discovery, implementation, testing, deployment, and production support.",
};
export const metrics = [
  { value: "97", unit: "%", label: "Shorter deployment time", context: "15 minutes to 30 seconds · CIBC" },
  { value: "34", unit: "%", label: "Smaller production images", context: "Dependency pruning & Docker optimization · TurboVets" },
  { value: "AWS", unit: "", label: "Production alerting", context: "CPU, memory, storage, and application errors · TurboVets" },
];
export interface CaseStudy {
  id: string; company: string; category: string; title: string; summary: string;
  attribution?: string;
  result: string; tags: string[]; diagram: [string, string, string]; details: { label: string; text: string }[];
}
export const projects: CaseStudy[] = [
  { id: "observability", company: "TurboVets", category: "Platform / Observability", title: "Production observability for a healthcare platform", summary: "Led the evaluation and rollout of a Grafana OSS stack with logs, traces, metrics, and browser monitoring on AWS.", result: "Slack alerts for CPU, memory, storage, and application errors", tags: ["AWS", "Grafana", "OpenTelemetry", "Terraform"], diagram: ["Apps & infrastructure", "Telemetry", "Grafana & Slack"], details: [
    { label: "The problem", text: "The team needed to diagnose application and infrastructure issues while protecting sensitive healthcare data." },
    { label: "Evaluation", text: "I compared Grafana, Datadog, PostHog, and AWS-native options, arranged vendor discussions, and evaluated cost and sensitive-data requirements. The team selected Grafana OSS." },
    { label: "Rollout", text: "I provisioned Grafana on ECS Fargate, Loki and Tempo on EC2, and Amazon Managed Service for Prometheus with Terraform CDKTN. I instrumented the applications with AWS Distro for OpenTelemetry and Grafana Faro, automated dashboard and alert provisioning via GitHub Actions and EFS, and configured Google SSO and group-based access." },
    { label: "Production support", text: "I routed alerts for CPU and memory usage, database storage, load balancer health, application errors, and request latency to Slack. I tuned thresholds based on production behavior and used Pyroscope profiles and Tempo traces to diagnose slow queries." },
  ] },
  { id: "analytics", company: "TurboVets", category: "Full-stack / Product analytics", title: "Seeing where users drop out of a workflow", summary: "Designed and built feature analytics to show adoption, errors, and workflow drop-off while protecting sensitive data.", result: "Pseudonymous user journeys, dashboards, and CSV exports", tags: ["NestJS", "TypeORM", "PostgreSQL", "Angular", "D3.js", "Grafana"], diagram: ["Product events", "Analytics API", "Dashboards & exports"], details: [
    { label: "The opportunity", text: "While implementing Grafana Faro, I saw an opportunity to measure which features people used and where they encountered errors or left a workflow." },
    { label: "My contribution", text: "I designed and built the analytics backend with NestJS, TypeORM, and PostgreSQL, and delivered Angular and D3.js visualizations, Grafana dashboards, and CSV exports." },
    { label: "Privacy", text: "Pseudonymous identifiers made it possible to follow activity across a workflow without collecting personally identifiable information or protected health information." },
  ] },
  { id: "master-data", company: "CIBC Caribbean", category: "Full-stack / Data integrity", title: "Synchronous master-data updates for FATCA", summary: "React interfaces and .NET REST APIs connecting banking workflows to legacy IBM MDM SOAP services.", result: "Delivered the bank’s first synchronous master-data updates", tags: ["React", ".NET", "REST / SOAP", "SQL Server"], diagram: ["React UI", ".NET API", "IBM MDM"], details: [
    { label: "The problem", text: "Banking applications needed reliable master-data updates while continuing to use legacy IBM MDM SOAP services." },
    { label: "My contribution", text: "Built React front ends from Figma prototypes in a six-person team and delivered two .NET REST APIs with Entity Framework over IBM MDM SOAP services. Worked with two other developers on the IBM MDM integration." },
    { label: "The engineering decision", text: "Used change detection, XML ordering, and end-dating to prevent duplicate updates. Verified JWT authentication and the API contract in Postman and exercised the integration from the React client. The REST layer connected modern clients to the existing MDM service." },
    { label: "The outcome", text: "Delivered the bank’s first synchronous master-data updates. Replaced MQ-based batch processing with direct, synchronous updates." },
  ] },
  {
    id: "m3-id", company: "M3-ID · University of South Dakota", category: "AI solutions / Multimodal search",
    title: "Find the video. Even when you only remember part of it.",
    summary: "An AI-powered video identification solution that combines text, image, and audio clues to retrieve relevant clips. Designed around incomplete user inputs, interactive response times, and independently deployable services.",
    result: "0.499 MRR for hybrid text-and-image search on MSR-VTT",
    tags: ["Python", "FastAPI", "gRPC", "Qdrant", "CLIP", "Whisper", "Docker"],
    diagram: ["User clues", "AI retrieval", "Ranked clips"],
    attribution: "Collaborative university AI project, coauthored with Dan Hanson and Dalton Hohn-Hill. Architecture and benchmark results describe the team’s university research.",
    details: [
      { label: "The user problem", text: "Someone remembers a line of dialogue, a scene, or a sound, but not the video’s title. M3-ID accepts text with optional image or audio inputs and returns ranked clips, so identification does not depend on having every kind of clue." },
      { label: "The AI solution", text: "The team combined CLIP visual features, Whisper speech transcription, Audio Spectrogram Transformer acoustic features, and Sentence-BERT text embeddings. Hybrid search blends semantic similarity with TF-IDF keyword matching, supporting both paraphrased descriptions and exact dialogue or names." },
      { label: "System design", text: "A FastAPI service orchestrates requests, a separate Python gRPC service extracts features, and Qdrant stores and searches dense and sparse vectors. Docker Compose connects the services. Separating inference from retrieval supports isolated testing and independent updates; late fusion and zero-padding accommodate missing inputs without joint model training." },
      { label: "Product tradeoffs", text: "For interactive search, response time matters alongside relevance. The reported MSR-VTT benchmark measured 101.5 ms average and 108.3 ms p95 latency for the full configuration across 500 queries. Feature extraction dominated latency, highlighting where optimization would have the greatest impact." },
      { label: "What evaluation showed", text: "The study compared all seven combinations of text, image, and audio. On the MSR-VTT text-and-image configuration, hybrid retrieval achieved 0.499 MRR versus 0.461 for dense-only and 0.312 for sparse-only retrieval. Adding modalities did not always improve ranking: weaker signals could dilute stronger ones, motivating adaptive weighting rather than assuming more inputs are always better." },
      { label: "Limits & next steps", text: "Audio queries reused the indexed audio track, so the high audio-only score is not evidence of performance on independent audio samples. Dataset availability and single-frame visual sampling also limited evaluation. Next steps include separate audio segments, adaptive modality weighting, and concurrent-load testing before making production-scale claims." },
    ],
  },
  { id: "delivery", company: "CIBC Caribbean", category: "Cloud / Developer experience", title: "Cutting deployment time from 15 minutes to 30 seconds", summary: "Re-architected Azure DevOps YAML pipelines onto self-hosted Linux build agents for faster delivery.", result: "Deployments reduced from 15 minutes to 30 seconds", tags: ["Azure DevOps", "Docker", "Linux", "NGINX"], diagram: ["Commit", "Pipeline", "Deploy"], details: [
    { label: "The problem", text: "Build and deployment took around 15 minutes, creating a long feedback loop for application changes." },
    { label: "My contribution", text: "Re-architected the Azure DevOps YAML pipelines using self-hosted Linux build agents. Deployed containerized microservices behind NGINX and mentored teammates on Azure deployment and containerization." },
    { label: "The engineering decision", text: "Moved pipeline execution onto self-hosted Linux agents. Alongside delivery work, managed TLS certificates for six domains through Azure Key Vault and secured applications with Entra ID, MSAL, and RBAC." },
    { label: "The outcome", text: "Cut deployment time by about 97%, from 15 minutes to 30 seconds." },
  ] },
  {
    id: "reporting", company: "Associated Brands Industries", category: "Data engineering / Stakeholder collaboration",
    title: "Start with how people actually use the report.",
    summary: "Automated financial reporting, built sales dashboards, and worked through the data behind manufacturing workflows.",
    result: "Automated weekly reports and delivered a filtered dashboard as an interim solution",
    tags: ["React", "Django", "PostgreSQL", "Pentaho", "IBM DB2", "T-SQL"],
    diagram: ["IBM DB2", "ETL", "Reports"],
    details: [
      { label: "The problem", text: "Weekly financial reports were maintained in Excel. The initial automation timeline did not account for missing report requirements or the time needed to understand how stakeholders used the data." },
      { label: "My contribution", text: "Automated weekly financial reports and built sales dashboards using React, Django, and PostgreSQL. Migrated data from IBM DB2 on AS/400 using Java, ran Pentaho and Python ETL, and wrote T-SQL for SQL Server tables and cubes over fact tables. Also built a CSV discrepancy application." },
      { label: "The engineering decision", text: "Asked stakeholders how they used the reports and what information was missing. Proposed a dashboard showing the same metrics with filtering while researching and rescoping the Pentaho report design for Excel exports." },
      { label: "The outcome", text: "Delivered reporting automation and dashboards. The interim dashboard addressed the immediate need while making the revised report scope and timeline explicit." },
      { label: "What I learned", text: "The shape of a report is part of its requirements. Asking how someone makes decisions with it can change what is useful to build first." },
    ],
  },
  {
    id: "accessibility", company: "USD Office of Accessibility", category: "Accessibility / Practical evaluation",
    title: "An interface has to work beyond the mouse.",
    summary: "Evaluated web, desktop, and mobile software with screen readers, and remediated PDFs for accessible use.",
    result: "Accessibility findings for procurement and remediated PDFs",
    tags: ["WCAG 2.1", "JAWS", "NVDA", "VoiceOver", "Section 508"],
    diagram: ["Software", "Evaluate", "Remediate"],
    details: [
      { label: "The problem", text: "The Office of Accessibility needed software evaluations and accessible documents across different platforms and assistive technologies." },
      { label: "My contribution", text: "Tested web, desktop, and mobile applications for WCAG 2.1 using JAWS, NVDA, and VoiceOver. Reviewed vendor VPATs and remediated PDFs with Adobe Acrobat Pro and Panorama." },
      { label: "The engineering decision", text: "Applied my frontend experience to practical testing across three screen readers and to document remediation. The focus was how someone could actually navigate, read, and use the material." },
      { label: "The outcome", text: "Completed software evaluations and PDF remediation for the university’s Office of Accessibility." },
      { label: "What I bring to development", text: "Experience examining software with assistive technology informs how I approach labels, keyboard navigation, focus, and readable interfaces." },
    ],
  },
  {
    id: "database-delivery", company: "TurboVets", category: "Database / Delivery decisions",
    title: "Use the deployment path the team already trusts.",
    summary: "Provisioned a read-only PostgreSQL role for Grafana through the application’s existing TypeORM migration process.",
    result: "Role changes and metrics queries shipped through the established migration workflow",
    tags: ["PostgreSQL", "TypeORM", "Grafana", "GitHub Actions"],
    diagram: ["Migration", "Read-only role", "Grafana"],
    details: [
      { label: "The problem", text: "Grafana needed read-only database access. An infrastructure proposal used a Lambda approach requiring two Terraform applications, while the team already had a mature continuous-delivery process for database roles and migrations." },
      { label: "My contribution", text: "Proposed and implemented the read-only PostgreSQL role in TypeORM migrations. Also worked on moving metrics access from the primary database to a dedicated metrics database." },
      { label: "The engineering decision", text: "Kept database roles and query changes in the application’s established migration process rather than introducing another infrastructure deployment path. Discussed the alternative with a senior DevOps engineer whose infrastructure judgment I trusted." },
      { label: "The outcome", text: "Made the role easier to deploy across environments, roll back, and extend alongside metrics queries. TypeORM migrations were automated through GitHub Actions." },
      { label: "What I learned", text: "An engineering disagreement is easier to resolve when the proposal is grounded in the team’s existing workflow and the operational work it simplifies." },
    ],
  },
];

export const engineeringStories = [
  {
    id: "requirements", label: "Scoping & communication", title: "A useful first step beats an unclear deadline.", context: "Associated Brands",
    story: "A report took longer than expected because I hadn’t been given enough detail about its structure or how it was used. I went back to the stakeholders, explained what was missing, and proposed a filtered dashboard while I researched and redesigned the Pentaho report.",
    takeaway: "I learned to make uncertainty visible early and offer a practical next step when the original scope needs to change.",
  },
  {
    id: "feedback", label: "Learning from feedback", title: "Make the progress visible, not just the effort.", context: "TurboVets",
    story: "My platform director pointed out that a ticket was taking too long. I had already done a cost analysis and shared findings in a Slack thread, but I hadn’t broken the work into smaller issues or made its progress clear. He also reminded me that taking on too much would burn me out.",
    takeaway: "I started using smaller tasks, frequent reviewable PRs, and clearer review follow-up. It helped me stop overthinking and made it easier for the team to see and review the work.",
  },
  {
    id: "mentoring", label: "Mentoring", title: "Work through the pattern together.", context: "CIBC Caribbean",
    story: "When a teammate was struggling with React element creation, I walked through JSX examples, introduced Chakra UI, and showed the patterns we used in the application. I also mentored teammates on JavaScript, TypeScript, Azure, Docker, and deployments.",
    takeaway: "I like making the reasoning visible so someone can apply the pattern again, rather than only fixing the immediate code.",
  },
  {
    id: "remote", label: "Remote collaboration", title: "Write it down. Then talk it through.", context: "Across my teams",
    story: "Most of my professional development work has been remote. Notes, focused Slack threads, quick calls, and office hours helped us discuss blockers, compare approaches, and sometimes just get a problem out of our heads. Reviewing each other’s PRs kept the work connected.",
    takeaway: "I value a team where asking questions and sharing unfinished thinking are normal parts of getting to a good solution.",
  },
];

export const developmentWorkflow = [
  { title: "Understand the change", description: "Start with the user’s problem and the outcome the feature should support. Work through product requirements, constraints, and acceptance criteria; use AI to challenge assumptions before coding." },
  { title: "Plan the interfaces", description: "Design the user flow and system together: clear UI feedback, accessible interactions, API contracts, and database changes. Work through security and operational tradeoffs, then break the feature into reviewable changes." },
  { title: "Describe what should happen", description: "Use Gherkin acceptance criteria and a mix of BDD and TDD. Review the proposed tests before treating them as evidence that the feature works." },
  { title: "Build in small pieces", description: "Use Claude Code and Codex for focused implementation work, with role-specific agents where useful. Keep the code matched to the reviewed plan." },
  { title: "Challenge the result", description: "Inspect the diff, run the checks, and ask an agent to question the implementation. Revisit the docs when I cannot explain a choice confidently." },
  { title: "Make it reviewable", description: "Keep PRs small enough to follow, document the reasoning, and follow up on reviews. An AI-generated implementation still needs an engineer accountable for it." },
];
export const personalInterests = [
  { number: "01", title: "The question behind the result", label: "AI & computer vision", description: "I’m interested in the foundations of AI, especially computer vision and animal detection. I like using AI to test a theory, explore a possibility, and challenge my own reasoning. The learning happens when I check what actually worked and why." },
  { number: "02", title: "Something I can take apart", label: "Building & troubleshooting", description: "Building and repairing PCs and phones gave me another way to follow my curiosity. I enjoy working through the pieces of a problem, whether that’s hardware, an application, or a deployment that isn’t behaving as expected." },
  { number: "03", title: "Something useful to someone else", label: "Teaching & community", description: "I like walking a teammate through React or TypeScript until a pattern clicks. I also volunteer at St. Agnes here in Vermillion, cataloging books into databases, managing records, and helping with IT support." },
];

export interface Experience {
  company: string;
  title: string;
  dates: string;
  location?: string;
  summary: string;
  highlights: string[];
}

export const experience: Experience[] = [
  {
    company: "St. Agnes Catholic Church", title: "Library Management & IT Support Volunteer", dates: "Sep 2026 — Present", location: "Vermillion, SD",
    summary: "Manage the church library collection and provide day-to-day IT support.",
    highlights: [
      "Catalog books, validate library and administrative records, and prepare operational reports and documentation.",
      "Troubleshoot computers, software, networks, and user accounts.",
    ],
  },
  {
    company: "TurboVets", title: "Full Stack & DevOps Engineer II", dates: "Mar 2026 — Sep 2026", location: "Remote, USA",
    summary: "Owned full-stack and infrastructure work from technical spikes through production support for a veteran services platform.",
    highlights: [
      "Built privacy-preserving feature analytics with NestJS, TypeORM, PostgreSQL, Angular, D3.js, and Grafana to track adoption, errors, and workflow drop-off.",
      "Evaluated observability tools and provisioned Grafana OSS on ECS Fargate, Loki and Tempo on EC2, and managed Prometheus with Terraform CDKTN.",
      "Set up Slack alerts for CPU, memory, storage, and application errors. Automated dashboard provisioning with GitHub Actions and EFS, and configured Google SSO and group-based access.",
      "Reduced the backend production Docker image by 34% with Nx prune and Knip. Automated pre-release notes with Bash and jq to prevent duplicate releases.",
      "Developed GraphQL APIs, migrations, and S3 course storage for e-learning. Tested SCORM compatibility and gated the feature during development.",
      "Supported production on call, diagnosed slow queries with Pyroscope and Tempo, and built PHI/PII leak detection with Microsoft Presidio and Grafana alerts.",
    ],
  },
  {
    company: "University of South Dakota · Office of Accessibility", title: "Digital Accessibility Assistant", dates: "Jan 2025 — May 2025", location: "Vermillion, SD",
    summary: "Evaluated software and documents to support accessibility and procurement decisions.",
    highlights: [
      "Reviewed vendor VPATs and tested web, desktop, and mobile software against WCAG 2.1 and Section 508 with JAWS, NVDA, and VoiceOver.",
      "Remediated PDFs with Adobe Acrobat Pro, used Panorama to evaluate digital content, and explained findings to nontechnical staff.",
    ],
  },
  {
    company: "CIBC Caribbean", title: "Web Developer", dates: "Jan 2022 — Aug 2024", location: "Remote",
    summary: "Built React interfaces and .NET services for the FATCA project in DataOps & Data Warehousing.",
    highlights: [
      "Built responsive React interfaces from Figma with Chakra UI, ApexCharts, Redux, and React Context. Used Zod to validate data-driven forms.",
      "Built two .NET REST APIs with Entity Framework as part of the bank’s first direct, synchronous IBM MDM SOAP integration. Implemented change detection to prevent duplicate updates.",
      "Tested React applications with Cypress, Jest, and Testing Library, and tested .NET code with xUnit.",
      "Automated tests, Docker builds, and deployments with a self-hosted Azure DevOps agent, reducing deployment time from 15 minutes to 30 seconds.",
      "Improved FATCA data quality by over 40% with business analysts by adding validation rules to SSIS packages and SQL Server stored procedures.",
      "Implemented Entra ID SSO with MSAL, token validation, and role-based access. Managed TLS certificates for six domains through Azure Key Vault.",
      "Ran Docker and NGINX in production, sent OpenTelemetry logs to Azure Monitor, and mentored teammates on React and containerized deployments.",
    ],
  },
  {
    company: "Associated Brands Industries Ltd.", title: "Programmer Analyst", dates: "Jun 2021 — Nov 2021", location: "Barataria, Trinidad & Tobago",
    summary: "Developed internal sales applications and reporting tools for regional teams.",
    highlights: [
      "Built sales dashboards with React, Next.js, Django, and PostgreSQL to help stakeholders analyze trends and identify discrepancies.",
      "Reconciled regional data with Python, Pandas, and Pentaho, and built recurring Excel reports with weekly, monthly, and quarterly summaries.",
      "Integrated legacy AS/400 systems through Java APIs and worked with Oracle SQL and PL/SQL.",
    ],
  },
];

export const independentWork: Experience = {
  company: "Self-employed", title: "IT Technician", dates: "Apr 2015 — Aug 2024", location: "Princes Town, Trinidad & Tobago",
  summary: "Built custom PCs and helped clients choose hardware.",
  highlights: ["Repaired computers, phones, and printers, set up home networks, and handled software installation, malware removal, and updates."],
};

export const capabilities = [
  { title: "Interfaces & accessibility", description: "Responsive interfaces, data visualization, and practical accessibility testing.", skills: ["React", "Angular", "Next.js", "TypeScript", "Redux", "Chakra UI", "Tailwind CSS", "D3.js", "WCAG", "Section 508"] },
  { title: "APIs & data", description: "Application services, enterprise integrations, and reporting workflows.", skills: ["C# / .NET", "Entity Framework Core", "Node.js", "NestJS", "Django", "REST", "GraphQL", "SOAP", "PostgreSQL", "SQL Server", "SSIS", "Pentaho"] },
  { title: "Cloud & delivery", description: "Infrastructure as code, automated deployments, and container optimization.", skills: ["AWS", "Azure", "Terraform CDKTN", "Docker", "GitHub Actions", "Azure DevOps", "NGINX", "Bash", "jq"] },
  { title: "Observability & identity", description: "Production diagnostics and access controls for applications that handle sensitive data.", skills: ["Grafana", "OpenTelemetry", "Prometheus", "Loki", "Tempo", "Entra ID", "Google Workspace", "SSO", "RBAC", "Azure Key Vault"] },
  { title: "Testing & AI-assisted development", description: "Reviewable changes backed by acceptance criteria, automated tests, and code review.", skills: ["Playwright", "Cypress", "Jest", "Testing Library", "xUnit", "Gherkin", "Lighthouse", "Claude Code", "Codex", "Cursor"] },
];

export const education = [
  { title: "M.S. Computer Science", school: "University of South Dakota", dates: "Aug 2024 — Dec 2025", detail: "GPA 4.0 / 4.0 · High Performance Computing, Pattern Recognition and Machine Learning, Reinforcement Learning" },
  { title: "B.A.Sc. Computer Engineering", school: "University of Trinidad and Tobago", dates: "Sep 2017 — Jul 2020", detail: "GPA 3.55 / 4.0 · Specialization in Networks and Telecommunications Engineering" },
  { title: "Diploma in Software Engineering", school: "University of Trinidad and Tobago", dates: "Sep 2014 — Jul 2016", detail: "" },
];

export const researchProjects = [
  { title: "M3-ID · Multimodal Movie Identification", description: "Co-authored a manuscript on hybrid retrieval for video search using text, image, and audio clues. Across seven input combinations, the team benchmarked on MSR-VTT and VATEX. On MSR-VTT, hybrid text-and-image search achieved 0.499 MRR versus 0.461 for dense-only and 0.312 for sparse-only search." },
  { title: "Fine-Grained Image Classification", description: "Applied transfer learning with VGG16 and ResNet50 to classify dog breeds using OpenCV preprocessing, then extended the work to other animal domains in a four-person team." },
  { title: "Credit Card Fraud Detection", description: "Compared four classifiers and evaluated class weighting and SMOTE on anonymized transactions. Random forest with SMOTE achieved 84.0% precision, 85.7% recall, and 84.8% F1 on the fraud class." },
];

export const training = [
  "Apache Kafka Essential Training: Getting Started · LinkedIn Learning, 2025",
  "C# Test-Driven Development · LinkedIn Learning, 2025",
  "C# Essential Training 1: Types and Control Flow · LinkedIn Learning, 2025",
  "Accessibility-First Design · LinkedIn Learning, 2025",
  "Complete A.I. & Machine Learning, Data Science Bootcamp · Udemy, 2024",
  "Querying Microsoft SQL Server with Transact-SQL (70-461, 761) · Udemy, 2023",
  "Azure Data Factory for Beginners · Udemy, 2023",
  "Complete Guide to ASP.NET Core MVC (.NET 6) · Udemy, 2022",
  "JavaScript Algorithms and Data Structures · freeCodeCamp, 2020",
  "Problem Solving (Basic) · HackerRank, 2020",
  "C++ (Basic) · HackerRank, 2020",
];
