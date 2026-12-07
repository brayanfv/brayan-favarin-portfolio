import { ptBrContent } from "./pt-br";
import type { LocaleContent } from "@/i18n/types";
import type { Experience } from "@/types/experience";
import type { Project, ProjectGalleryItem } from "@/types/project";
import type { Technology, TechnologyGroup } from "@/types/technology";

type GalleryTranslation = Pick<ProjectGalleryItem, "alt" | "title" | "description" | "objective">;
type ProjectTranslation = Pick<Project,
  | "title" | "subtitle" | "description" | "shortDescription" | "category" | "roleSummary"
  | "imageAlt" | "openGraphImage" | "overview" | "demonstrates" | "roles" | "features" | "architecture"
  | "stack" | "decisions" | "learnings" | "result"
> & { gallery: Record<string, GalleryTranslation> };
type ExperienceTranslation = Pick<Experience, "role" | "period" | "description" | "competencies">;
type TechnologyTranslation = Partial<Pick<Technology, "name" | "description">>;
type TechnologyGroupTranslation = {
  label: string;
  items: Record<string, TechnologyTranslation>;
};

function localizeItems<Item, Translation>(
  scope: string,
  items: readonly Item[],
  getKey: (item: Item) => string,
  translations: Readonly<Record<string, Translation>>,
  merge: (item: Item, translation: Translation) => Item,
): Item[] {
  const remainingKeys = new Set(Object.keys(translations));
  const localized = items.map((item) => {
    const key = getKey(item);
    if (!Object.hasOwn(translations, key)) {
      throw new Error(scope + ": missing English translation for " + key);
    }
    if (!remainingKeys.delete(key)) {
      throw new Error(scope + ": duplicate identifier " + key);
    }
    return merge(item, translations[key]);
  });

  if (remainingKeys.size > 0) {
    throw new Error(scope + ": unknown English translation keys " + [...remainingKeys].join(", "));
  }

  return localized;
}

function localizeProjects(
  translations: Record<(typeof ptBrContent.projects.items)[number]["slug"], ProjectTranslation>,
): Project[] {
  return localizeItems<Project, ProjectTranslation>(
    "Projects",
    ptBrContent.projects.items,
    (project) => project.slug,
    translations,
    (project, { gallery, ...copy }) => ({
      ...project,
      ...copy,
      gallery: localizeItems<ProjectGalleryItem, GalleryTranslation>(
        "Gallery for " + project.slug,
        project.gallery,
        (image) => image.id,
        gallery,
        (image, imageCopy) => ({ ...image, ...imageCopy }),
      ),
    }),
  );
}

export const enContent = {
  locale: "en",
  metadata: {
    title: "Brayan Miguel Favarin | Full Stack Developer",
    description:
      "Brayan Miguel Favarin, Full Stack Developer and Computer Science student at UNESC, with experience in enterprise applications and API integration.",
    keywords: [
      "Brayan Favarin",
      "Full Stack Developer",
      "Java",
      "Spring Boot",
      "Angular",
      "TypeScript",
      "Next.js",
    ],
    openGraphAlt: "Brayan Favarin — Full Stack Developer",
  },
  sections: {
    home: "home",
    about: "about",
    projects: "projects",
    experience: "experience",
    technologies: "technologies",
    contact: "contact",
  },
  personal: {
    ...ptBrContent.personal,
    role: "Full Stack Developer",
    location: "Criciúma, Santa Catarina, Brazil",
    education: "Computer Science — UNESC (in progress)",
    area: "Full Stack Development",
    focus: "Java, Spring Boot, PHP, Laravel, Angular, React, TypeScript, and Docker",
    availability: "Open to opportunities",
    hero: {
      proposal:
        "Computer Science student at UNESC with hands-on experience building enterprise applications and integrating APIs.",
      dynamicMessages: [
        "Planning solutions.",
        "Designing architecture.",
        "Building applications.",
        "Preparing for production.",
      ],
      technicalFlow: [
        { detail: "requirements and scope", label: "planning" },
        { detail: "sustainable systems", label: "architecture" },
        { detail: "frontend and backend", label: "development" },
        { detail: "testing and delivery", label: "quality" },
      ],
    },
    about: {
      eyebrow: "01 / About",
      title: "Development beyond code.",
      paragraphs: [
        "I am a full stack developer and a Computer Science student at Universidade do Extremo Sul Catarinense (UNESC). I have hands-on experience developing enterprise software through UNESC Labs projects.",
        "My experience includes frontend and backend development, implementing business rules, integrating APIs, and working with databases and application infrastructure.",
        "I currently contribute to the Cooperja project, developing and maintaining web applications, taking part in application architecture work, and troubleshooting containerized environments.",
        "I work with Java, Spring Boot, PHP, Laravel, Angular, React, TypeScript, and Docker to build well-structured, secure, and maintainable applications.",
      ],
    },
  },
  quickFacts: [
    { label: "Location", value: "Criciúma, Santa Catarina, Brazil" },
    { label: "Education", value: "Computer Science — UNESC (in progress)" },
    { label: "Area of work", value: "Full Stack Development" },
    { label: "Core stack", value: "Java, Spring Boot, PHP, Laravel, Angular, React, TypeScript, and Docker" },
  ],
  projects: {
    section: {
      eyebrow: "02 / Projects",
      title: "Projects that turn knowledge into real solutions.",
      description:
        "A selection of applications built to apply architecture, business rules, modern interfaces, system integration, and sound development practices.",
    },
    items: localizeProjects({
      finora: {
        title: "Finora",
        subtitle: "Financial management with workflow automation",
        description:
          "A full stack application for managing accounts payable and receivable, tracking due dates, and recording settlements. It summarizes financial indicators by period and uses queues for reminders and period closing, with CSV reports sent by email.",
        shortDescription:
          "Accounts payable and receivable, contacts, and financial indicators, with background jobs for reminders and period closing.",
        category: "Full stack system",
        roleSummary: "Full stack architecture and development",
        imageAlt:
          "Finora dashboard with financial indicators, pending items, and upcoming transactions",
        overview: {
          description:
            "Finora is a full stack financial management application built to organize accounts payable and receivable, contacts, due dates, settlements, and financial closing workflows through an integrated frontend, backend, database, and asynchronous processing experience.",
          objective:
            "Build a reliable, well-structured financial solution for recording transactions, tracking due dates, consolidating indicators, and automating work that should not block application requests.",
          context:
            "The project was structured as a complete application with a React frontend, Laravel API, PostgreSQL persistence, Redis for queues and locks, Sanctum authentication, and a reproducible Docker environment.",
        },
        demonstrates: [
          {
            title: "Full stack architecture",
            description:
              "A clear separation between the frontend, API, database, and infrastructure keeps responsibilities well defined.",
          },
          {
            title: "Asynchronous processing",
            description:
              "Jobs and queues handle work such as reminders and financial closings without blocking HTTP requests.",
          },
          {
            title: "Task automation",
            description:
              "A scheduler identifies eligible transactions, dispatches reminders, and reconciles interrupted financial processes.",
          },
          {
            title: "Consistency and idempotency",
            description:
              "Safeguards reduce duplicate reminders, closings, retries, and concurrent executions.",
          },
          {
            title: "Persistence and infrastructure",
            description:
              "PostgreSQL is the primary data source, while Redis supports queues, caching, and synchronization mechanisms.",
          },
          {
            title: "Automated quality",
            description:
              "Core flows are covered by automated tests, linting, and build validation.",
          },
        ],
        roles: [
          {
            title: "Solution architecture",
            description:
              "Defined the integration between React, Laravel, PostgreSQL, Redis, and supporting services.",
          },
          {
            title: "Frontend",
            description:
              "Built the authentication, dashboard, contacts, transactions, and period overview screens.",
          },
          {
            title: "Backend and business rules",
            description:
              "Implemented APIs, authentication, validation, settlements, filters, Jobs, the Scheduler, and financial workflows.",
          },
          {
            title: "Infrastructure and quality",
            description:
              "Configured Docker Compose, queues, Redis, Mailpit, automated tests, and validation of the primary flows.",
          },
        ],
        features: [
          {
            title: "User authentication",
            description:
              "Protected SPA access using Laravel Sanctum, session authentication, and CSRF protection.",
          },
          {
            title: "Contact management",
            description:
              "Create, update, and delete contacts used in financial transactions.",
          },
          {
            title: "Accounts payable and receivable",
            description:
              "Create and track transactions with amounts, due dates, type, linked contacts, and status.",
          },
          {
            title: "Transaction settlement",
            description:
              "Record payments and receipts while preserving the financial history.",
          },
          {
            title: "Dashboard and period overview",
            description:
              "Monitor indicators, upcoming due dates, and consolidated financial data by date range.",
          },
          {
            title: "Reminders and financial closing",
            description:
              "Process alerts and financial closings asynchronously, including CSV generation and email delivery.",
          },
        ],
        gallery: {
          dashboard: {
            alt: "Finora dashboard with receivables, payables, pending items, and upcoming transactions",
            title: "Financial dashboard",
            description:
              "A consolidated view of receivables, payables, pending items, and upcoming transactions.",
            objective:
              "Demonstrates how the system organizes financial indicators and due dates in a single operational view.",
          },
          transactions: {
            alt: "Finora transactions screen with payable and receivable records, statuses, due dates, and linked contacts",
            title: "Transaction management",
            description:
              "A screen for creating, viewing, updating, settling, and deleting accounts payable and receivable.",
            objective:
              "Demonstrates the core financial management flow, including statuses, amounts, due dates, and linked contacts.",
          },
          "period-overview": {
            alt: "Finora period overview with date filters and consolidated open, settled, and overdue totals",
            title: "Period overview",
            description:
              "Financial reporting by date range, with totals for open, settled, and overdue accounts.",
            objective:
              "Demonstrates date filtering, value consolidation, and the financial closing workflow for a selected period.",
          },
          contacts: {
            alt: "Finora contacts screen for maintaining customers and suppliers",
            title: "Contact management",
            description:
              "Create and maintain the contacts used in financial transactions.",
            objective:
              "Demonstrates how customers and suppliers related to the system's transactions are organized.",
          },
          login: {
            alt: "Finora authentication screen with email and password fields",
            title: "Authentication",
            description:
              "An application access flow protected by authentication.",
            objective:
              "Demonstrates secure entry into the SPA before financial resources become available.",
          },
        },
        architecture: {
          layers: [
            {
              name: "React",
              description: "The system's interface, navigation, and user experience.",
            },
            {
              name: "Laravel",
              description:
                "REST API, authentication, business rules, Jobs, the Scheduler, and data integration.",
            },
            {
              name: "PostgreSQL",
              description:
                "Relational persistence for users, contacts, transactions, and financial closings.",
            },
          ],
          supportingItems: [
            "Redis",
            "Laravel Sanctum",
            "Queues",
            "Scheduler",
            "Mailpit",
            "Docker",
          ],
        },
        stack: [
          {
            category: "frontend",
            technologies: ["React", "TypeScript", "Vite", "Axios"],
          },
          {
            category: "backend",
            technologies: ["PHP", "Laravel", "Laravel Sanctum", "REST API"],
          },
          {
            category: "database",
            technologies: ["PostgreSQL", "SQLite for testing"],
          },
          {
            category: "infrastructure",
            technologies: [
              "Docker",
              "Docker Compose",
              "Redis",
              "Laravel Queues",
              "Laravel Scheduler",
              "Mailpit",
            ],
          },
          {
            category: "quality",
            technologies: [
              "PHPUnit",
              "Laravel Pint",
              "Oxlint",
              "TypeScript",
              "Integration tests",
            ],
          },
        ],
        decisions: [
          {
            title: "Asynchronous processing with queues",
            description:
              "Potentially time-consuming operations are queued so they do not block HTTP requests.",
          },
          {
            title: "PostgreSQL as the source of truth",
            description:
              "Financial process state remains persisted in the database, while Redis serves as supporting infrastructure.",
          },
          {
            title: "Overdue as derived state",
            description:
              "An account is considered overdue based on its pending status and due date, avoiding unnecessary state duplication.",
          },
          {
            title: "Idempotency and retries",
            description:
              "Jobs and persistent records help prevent duplicate processing and support recovery from temporary failures.",
          },
          {
            title: "Docker as the official environment",
            description:
              "Application services run reproducibly through Docker Compose.",
          },
        ],
        learnings: [
          "Building a full stack financial application with decoupled frontend and backend layers.",
          "Using queues, Jobs, the Scheduler, and Redis in real asynchronous processing flows.",
          "Applying idempotency, retries, and reconciliation to financial processes.",
          "Integrating SPA authentication, PostgreSQL, Redis, email, and Docker infrastructure.",
          "Creating automated tests for critical business workflows.",
        ],
        result: {
          description:
            "The result is a functional, tested full stack financial application with authentication, contact management, accounts payable and receivable, settlements, indicators, automation, and asynchronous processing in a reproducible Docker environment.",
          highlights: [
            "React frontend integrated with the Laravel API",
            "Relational persistence with PostgreSQL",
            "Redis, queues, and the Scheduler for automation",
            "Financial closings with CSV generation and email delivery",
            "Reported test results of 66 automated tests and 232 assertions",
            "Reproducible Docker environment",
          ],
        },
      },
      "professional-management-system": {
        title: "Professional Management System",
        subtitle: "Full stack system for managing professionals and contacts",
        description:
          "A full stack system for managing professionals and their contacts, with a Next.js interface, a Spring Boot REST API, and PostgreSQL. It includes JWT authentication, a dashboard, and a Docker setup for local development.",
        shortDescription:
          "Manage professionals and their contacts with a dashboard and JWT authentication, using Next.js, Spring Boot, and PostgreSQL in a Docker environment.",
        category: "Full stack system",
        roleSummary: "Full stack architecture and development",
        imageAlt:
          "Professional Management System dashboard with an overview of the application",
        overview: {
          description:
            "Professional Management System is a full stack application that organizes professional and contact registration and lookup through an integrated frontend, backend, and database experience.",
          objective:
            "Build a reliable flow for creating, finding, updating, and deleting records without duplication or inconsistent data.",
          context:
            "The project evolved from a management API into a full stack system. The repository includes Docker configurations for local development and testing, along with a reference production topology.",
        },
        demonstrates: [
          { title: "Full stack architecture", description: "A clear separation between interface, business rules, and persistence keeps the solution cohesive and easy to evolve." },
          { title: "Protected authentication", description: "A JWT-based access flow restricts the administrative area to authorized users." },
          { title: "Domain modeling", description: "Professionals and contacts are organized with well-defined relationships, validations, and business rules." },
          { title: "Docker environment", description: "A containerized setup makes system execution more reproducible across environments." },
          { title: "Testing and continuous integration", description: "The GitHub Actions workflow runs backend and frontend tests, builds the application, and runs an end-to-end smoke test with Playwright." },
          { title: "Production readiness", description: "Separate configurations for development, testing, and a reference production environment." },
        ],
        roles: [
          { title: "Solution architecture", description: "Defined the integration between frontend, backend, database, and the responsibility boundaries of each layer." },
          { title: "Interface development", description: "Built authentication, dashboard, listing, and registration screens with clear user flows." },
          { title: "Backend and business rules", description: "Implemented endpoints, validations, DTOs, and consistent application responses." },
          { title: "Persistence and documentation", description: "Modeled relational data in PostgreSQL and organized the API for documentation and ongoing maintenance." },
        ],
        features: [
          { title: "User authentication", description: "Credential and JWT-protected access for the system's internal flows." },
          { title: "Operational dashboard", description: "An initial overview that guides navigation and brings together important system information." },
          { title: "Professional management", description: "List, search, create, update, and delete professional records." },
          { title: "Contact management", description: "Professional-contact relationships keep information organized." },
          { title: "Validation and consistent responses", description: "API rules reduce invalid data and make integration more predictable." },
          { title: "Endpoint documentation", description: "A foundation for consulting and testing the resources exposed by the REST API." },
        ],
        gallery: {
          login: { alt: "Professional Management System login screen", title: "Login", description: "A credential-based access flow into the system's administrative area.", objective: "Demonstrates authentication and protected access before navigating internal resources." },
          dashboard: { alt: "Professional Management System dashboard", title: "Dashboard", description: "A consolidated view of totals, professional status, departments, roles, and recent records.", objective: "Demonstrates how organizational indicators are grouped to support an initial view of operations." },
          professionals: { alt: "Professional list in the Professional Management System", title: "Professional list", description: "A table with search, filters for status, department, and role, ordering, and pagination.", objective: "Demonstrates scalable professional management for easier lookup, location, and status tracking." },
          "create-professional": { alt: "Professional creation screen in the Professional Management System", title: "Create professional", description: "A form organized around personal data and organizational placement to register a new professional.", objective: "Demonstrates a clear creation flow that guides input and applies domain validation rules." },
        },
        architecture: {
          layers: [
            { name: "Next.js", description: "The system's interface, navigation, and user experience." },
            { name: "Spring Boot", description: "REST API, business rules, authentication, and data access." },
            { name: "PostgreSQL", description: "Relational persistence for professionals, contacts, and application data." },
          ],
          supportingItems: ["JWT", "Docker", "GitHub Actions", "Testing", "Production configuration"],
        },
        stack: [
          { category: "frontend", technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS"] },
          { category: "backend", technologies: ["Java", "Spring Boot", "Spring Data JPA", "REST API"] },
          { category: "database", technologies: ["PostgreSQL"] },
          { category: "infrastructure", technologies: ["Docker", "Docker Compose", "JWT", "Deployment preparation"] },
          { category: "quality", technologies: ["Swagger / OpenAPI", "Backend tests", "Vitest", "Playwright", "GitHub Actions"] },
        ],
        decisions: [
          { title: "Clear layers", description: "Separation between controller, service, repository, entities, and DTOs keeps responsibilities clear." },
          { title: "DTOs at API boundaries", description: "Transfer objects prevent coupling between the persistence model and public contracts." },
          { title: "JWT-based authentication", description: "Tokens protect internal flows without exposing sensitive data in the interface." },
          { title: "Reproducible environment", description: "Docker provides a more predictable local setup and supports future deployment evolution." },
        ],
        learnings: [
          "Integrating frontend, backend, and database into a single application.",
          "Modeling entity relationships and organizing business rules.",
          "Building REST APIs with clearer contracts, validation, and error handling.",
          "Planning a solution ready for documentation, testing, and continuous delivery.",
        ],
        result: {
          description:
            "The system combines an interface, an API, and a database for managing professionals and contacts, with authentication, a dashboard, and automated checks. The repository documents how to run it locally with Docker Compose.",
          highlights: ["Frontend integrated with the backend", "Relational persistence with PostgreSQL", "Authentication and data management flows", "Repository tests and continuous integration"],
        },
      },
      "portfolio-pessoal": {
        title: "Professional Portfolio",
        subtitle: "Bilingual professional portfolio with project case studies",
        description:
          "A portfolio built with Next.js, React, TypeScript, and Tailwind CSS to present professional experience and projects in Portuguese and English. The responsive site includes individual case studies, PDF resumes in both languages, and a contact form.",
        shortDescription:
          "A responsive portfolio in Portuguese and English with project case studies, PDF resumes, a contact form, and automated checks in GitHub Actions.",
        category: "Professional portfolio",
        roleSummary: "Full stack design and development",
        imageAlt: "Portuguese portfolio homepage with a professional introduction and portrait in the hero",
        openGraphImage: { alt: "Brayan Favarin’s portfolio sharing artwork", url: "/images/og/portfolio-brayan-favarin.png" },
        overview: {
          description: "The site presents experience, skills, and projects in Portuguese and English, using the same responsive components with localized content.",
          objective: "Give recruiters and technology professionals direct access to professional experience, projects, and PDF resumes.",
          context: "Project pages use typed data. Stable slugs and IDs link translations, and GitHub Actions runs lint, type checking, locale consistency checks, and the production build.",
        },
        demonstrates: [
          { title: "Data-driven architecture", description: "Content is separated from components so new projects do not require structural interface changes." },
          { title: "Responsive experience", description: "Layouts and components are designed to keep reading comfortable across different screen sizes." },
          { title: "Built-in accessibility", description: "Keyboard navigation, visible focus, semantics, and reduced motion were considered from the start." },
          { title: "Automated quality checks", description: "GitHub Actions runs lint, TypeScript, locale consistency checks, and the build on pull requests and pushes to main." },
        ],
        roles: [
          { title: "Product direction", description: "Defined the narrative, content hierarchy, and goals for each portfolio area." },
          { title: "Visual identity", description: "Created a dark editorial technology system with reusable tokens and moderate accent color usage." },
          { title: "Frontend development", description: "Implemented the interface with the Next.js App Router, React, TypeScript, Tailwind CSS, and reusable components." },
          { title: "Quality and discovery", description: "Organized metadata, project pages, navigation, and content to support maintenance and future evolution." },
        ],
        features: [
          { title: "Anchor navigation", description: "Direct access to the main areas of the homepage, with keyboard support and a responsive menu." },
          { title: "Individual case studies", description: "Project pages generated from typed data, with image galleries and links between case studies." },
          { title: "Portuguese and English versions", description: "Localized routes and content, with a language switcher that opens the corresponding page." },
          { title: "Integrated contact form", description: "A contact form with shared validation, Cloudflare Turnstile verification, and delivery through Resend." },
          { title: "SEO and metadata", description: "Page-specific titles and descriptions, canonical URLs, hreflang, Open Graph, and a sitemap." },
          { title: "PDF resumes in both languages", description: "The Portuguese and English homepages each offer a direct download of the corresponding PDF resume." },
        ],
        gallery: {
          projects: {
            alt: "Project carousel featuring Finora with a preview of Professional Management System",
            title: "Featured projects",
            description: "Homepage carousel with Finora on the first slide, its technology stack, and a link to the case study.",
            objective: "Show how the interface presents and prioritizes projects.",
          },
          skills: {
            alt: "Portfolio skills catalog with five groups and highlighted technologies",
            title: "Technical skills",
            description: "The catalog groups skills into backend, frontend, databases, tools and DevOps, and development practices.",
            objective: "Show how the core stack and complementary skills are organized.",
          },
          experience: {
            alt: "Professional timeline with Cooperja, Mohawk Brasil, and Simples Dental",
            title: "Professional timeline",
            description: "Experience listed in reverse chronological order, with dates, responsibilities, and technologies.",
            objective: "Show how the portfolio presents professional history and the context for each role.",
          },
          "finora-mobile": {
            alt: "Start of the Finora case study on a mobile screen",
            title: "Case study on mobile",
            description: "The top of the Finora page, showing navigation, status, description, and a repository link.",
            objective: "Show the case study’s information hierarchy on a narrow screen.",
          },
        },
        architecture: {
          layers: [
            { name: "Next.js App Router", description: "Localized routes, prerendered project pages, and a contact endpoint." },
            { name: "React and typed content", description: "Responsive components shared across both languages, with content linked by stable keys." },
            { name: "GitHub Actions", description: "Lint, type checking, consistency checks across localized records, and build validation." },
          ],
          supportingItems: ["SEO", "Accessibility", "Cloudflare Turnstile", "PDF resumes by language", "Vercel"],
        },
        stack: [
          { category: "frontend", technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Motion"] },
          { category: "backend", technologies: ["Route Handlers", "Zod", "Cloudflare Turnstile", "Resend"] },
          { category: "database", technologies: ["No database in this version"] },
          { category: "infrastructure", technologies: ["Vercel", "GitHub Actions", "Environment variables"] },
          { category: "quality", technologies: ["ESLint", "TypeScript", "PT-BR and EN consistency checks", "Next.js build"] },
        ],
        decisions: [
          { title: "No ready-made template", description: "The interface was designed for this professional identity and content, without inheriting a generic theme's limitations." },
          { title: "Translations linked by stable identifiers", description: "Slugs and IDs keep project, gallery, experience, and skill translations linked to the right records when lists are reordered." },
          { title: "Server Components by default", description: "Interactivity is limited to the required points to preserve simplicity and performance." },
          { title: "Accessibility as a requirement", description: "Semantics, visible focus, and motion preferences are part of the implementation, not an afterthought." },
        ],
        learnings: ["Structuring a small, coherent design system for a real application.", "Using the App Router, dynamic routes, and Next.js metadata in a portfolio project.", "Balancing visual presence, performance, SEO, and accessibility.", "Creating a modular foundation for publishing new case studies."],
        result: {
          description: "A bilingual version of the portfolio is publicly accessible. Development continues in the repository, where GitHub Actions runs automated checks on changes.",
          highlights: ["Professional presentation in Portuguese and English", "Individual case studies with navigation between projects", "Contact form and PDF resumes in both languages", "Translations linked by stable keys and checked in continuous integration"],
        },
      },
    }),
  },
  experiences: {
    labels: { current: "Current", context: "Context", competencies: "Demonstrated competencies", technologies: "Technologies", technologyList: "Technologies used at {company}", timeline: "Professional timeline" },
    section: {
      eyebrow: "03 / Experience",
      title: "Experiences that have shaped the way I work.",
      description:
        "Practical experience in web application development, working on real projects with modern frontend, backend, and database technologies.",
    },
    items: localizeItems<Experience, ExperienceTranslation>(
      "Experiences",
      ptBrContent.experiences.items,
      (experience) => experience.id,
      {
        cooperja: {
          role: "Software Development Intern",
          period: "Aug 2026 — Present",
          description: [
            "Develop and maintain enterprise web applications with PHP, Laravel, Blade, and Livewire, including frontend and backend integration via REST APIs.",
            "Build an externally accessible web version of an enterprise document management system for viewing documents, with authentication and access control.",
            "Configure, maintain, and reproduce development environments with Docker and Docker Compose, configure Nginx as a reverse proxy, and integrate services. Troubleshoot infrastructure and communication between applications, and contribute to application architecture and environment recovery testing.",
          ],
          competencies: ["Enterprise web development", "API integration", "Containerization", "Infrastructure troubleshooting", "Recovery testing"],
        },
        "mohawk-brasil": {
          role: "Software Development Intern",
          period: "Aug 2025 — Jan 2026",
          description: [
            "Developed and maintained interfaces and reusable components with Angular and TypeScript for an enterprise system. Organized application workflows and integrated the frontend with backend services written in Python. Contributed to usability and user experience improvements, took part in technical meetings, and used Git for version control.",
          ],
          competencies: ["Frontend development", "Reusable components", "Frontend-backend integration", "Usability", "Git version control"],
        },
        "simples-dental": {
          role: "Software Development Intern",
          period: "Jan 2025 — Aug 2025",
          description: [
            "Developed and maintained web application features, implementing business rules with Java and Spring Boot and building interfaces with Angular and TypeScript. Integrated the frontend and backend via REST APIs, fixed bugs, improved features alongside the development team, and took part in Scrum meetings.",
          ],
          competencies: ["Full stack development", "Business rules", "REST APIs", "Application maintenance", "Scrum"],
        },
      } satisfies Record<(typeof ptBrContent.experiences.items)[number]["id"], ExperienceTranslation>,
      (experience, copy) => ({ ...experience, ...copy }),
    ),
  },
  technologies: {
    section: { eyebrow: "04 / Technologies", title: "Tools I use to turn ideas into applications.", description: "Technologies, tools, and practices used to build complete applications — from architecture and backend to frontend, databases, and production preparation." },
    focusDescription: "Technologies marked as Focus are part of my core development stack.",
    practicesDescription: "Principles that guide how I organize and develop solutions.",
    groups: localizeItems<TechnologyGroup, TechnologyGroupTranslation>(
      "Technology groups",
      ptBrContent.technologies.groups,
      (group) => group.category,
      {
        backend: {
          label: "Backend",
          items: {
            java: { description: "Primary backend language for REST API development." },
            "spring-boot": { description: "Framework used to build scalable Java applications." },
            php: { description: "Language used to develop and maintain web applications." },
            laravel: { description: "Framework used to build web applications and REST APIs." },
            nodejs: {},
            "rest-apis": {},
          },
        },
        frontend: {
          label: "Frontend",
          items: {
            angular: { description: "Primary framework for modern web interfaces." },
            react: { description: "Library for building interfaces with reusable components." },
            nextjs: {},
            typescript: { description: "Language used to build robust, well-structured frontend applications." },
            javascript: {},
            html: {},
            css: {},
            livewire: {},
          },
        },
        database: {
          label: "Databases",
          items: {
            postgresql: { description: "Relational database used in full stack applications and projects." },
            mysql: { description: "Relational database used in enterprise web applications." },
            mongodb: {},
            redis: {},
          },
        },
        tools: {
          label: "Tools and DevOps",
          items: {
            git: { description: "Code versioning and collaboration in a team." },
            docker: { description: "Containerization and consistent preparation for production." },
            "docker-compose": {},
            linux: {},
            nginx: {},
          },
        },
        practices: {
          label: "Development practices",
          items: {
            "layered-architecture": { name: "Software Architecture" },
            "component-organization": { name: "Component-based development" },
            "automated-testing": { name: "Automated Testing" },
            "agile-methodologies": {},
          },
        },
      } satisfies Record<TechnologyGroup["category"], TechnologyGroupTranslation>,
      (group, { label, items }) => ({
        ...group,
        label,
        items: localizeItems<Technology, TechnologyTranslation>(
          "Technologies in " + group.category,
          group.items,
          (technology) => technology.id,
          items,
          (technology, copy) => ({ ...technology, ...copy }),
        ),
      }),
    ),
  },
  contact: {
    eyebrow: "05 / Contact",
    title: "Let's build something together.",
    description: ["I am open to professional opportunities, projects, and conversations about software development.", "If you would like to learn more about my work or discuss an opportunity, please get in touch."],
    channelsLabel: "Professional channels",
    highlights: [
      { icon: "clock", title: "Quick response", description: "I usually reply within one business day." },
      { icon: "briefcase", title: "New opportunities", description: "I am available for professional opportunities, freelance work, and projects." },
      { icon: "sparkles", title: "Projects and partnerships", description: "Let's turn ideas into modern, scalable solutions." },
    ],
    form: {
      fields: { name: "Name", email: "Email", message: "Message", website: "Website" },
      send: "Send message",
      sending: "Sending...",
      turnstile: { label: "Security verification", loading: "Loading security verification...", pending: "Complete the security verification before sending your message.", failed: "Security verification failed. Please try again.", unavailable: "Security verification is temporarily unavailable. Please try again or use one of the contact channels below." },
      feedback: { genericError: "Your message could not be sent right now. Please try again or use one of the contact links below.", invalidFields: "Please review the highlighted fields and try again.", processingError: "Your message could not be processed.", success: "Message sent successfully. Thank you for getting in touch!" },
      validation: { nameMin: "Please enter a name with at least 2 characters.", nameMax: "Your name must be 80 characters or fewer.", emailInvalid: "Please enter a valid email address.", emailMax: "Your email must be 254 characters or fewer.", messageMin: "Your message must be at least 10 characters.", messageMax: "Your message must be 2000 characters or fewer." },
      email: { heading: "New message from the portfolio", nameLabel: "Name", emailLabel: "Email", messageLabel: "Message", originLabel: "Origin", originValue: "Professional portfolio", subjectPrefix: "New message from the portfolio" },
    },
  },
  ui: {
    skipToContent: "Skip to content",
    aboutAsideLabel: "Quick facts about {name}",
    navigation: { mainLabel: "Main navigation", mobileLabel: "Mobile navigation menu", openMenu: "Open navigation menu", closeMenu: "Close navigation menu", contact: "Contact", mobileContact: "Get in touch", items: { about: "About", projects: "Projects", experience: "Experience", technologies: "Technologies", contact: "Contact" } },
    languageSwitcher: { label: "Choose language", localeLabels: { "pt-BR": "PT", en: "EN" } },
    hero: { projects: "View projects", resume: "Download Resume", panelFile: "delivery.flow", panelActive: "in focus", panelFrom: "idea", panelTo: "quality software" },
    footer: { builtWith: "Built with Next.js, TypeScript, and Tailwind CSS.", copyright: "© 2026 {name}.", backToTop: "Back to top" },
    project: { statusPrefix: "Status: ", statusLabels: { completed: "Completed", published: "Published", "in-development": "In development", "in-evolution": "In evolution", planned: "Planned" }, stackCategories: { frontend: "Frontend", backend: "Backend", database: "Database", infrastructure: "Infrastructure", quality: "Quality" }, breadcrumb: { label: "Breadcrumb", home: "Home", projects: "Projects" }, card: { caseStudy: "Case study", code: "GitHub", deploy: "Deploy" }, overview: { title: "Overview", heading: "The project in perspective.", objective: "Objective", context: "Context", projectType: "Project type", role: "Role", status: "Status", year: "Year" }, sections: ["What this project demonstrates", "My role", "Features", "Gallery", "Architecture", "Technical stack", "Technical decisions", "Learnings", "Result", "Links"], gallery: { title: "Gallery", description: "Interfaces and visual records that help explain the project's experience and primary flows.", objective: "Objective:", openImage: "Open full-size image (new tab)" }, architectureFlowLabel: "Main architecture flow", architectureSupportingItems: "Supporting elements", links: { availableDescription: "Explore the public resources available to learn more about the project.", unavailableDescription: "Public links for this project will be added when they are available.", deploy: "View deployment", code: "GitHub", documentation: "Documentation" }, navigation: { returnToProjects: "Back to projects", previous: "Previous project", next: "Next project", previousProject: "Previous project", nextProject: "Next project" }, contact: { eyebrow: "Next step", button: "Get in touch" } },
    socialLinksLabel: "Social links",
    technology: { focus: "Focus", primary: "Core stack", complementary: "Complementary technologies", primaryPrefix: "Core technology:", practices: "Development practices" },
    notFound: { eyebrow: "404 / Page not found", title: "Page not found.", description: "The content you tried to access does not exist or has been moved.", home: "Back to home", projects: "View projects" },
  },
} as const satisfies LocaleContent;
