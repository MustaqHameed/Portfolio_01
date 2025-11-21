/* Alpine.js shared state for the Behance-inspired portfolio */
function portfolioApp() {
  return {
    isMobileNavOpen: false,
    aboutExpanded: false,
    hoveredProject: null,
    linkedInStats: {
      views: "8,500+",
      appreciations: "320+",
      followers: "1,900+",
    },
    aboutShort:
      "Java full stack engineer crafting human-centered products with Spring Boot, React, and AI-assisted DX.",
    aboutFull:
      "Java full stack engineer delivering resilient microservices, intuitive interfaces, and prompt-engineered automations. Experienced across fintech, edtech, and enterprise tooling with an obsession for developer experience and polish.",
    heroBadges: [
      { label: "Spring Boot" },
      { label: "Microservices" },
      { label: "React" },
      { label: "Prompt Ops" },
      { label: "Cloud Ready" },
    ],
    skills: [
      "Java",
      "Python",
      "Spring Boot",
      "React",
      "Node",
      "Express",
      "Hibernate",
      "REST APIs",
      "MySQL",
      "MongoDB",
      "Git",
      "Postman",
      "Maven",
      "HTML",
      "CSS",
      "JavaScript",
      "Bootstrap",
    ],
    experience: [
      {
        title: "Java Full Stack Trainee",
        company: "Codegnan IT Solutions",
        timeline: "2024 — Present",
        type: "Onsite",
        points: [
          "Delivered Spring Boot microservices with JWT security and Swagger documentation.",
          "Created responsive dashboards powered by React + Tailwind, driving 30% faster demos.",
          "Automated CI-ready REST collections using Postman + Newman.",
        ],
      },
      {
        title: "Full Stack Intern",
        company: "Rooman Technologies",
        timeline: "2023",
        type: "Hybrid",
        points: [
          "Built MERN-based admin portals with reusable component kit.",
          "Implemented Node/Express APIs with MongoDB Atlas & role-based auth.",
          "Improved Lighthouse performance scores from 61 to 92.",
        ],
      },
      {
        title: "MERN Developer",
        company: "BlackBucks Engineers",
        timeline: "2022 — 2023",
        type: "Remote",
        points: [
          "Led design systems aligning with Behance aesthetics for travel & fintech products.",
          "Integrated third-party fintech APIs with secure token workflows.",
          "Shipped reusable prompt-engineering snippets for AI support flows.",
        ],
      },
    ],
    projects: [
      {
        title: "Ecom Full Stack Platform",
        subtitle: "Java + React e-commerce stack with secure checkout flows.",
        category: "Full Stack",
        image: "assets/images/ecom.jpg",
        tags: ["Java", "Spring Boot", "React"],
      },
      {
        title: "Task Tracker MERN",
        subtitle: "JWT-secured task & project management dashboard.",
        category: "Productivity",
        image: "assets/images/task.jpg",
        tags: ["MERN", "JWT", "Tailwind"],
      },
    ],
  };
}

