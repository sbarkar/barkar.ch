import {
  AmbitLogo,
  BarepapersLogo,
  BimLogo,
  CDGOLogo,
  ClevertechLogo,
  ConsultlyLogo,
  EvercastLogo,
  Howdy,
  JarockiMeLogo,
  JojoMobileLogo,
  Minimal,
  MobileVikingsLogo,
  MonitoLogo,
  NSNLogo,
  ParabolLogo,
  TastyCloudLogo,
  YearProgressLogo,
} from "@/images/logos";
import { GitHubIcon, LinkedInIcon, XIcon } from "@/components/icons";

export const RESUME_DATA = {
  name: "Sergej Barkar",
  initials: "SB",
  location: "Zürich, Switzerland, CET",
  locationLink: "https://www.google.com/maps/place/Zürich",
  about: "Turning enterprise AI into measurable business value",
  summary:
    "I lead the data and AI platforms at Bank Vontobel in Zürich, where the job is to make enterprise AI pay off in a regulated bank and keep it trustworthy. Before that I co-founded a supply-chain transparency startup and spent nine years in client-facing consulting and solution architecture at InterWorks and Javelin Group, in London, Sydney and Zürich.",
  avatarUrl: "https://avatars.githubusercontent.com/u/47544355?v=4",
  personalWebsiteUrl: "https://barkar.ch",
  contact: {
    email: "contact@barkar.ch",
    tel: undefined,
    social: [
      {
        name: "GitHub",
        url: "https://github.com/sbarkar",
        icon: GitHubIcon,
      },
      {
        name: "LinkedIn",
        url: "https://www.linkedin.com/in/sbarkar/",
        icon: LinkedInIcon,
      },
      {
        name: "X",
        url: "https://twitter.com/sbarkar_",
        icon: XIcon,
      },
    ],
  },
  education: [
    {
      school: "City, University of London",
      degree: "BSc Computer Science with Artificial Intelligence",
      start: "2011",
      end: "2014",
    },
  ],
  work: [
    {
      company: "Bank Vontobel AG",
      link: "https://www.vontobel.com",
      badges: ["Zürich, Switzerland"],
      title: "Director, Head of Data & AI Platforms",
      start: "2024",
      end: "Present",
      description:
        "Leading the bank's data and AI platforms and the teams that build and run them, from analytics to generative AI. The goal is measurable business value from enterprise AI in a regulated environment.",
    },
    {
      company: "Transparency-as-a-Service AG",
      badges: ["Zürich, Switzerland"],
      title: "Co-Founder & CEO",
      start: "2023",
      end: "2024",
      description:
        "Co-founded a supply-chain traceability platform that showed who made a product, how it was made and how it was transported. Grew it to serve over 40 companies within a year.",
    },
    {
      company: "InterWorks",
      link: "https://interworks.com",
      badges: ["Zürich & Sydney"],
      title: "Region Lead Switzerland",
      start: "2021",
      end: "2023",
      description:
        "Started the Zürich branch and led the Swiss business. Client-facing architect from pre-sales and discovery through delivery, leading project teams across APAC and EMEA.",
    },
    {
      company: "InterWorks",
      link: "https://interworks.com",
      badges: ["Sydney, Australia"],
      title: "Solutions Lead",
      start: "2021",
      end: "2021",
      description:
        "Shaped business intelligence strategies with clients and designed analytics solutions that work across platforms.",
    },
    {
      company: "InterWorks",
      link: "https://interworks.com",
      badges: ["Sydney, Australia"],
      title: "Platforms Architect",
      start: "2020",
      end: "2021",
      description:
        "Designed analytics infrastructure across on-premise and cloud, covering performance, security, high availability and disaster recovery.",
    },
    {
      company: "InterWorks",
      link: "https://interworks.com",
      badges: ["Sydney, Australia"],
      title: "Senior Analytics Consultant",
      start: "2018",
      end: "2020",
      description:
        "Second person on the ground in the Sydney office. Helped clients tie analytics to business strategy, raise adoption of their BI platforms and manage the change that came with it.",
    },
    {
      company: "Javelin Group (part of Accenture Strategy)",
      link: "https://www.javelingroup.com/",
      badges: ["London, UK"],
      title: "Senior Consultant",
      start: "2016",
      end: "2018",
      description:
        "Built analytics platforms and data-literacy programmes for leading UK retailers and consumer brands.",
    },
    {
      company: "InterWorks",
      link: "https://interworks.com",
      badges: ["London, UK"],
      title: "Senior Analytics Consultant",
      start: "2015",
      end: "2016",
      description:
        "Led data analysis projects and built business intelligence solutions in Tableau, including data governance and data-literacy training for client teams.",
    },
    {
      company: "InterWorks",
      link: "https://interworks.com",
      badges: ["London, UK"],
      title: "Analytics Consultant",
      start: "2014",
      end: "2015",
      description:
        "Turned complex datasets into interactive Tableau dashboards that clients used to make decisions.",
    },
    {
      company: "BarkOne Consulting",
      badges: ["London, UK"],
      title: "Founder & CEO",
      start: "2013",
      end: "2014",
      description:
        "Founded and ran an IT consultancy that built bespoke software for its clients.",
    },
  ],
  skills: [
    "Enterprise AI",
    "Generative AI",
    "Agentic Workflows",
    "Evaluation Design",
    "AI Governance",
    "Claude API",
    "Claude Code",
    "Microsoft Foundry",
    "Copilot Studio",
    "Solution Architecture",
    "Pre-Sales",
    "Data Platforms",
    "Snowflake",
    "Azure",
    "AWS",
    "Python",
    "SQL",
    "Terraform",
    "Data Governance",
    "Analytics",
    "Leadership",
    "Change Management",
    "Enablement",
  ],
  languages: [
    "English - C2",
    "Slovak - Native",
    "Czech - Native",
    "Russian - C1",
    "German - B1",
  ],
  projects: [
    {
      title: "Znacht",
      techStack: [
        "Side Project",
        "Python",
        "Claude API",
        "FastAPI",
        "Home Assistant",
      ],
      description:
        "Open-source household meal planner. Claude proposes the week, deterministic checks validate every output and a person approves",
      link: {
        label: "GitHub",
        href: "https://github.com/sbarkar/znacht",
      },
    },
    {
      title: "Homelab SRE Agent",
      techStack: ["Side Project", "Claude", "MCP", "Proxmox", "Home Assistant"],
      description:
        "A scheduled agent that manages my Proxmox homelab and Home Assistant so I don't have to",
    },
    {
      title: "Foundry Observability Demo",
      techStack: [
        "Side Project",
        "Microsoft Foundry",
        "OpenTelemetry",
        "Python",
        "Bicep",
      ],
      description:
        "An example of deploying a simple, compliant GenAI use case on Microsoft Foundry with full observability and monitoring",
      link: {
        label: "GitHub",
        href: "https://github.com/sbarkar/foundry-observability-demo",
      },
    },
    {
      title: "Transparency-as-a-Service AG",
      techStack: [
        "Startup",
        "Sales",
        "GTM",
        "Blockchain",
        "Supply Chain",
        "Sustainability",
        "Marketing",
      ],
      description:
        "Platform to automate gathering of sustainability data from agricultural supply chains and fighting counterfeit products",
    },
    {
      title: "InterWorks Translate",
      techStack: ["Python", "Lambda", "API Gateway", "Tableau"],
      description:
        "A serverless application that translates Tableau workbooks and dashboards",
      link: {
        label: "GitHub",
        href: "https://github.com/sbarkar/InterWorks-Translate",
      },
    },
    {
      title: "Tableau Server Remote",
      techStack: ["Side Project", "AWS", "Swift", "Tableau"],
      description:
        "iOS app that allows to control Tableau Server from your iPhone",
    },
    {
      title: "barkar.ch",
      techStack: ["Side Project", "Next.js", "Vercel"],
      description: "My personal CV website",
      link: {
        label: "barkar.ch",
        href: "https://barkar.ch/",
      },
    },
    {
      title: "CircleMeal",
      techStack: [
        "Side Project",
        "Next.js",
        "Typescript",
        "Vercel",
        "TailwindCSS",
        "PostgreSQL",
      ],
      description: "Platform for curated 1 on 1 meals with interesting people",
    },
    {
      title: "WebOS",
      techStack: [
        "Side Project",
        "JavaScript",
        "Typescript",
        "CSS",
        "HTML",
        "GLSL",
      ],
      description:
        "Fully functioning desktop environment in the browser and yes you can play DOOM in it",
      link: {
        label: "X Barkar Dev",
        href: "https://x.barkar.dev/",
      },
    },
    {
      title: "b33group.com",
      techStack: ["Side Project", "JavaScript", "Wordpress"],
      description: "A website for an interior design studio",
      link: {
        label: "B33 Group",
        href: "https://b33group.com/",
      },
    },
  ],
} as const;
