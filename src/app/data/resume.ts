export const profile = {
  name: "Aniket Suryavanshi",
  headline: "Full Stack Developer | Java (Spring Boot) | React | Generative AI",
  status: "Application Developer @ IBM",
  email: "aniketsuryavanshi093@gmail.com",
  phone: "+91 8856869564",
  phoneHref: "tel:+918856869564",
  location: "Nallasopara (E), Mumbai, India",
  linkedin: "https://www.linkedin.com/in/aniket-suryavanshi/",
  github: "https://github.com/aniketsuryavanshi093",
  resume: "/Aniket_Suryavanshi_Resume.pdf",
  summary:
    "Full stack software developer with experience in Java (Spring Boot), TypeScript/JavaScript, React, Node.js and microservices, delivering banking and financial applications at IBM. Hands-on with Generative AI: LLMs, Retrieval-Augmented Generation (RAG), GitHub Copilot, agentic development and Model Context Protocol (MCP). Quick learner who collaborates closely with stakeholders to build efficient, scalable and user-friendly solutions.",
};

export const roles = [
  "Full Stack Applications",
  "Java & Spring Boot Services",
  "React Interfaces",
  "Generative AI Workflows",
];

const START_YEAR = 2021;
export const yearsOfExperience = () => `${Math.max(1, new Date().getFullYear() - START_YEAR)}+`;

export const marqueeItems = [
  "Java",
  "Spring Boot",
  "React.js",
  "Next.js",
  "TypeScript",
  "Node.js",
  "Microservices",
  "REST APIs",
  "MongoDB",
  "Angular",
  "React Native",
  "Web3",
  "Three.js",
  "LLMs",
  "RAG",
  "GitHub Copilot",
  "MCP",
];

export const services = [
  {
    title: "Full Stack Engineering",
    icon: "fa-solid fa-layer-group",
    text: "Java + Spring Boot microservices and React / Next.js interfaces, shipped from ideation to production.",
  },
  {
    title: "Generative AI",
    icon: "fa-solid fa-brain",
    text: "LLMs, prompt engineering, RAG, embeddings and vector search, plus agentic workflows with MCP.",
  },
  {
    title: "Web3 / DApps",
    icon: "fa-brands fa-ethereum",
    text: "Ethereum smart contract integration with MetaMask and Trust Wallet for decentralized apps.",
  },
  {
    title: "Mobile & Frontend",
    icon: "fa-solid fa-mobile-screen-button",
    text: "Responsive, reusable UI systems in React, Angular and React Native across devices.",
  },
];

export const skillGroups = [
  {
    title: "Frontend",
    icon: "fa-solid fa-laptop-code",
    items: ["React.js", "Next.js", "Angular", "JavaScript", "TypeScript", "React Native"],
  },
  {
    title: "Backend",
    icon: "fa-solid fa-server",
    items: ["Java", "Spring Boot", "REST APIs", "Microservices", "Node.js", "Express", "MongoDB (MERN)"],
  },
  {
    title: "Generative AI",
    icon: "fa-solid fa-wand-magic-sparkles",
    items: ["LLMs", "Prompt Engineering", "RAG", "Embeddings", "Vector Search"],
  },
  {
    title: "AI-Assisted Dev",
    icon: "fa-solid fa-robot",
    items: ["GitHub Copilot", "Agentic Development", "Model Context Protocol (MCP)"],
  },
  {
    title: "Other",
    icon: "fa-solid fa-cubes",
    items: ["Web3 / Ethereum", "Three.js", "Project Management", "Teamwork"],
  },
];

export interface ExperienceGroup {
  title?: string;
  points: string[];
}

export interface ExperienceEntry {
  id: string;
  role: string;
  company: string;
  period: string;
  current?: boolean;
  groups: ExperienceGroup[];
  tags: string[];
}

export const experience: ExperienceEntry[] = [
  {
    id: "ibm",
    role: "Application Developer Full Stack (Java Developer & React.js)",
    company: "IBM",
    period: "Oct 2024 - Present",
    current: true,
    groups: [
      {
        title: "Union Bank of India - Retail Internet Banking (RIB)",
        points: [
          "Contributed as a Java developer and React.js frontend developer in building the Retail Internet Banking (RIB) platform for Union Bank of India.",
          "Developed backend REST APIs and services using Java and Spring Boot, integrated with the banking microservices landscape.",
          "Built responsive, reusable React.js user interfaces for customer-facing banking journeys, aligned with functional specifications.",
          "Used GenAI tooling (GitHub Copilot, agentic workflows, MCP) to speed up development, code review and documentation.",
        ],
      },
      {
        title: "Mahindra Finance - Loan Processing System",
        points: [
          "Worked on the Personal Vehicle Loan and Tractor Loan modules, coordinating consistently with BA and backend developers.",
          "Developed dynamic, responsive user interfaces aligned with the Functional Specification Document (FSD).",
          "Wrote robust, scalable logic for various loan application scenarios.",
          "Ensured seamless integration and data consistency across modules through effective communication and state handling.",
        ],
      },
    ],
    tags: ["Java", "Spring Boot", "React.js", "Microservices", "GitHub Copilot", "MCP"],
  },
  {
    id: "solulab-senior",
    role: "Senior Full Stack Developer",
    company: "Solulab",
    period: "Oct 2021 - Oct 2024",
    groups: [
      {
        points: [
          "Developed and deployed MERN (MongoDB, Express.js, React.js, Node.js) applications from ideation to production.",
          "Integrated Web3 Ethereum smart contracts with MetaMask and Trust Wallet for decentralized application (DApp) development.",
          "Developed a web builder tool for a B2B consumer product.",
        ],
      },
    ],
    tags: ["MongoDB", "Express", "React", "Node.js", "Web3", "Ethereum"],
  },
  {
    id: "solulab-intern",
    role: "Frontend Developer (Internship)",
    company: "Solulab",
    period: "Apr 2021 - Oct 2021",
    groups: [
      {
        points: [
          "Designed and implemented new user interfaces, built reusable components and ensured responsive design across devices.",
          "Integrated front-end libraries and frameworks and optimized integration of REST APIs and third-party APIs.",
        ],
      },
    ],
    tags: ["React", "JavaScript", "REST APIs", "Responsive UI"],
  },
];

export const education = [
  {
    title: "Scaler - Full Stack Java",
    period: "2023 - 2024",
    text: "High-level system design and problem solving.",
    icon: "fa-solid fa-graduation-cap",
  },
  {
    title: "BSc Computer Science",
    period: "June 2018 - May 2021",
    text: "Mumbai University. Specialization in Computer Science.",
    icon: "fa-solid fa-building-columns",
  },
];

export const courses = [
  "React Native - The Practical Guide [2025]",
  "Mastering Java + Spring Boot: REST APIs and Microservices",
  "Node.js, Express, MongoDB & More: The Complete Bootcamp",
];

export const languages = [
  { name: "English", level: "Fluent" },
  { name: "Hindi", level: "Fluent" },
];

export interface ProjectItem {
  slug: string;
  title: string;
  text: string;
  image?: string;
  tags: string[];
  live?: string;
  github?: string;
}

export const projects: ProjectItem[] = [
  {
    slug: "schema",
    title: "Schema Designer",
    text: "SQL schema designing tool for creating database schema diagrams. Design tables, connect them with one-to-one, one-to-many and many-to-many relationships and organise diagrams in folders.",
    image: "/images/projects/demoimage.png",
    tags: ["React", "Go", "SQL", "Diagrams"],
    live: "https://schemadesigner.vercel.app/",
    github: "https://github.com/aniketsuryavanshi093/schemadesigner",
  },
  {
    slug: "tasksphere",
    title: "TaskSphere",
    text: "Kanban-based task management platform with drag-and-drop boards, activity tracking and secure authentication, built with Next.js server actions and Node.js.",
    image: "/images/projects/tasksphere/taskspheredemo.png",
    tags: ["Next.js", "Node.js", "Kanban", "Server Actions"],
    live: "https://task-sphere-fe.vercel.app/",
    github: "https://github.com/aniketsuryavanshi093/TaskSphere-FE",
  },
  {
    slug: "upwork",
    title: "FreelanceWeb (Upwork clone)",
    text: "Upwork-inspired freelance marketplace. A full case study with screenshots is coming soon.",
    image: undefined,
    tags: ["Marketplace", "Web App"],
    github: "https://github.com/aniketsuryavanshi093/freelanceweb",
  },
];
