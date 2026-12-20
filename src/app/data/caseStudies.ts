export interface Shot {
  src: string;
  alt: string;
  caption: string;
  w: number;
  h: number;
  /** "wide" spans both columns; "phone" renders inside a phone frame. */
  kind?: "wide" | "phone";
  url?: string;
}

export interface Highlight {
  icon: string;
  title: string;
  text: string;
}

export interface CaseStudy {
  slug: string;
  title: string;
  tagline: string;
  summary: string[];
  role: string;
  type: string;
  stack: string[];
  live?: string;
  github?: string;
  hero?: Shot;
  highlights: Highlight[];
  shots: Shot[];
  takeaway: string[];
  comingSoon?: boolean;
}

export const caseStudies: CaseStudy[] = [
  {
    slug: "schema",
    title: "Schema Designer",
    tagline: "Beautiful database diagrams in minutes",
    summary: [
      "A SQL schema designing tool for creating database schema diagrams. Create a diagram for your app database in less than 15 minutes and visualise the schema of your next app.",
      "Schema Designer makes it easy for teams to collaborate on creating and maintaining diagrams. With a single source of truth, there is no need to manually sync diagram files between developers.",
    ],
    role: "Design & full stack development",
    type: "Web app / developer tool",
    stack: ["React", "Go", "SQL", "Diagrams"],
    live: "https://schemadesigner.vercel.app/",
    github: "https://github.com/aniketsuryavanshi093/schemadesigner",
    hero: {
      src: "/images/projects/demoimage.png",
      alt: "Schema Designer editor with the table list on the left and the diagram canvas on the right",
      caption: "The editor",
      w: 1918,
      h: 917,
      url: "schemadesigner.vercel.app",
    },
    highlights: [
      {
        icon: "fa-solid fa-table-list",
        title: "Visual table builder",
        text: "Colour-coded tables with typed columns, nullable flags, indexes and a quick Add Column action.",
      },
      {
        icon: "fa-solid fa-diagram-project",
        title: "Relationships",
        text: "Connect tables with one-to-one, one-to-many and many-to-many relationships directly on the canvas.",
      },
      {
        icon: "fa-solid fa-folder-tree",
        title: "Folders & favorites",
        text: "Organise diagrams into folders, mark favorites and sort by last created.",
      },
      {
        icon: "fa-solid fa-magnifying-glass-plus",
        title: "Canvas controls",
        text: "Zoom, fit-to-view, lock and a minimap keep large schemas easy to navigate.",
      },
      {
        icon: "fa-solid fa-users",
        title: "Built for teams",
        text: "Edit diagrams in real time with File and Share menus, working from one source of truth.",
      },
    ],
    shots: [
      {
        src: "/images/projects/schema/projectbg2.png",
        alt: "Database diagram showing tables connected by relationships",
        caption: "Diagram canvas with relationships between tables and a minimap",
        w: 1325,
        h: 768,
        kind: "wide",
        url: "schemadesigner.vercel.app/diagram",
      },
      {
        src: "/images/projects/schema/projectbg1.png",
        alt: "My Diagrams dashboard with folders and favorites",
        caption: "My Diagrams dashboard with folders and favorites",
        w: 1613,
        h: 927,
        url: "schemadesigner.vercel.app/dashboard",
      },
      {
        src: "/images/projects/schematopsection.png",
        alt: "Schema Designer landing page",
        caption: "Landing page",
        w: 1166,
        h: 732,
        url: "schemadesigner.vercel.app",
      },
      {
        src: "/images/projects/schemamobile.png",
        alt: "Schema Designer landing page on a phone",
        caption: "Responsive on mobile",
        w: 402,
        h: 777,
        kind: "phone",
      },
    ],
    takeaway: [
      "I learned a lot about database and schema design, and built the backend in Go.",
      "I also learned how much well-formatted, loosely coupled React components matter in real-world projects.",
      "Go became my pick for a fast server language, and the project taught me a lot about backend structure and designing a good database schema.",
    ],
  },
  {
    slug: "tasksphere",
    title: "TaskSphere",
    tagline: "Kanban task tracking for teams",
    summary: [
      "A Kanban-based task management platform that addresses collaboration challenges in team projects. It offers intuitive task tracking, drag-and-drop boards and secure user authentication for efficient project coordination.",
      "Teams can track tasks, assign responsibilities and watch progress in real time, with customizable workflows that keep everyone aligned.",
    ],
    role: "Design & full stack development",
    type: "Web app / project management",
    stack: ["Next.js", "Node.js", "Server Actions", "Kanban"],
    live: "https://task-sphere-fe.vercel.app/",
    github: "https://github.com/aniketsuryavanshi093/TaskSphere-FE",
    hero: {
      src: "/images/projects/tasksphere/taskspheredemo.png",
      alt: "TaskSphere Kanban board with To Do, On Progress and Done columns",
      caption: "The Kanban board",
      w: 1912,
      h: 917,
      url: "task-sphere-fe.vercel.app",
    },
    highlights: [
      {
        icon: "fa-solid fa-table-columns",
        title: "Kanban board",
        text: "Drag and drop tickets across To Do, On Progress and Done, with priority and label badges at a glance.",
      },
      {
        icon: "fa-solid fa-ticket",
        title: "Rich ticket creation",
        text: "Rich-text descriptions, drag-and-drop attachments, project, assignee, priority and label in one form.",
      },
      {
        icon: "fa-solid fa-filter",
        title: "Search & filters",
        text: "Global search plus filters by label, priority and user to find the right ticket fast.",
      },
      {
        icon: "fa-solid fa-clock-rotate-left",
        title: "Activity tracker",
        text: "A live feed of who created, assigned or moved what, giving the team transparency and accountability.",
      },
      {
        icon: "fa-solid fa-server",
        title: "Server actions",
        text: "Next.js server actions run logic on the server for better performance, security and simpler data handling.",
      },
      {
        icon: "fa-solid fa-lock",
        title: "Secure auth",
        text: "Secure sign-in with Google and GitHub, plus an admin registration flow.",
      },
    ],
    shots: [
      {
        src: "/images/projects/tasksphere/final.png",
        alt: "TaskSphere activity feed",
        caption: "Activity tracker: every update, assignment and status change",
        w: 1907,
        h: 921,
        kind: "wide",
        url: "task-sphere-fe.vercel.app/activity",
      },
      {
        src: "/images/projects/tasksphere/intro.png",
        alt: "TaskSphere create ticket form",
        caption: "Create ticket with rich text and attachments",
        w: 1918,
        h: 913,
        url: "task-sphere-fe.vercel.app/tickets/new",
      },
      {
        src: "/images/projects/tasksphere/midsection.png",
        alt: "TaskSphere global search results",
        caption: "Global search across tickets",
        w: 1736,
        h: 911,
        url: "task-sphere-fe.vercel.app/search",
      },
      {
        src: "/images/projects/tasksphere/login.png",
        alt: "TaskSphere login page",
        caption: "Login with email, Google or GitHub",
        w: 1918,
        h: 920,
        url: "task-sphere-fe.vercel.app/login",
      },
      {
        src: "/images/projects/tasksphere/homepage.png",
        alt: "TaskSphere landing page",
        caption: "Landing page",
        w: 1917,
        h: 921,
        url: "task-sphere-fe.vercel.app",
      },
    ],
    takeaway: [
      "Building TaskSphere end to end, frontend and backend with Next.js and Node.js, pushed me to own the whole stack.",
      "There were plenty of challenges along the way, and working through them left me far more confident and proficient in full stack development.",
    ],
  },
  {
    slug: "upwork",
    title: "FreelanceWeb (Upwork clone)",
    tagline: "An Upwork-inspired freelance marketplace",
    summary: [
      "An Upwork-inspired freelance marketplace project. The full case study, with screenshots and feature walkthroughs, is coming soon.",
    ],
    role: "Full stack development",
    type: "Web app / marketplace",
    stack: ["Marketplace", "Web App"],
    github: "https://github.com/aniketsuryavanshi093/freelanceweb",
    highlights: [],
    shots: [],
    takeaway: [],
    comingSoon: true,
  },
];

export const getCaseStudy = (slug: string) => caseStudies.find((c) => c.slug === slug);
