// Single source of truth for portfolio content.
// Claims here follow the guardrails in docs/EXPERIENCE.md (gitignored).

export const contact = [
  { id: 'email', label: 'Email', value: 'ksstubh.sonawane@gmail.com', href: 'mailto:ksstubh.sonawane@gmail.com' },
  { id: 'phone-uk', label: 'Mobile (UK)', value: '+44 7388229743', href: 'tel:+447388229743' },
  { id: 'phone-in', label: 'Mobile (IN)', value: '+91 8591441019', href: 'tel:+918591441019' },
  { id: 'website', label: 'Website', value: 'https://kaustubh-sonawane-portfolio.vercel.app', href: 'https://kaustubh-sonawane-portfolio.vercel.app' },
  { id: 'linkedin', label: 'LinkedIn', value: 'https://www.linkedin.com/in/kaustubhson4', href: 'https://www.linkedin.com/in/kaustubhson4' },
  { id: 'github', label: 'GitHub', value: 'https://github.com/Arishtanemi4', href: 'https://github.com/Arishtanemi4' },
];

export const typedStrings = [
  'Initializing system...',
  'Loading AI Solutions Engineer profile...',
  'Loading Data Scientist modules...',
  'Subject: Building GenAI and data systems for regulated finance.',
  'Status: ONLINE.',
];

export const about = {
  current: 'MSc Data Science, University of Bristol (Sep 2025 – Sep 2026, passed with Merit).',
  availability: 'Based in Bristol, UK. Student Visa, eligible for the Graduate Visa (2 years of full working rights).',
  paragraphs: [
    'I am an AI Solutions Engineer and Forward Deployed Engineer with about 3 years of industry experience at HDFC Asset Management Company, building GenAI, data and MLOps systems for Compliance, Client Service and Investment teams in a regulated financial setting.',
    'I have always been curious, and I tried web development, game development and augmented reality at college before settling on data. I have since worked across data science, data engineering, analytics, machine learning and AI. I now aim to be a full-stack engineer who pairs data and AI/ML with front end, back end, cloud and infrastructure.',
  ],
  stats: [
    { value: '3 yrs', label: 'industry experience' },
    { value: '300+', label: 'emails/day automated' },
    { value: '60 hrs', label: 'analyst time saved / month' },
    { value: '3', label: 'UK hackathon & datathon placings' },
  ],
};

export const experience = {
  company: 'HDFC Asset Management Company Ltd.',
  role: 'AI Solutions Engineer / Forward Deployed Engineer',
  period: 'July 2022 – July 2025',
  location: 'Mumbai, India',
  intro:
    'Built the **first GenAI systems** at the company, first as one of two people on the team, then alongside a growing team. In year 3 I was the **de facto lead for 2–4 interns**. I worked directly with Client Service, Compliance, Investment and Marketing.',
  groups: [
    {
      title: 'GenAI & RAG',
      items: [
        'Designed and built **department-specific RAG apps end to end** (React front end, FastAPI back end, embeddings pipeline and vector database) for Compliance, Client Service and Investment, with a separate **pgvector** store per department. Won **Best Team Project 2025**.',
        'Allocated models by cost: **self-hosted Llama-3** on a GPU EC2 instance for Client Service, the largest department, and **Azure OpenAI** for the others.',
        'Controlled behaviour through version-controlled system prompts, with Compliance reviewing every app.',
        'Built a **WhatsApp fund-comparison bot** (Netcore API). Azure OpenAI picks the comparison and its parameters, calls Python tools (**tool calling**) over SQL-backed fund data, and replies with a chart PDF. Used by **roughly 50–100 people a day** (my estimate).',
        'Fixed unreliable tool calls by adding **multiple example inputs** to the JSON tool definitions.',
      ],
    },
    {
      title: 'Automation',
      items: [
        'Built a Python automation job on AWS SageMaker that parses **300+ credit-rating emails a day** (ICRA, India Ratings, CRISIL), fuzzy-matches the companies analysts track and sends a consolidated daily digest, saving **60 analyst hours a month**. Won **Best Team Project 2024**.',
        'Moved parsing from AWS Textract to Azure OpenAI when one agency started sending emails as images.',
      ],
    },
    {
      title: 'Data Engineering & Analytics',
      items: [
        'Designed the **normalized PostgreSQL schema** behind the internal analytics platform, with optimized queries and SQL functions and procedures for data insertion.',
        'Wrote the Python pipelines that pull the licensed **Morningstar API** for **every fund in the Indian mutual fund market** (2023–2025) and merge it with legacy analyst Excel data.',
        'Built Power BI dashboards for fortnightly credit report analysis, moving analysts off Excel and saving **10 hours a week**. Later **rebuilt them in React** for the nationwide client service team, where Power BI licensing was too costly.',
        'Ran **Market Basket Analysis (Apriori)** to give the marketing team customer buying patterns.',
      ],
    },
    {
      title: 'Cloud, MLOps & Security',
      items: [
        'Designed the **AWS architecture** (EC2, S3, ECR, Lambda, EventBridge, SageMaker) for the GenAI apps and analytics platform. Frontend (Nginx) and FastAPI microservices run in separate Docker containers.',
        'Restricted access with Security Groups, **3-tier role-based access control** over LDAP, and an Nginx reverse proxy. These fixes took the app through the security team’s **VAPT**.',
        'Set up a **one-click Jenkins + GitLab CI/CD** deploy of the dev or prod branch.',
      ],
    },
  ],
};

export const achievements = [
  {
    title: '2nd Place: Encode Vibe Coding Hackathon',
    detail: 'Codeplain.ai track. Wingman.ai, built spec-driven on the codeplain framework.',
    href: 'https://github.com/Arishtanemi4/wingman-codeplain',
  },
  {
    title: '3rd Place: University of Bristol Datathon',
    detail: 'Sponsored by Lloyds Bank. Credit card fraud detection on Kaggle data.',
  },
  {
    title: '4th Place: Project Hack 27, Rolls-Royce (Derby)',
    detail: 'Human-centric analytics tool that predicts the winner from wellbeing and temperament survey data.',
    href: 'https://github.com/Arishtanemi4/team-4b',
  },
  {
    title: 'Best Team Project 2024 & 2025: HDFC AMC',
    detail: 'Internal recognition for the rating-change email automation (2024) and the department-specific RAG chatbot (2025).',
    year: '2024–25',
  },
];

export const projects = [
  {
    name: 'CellLineSelector',
    tag: 'MSc dissertation · AstraZeneca',
    description:
      'Ranks cancer cell lines for a researcher’s inclusion and exclusion genes across ~2,100 cell lines and six evidence layers (RNA, protein, dependency, copy number, mutation, fusion), explaining every pick. Co-built with a team and validated with AstraZeneca scientists. My focus: data preprocessing, the scoring algorithm and the RAG layer.',
    stack: ['Python', 'FastAPI', 'React', 'TypeScript', 'Docker', 'RAG'],
    links: [
      { label: 'code', href: 'https://github.com/Arishtanemi4/az-team25' },
      { label: 'live demo', href: 'http://celllineselector-frontend-408937187029.s3-website.eu-west-2.amazonaws.com/' },
    ],
  },
  {
    name: 'Wingman',
    tag: 'Personal project · spec-driven rebuild placed 2nd at Encode',
    description:
      'AI dating coach with 108 personas across 12 archetypes, plus photo scoring with a vision model and profile analysis. Evaluation uses 12 LLM calls instead of 108, rate-limited and streamed over server-sent events. A spec-driven rebuild on codeplain won 2nd place.',
    stack: ['React', 'FastAPI', 'NVIDIA NIM', 'Vision LLM'],
    links: [
      { label: 'code', href: 'https://github.com/Arishtanemi4/wingman' },
      { label: 'spec-driven build', href: 'https://github.com/Arishtanemi4/wingman-codeplain' },
    ],
  },
  {
    name: 'VisionCaptioner',
    tag: 'MSc group project · team of 5',
    description:
      'A multi-architecture study of image captioning on synthetic scenes. It compares CNN, ResNet and ViT encoders and LSTM decoders with and without attention, then benchmarks them against open-source vision-language models (BLIP, SigLIP).',
    stack: ['Python', 'PyTorch', 'Jupyter'],
    links: [{ label: 'code', href: 'https://github.com/Arishtanemi4/ata-team30' }],
  },
  {
    name: 'Fund-Lens',
    tag: 'In progress',
    description:
      'A multi-tenant knowledge agent whose first tenant is a research assistant for Indian mutual funds, using AMFI and SEBI data over MCP. Information only, not investment advice.',
    stack: ['Python', 'MCP', 'LangGraph'],
    links: [{ label: 'code', href: 'https://github.com/Arishtanemi4/fund-lens' }],
  },
];

export const skills = [
  { title: 'AI / ML', items: 'RAG, LlamaIndex, Azure OpenAI, Llama-3, tool calling, prompt engineering, pgvector, scikit-learn, PyTorch, NLP' },
  { title: 'Languages', items: 'Python (pandas, FastAPI, Pydantic), R (tidyverse, ggplot2), JavaScript / React, Node.js, SQL, Shell' },
  { title: 'Cloud & DevOps', items: 'AWS (EC2, S3, ECR, Lambda, EventBridge, SageMaker, Textract), Docker, Jenkins, GitLab CI/CD, Nginx, Linux, LDAP' },
  { title: 'Data', items: 'PostgreSQL (schema design, functions, pgvector), SQLite, Power BI, Morningstar API, ETL pipelines' },
  { title: 'Tools', items: 'Git, Claude Code, Jupyter, Anaconda, VS Code' },
];

export const education = [
  {
    title: 'MSc. Data Science',
    period: 'Sep 2025 - Sep 2026',
    place: 'University of Bristol, Bristol, UK',
    note: 'Passed with Merit.',
  },
  {
    title: 'B.Tech (IT) + MBA (Tech Management)',
    period: 'June 2017 - April 2022',
    place: 'NMIMS, Mumbai',
    note: '5-year Integrated Dual Degree.',
  },
];
