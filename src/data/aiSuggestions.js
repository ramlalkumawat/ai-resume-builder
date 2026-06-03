// Role-based suggestion data simulates AI output without needing an external API.
export const jobRoles = ["Frontend Developer", "MERN Developer", "Data Analyst", "Product Designer"];

export const aiSuggestions = {
  "Frontend Developer": {
    summaries: [
      "Frontend Developer with a strong eye for accessible interfaces, reusable React components, and performance-focused user experiences.",
      "Detail-oriented UI engineer experienced in building responsive dashboards, design systems, and production-ready React applications.",
    ],
    skills: ["React", "JavaScript", "TypeScript", "Tailwind CSS", "Accessibility", "REST APIs"],
    projects: [
      "Built a responsive analytics dashboard with reusable chart components and role-based views.",
      "Created a component library that reduced repeated UI code and improved delivery speed across teams.",
    ],
  },
  "MERN Developer": {
    summaries: [
      "Full-stack MERN Developer skilled in building scalable APIs, intuitive React interfaces, and secure authentication flows.",
      "JavaScript developer experienced with MongoDB, Express, React, and Node.js for end-to-end product delivery.",
    ],
    skills: ["MongoDB", "Express.js", "React", "Node.js", "JWT", "API Design"],
    projects: [
      "Developed a task management platform with JWT authentication and real-time status updates.",
      "Built a marketplace API with validation, pagination, search, and admin moderation tools.",
    ],
  },
  "Data Analyst": {
    summaries: [
      "Data Analyst with experience turning complex datasets into clear dashboards, business insights, and measurable recommendations.",
      "Analytical problem-solver skilled in SQL, Python, visualization, and stakeholder-friendly reporting.",
    ],
    skills: ["SQL", "Python", "Excel", "Power BI", "Tableau", "Data Cleaning"],
    projects: [
      "Analyzed customer churn patterns and presented retention recommendations to business stakeholders.",
      "Created an automated sales dashboard that reduced weekly reporting time by 70%.",
    ],
  },
  "Product Designer": {
    summaries: [
      "Product Designer focused on research-led UX, polished visual systems, and practical collaboration with engineering teams.",
      "Human-centered designer experienced in wireframes, prototypes, usability testing, and design system documentation.",
    ],
    skills: ["Figma", "User Research", "Wireframing", "Prototyping", "Design Systems", "Usability Testing"],
    projects: [
      "Redesigned onboarding flows to improve activation and reduce user drop-off.",
      "Built a design system foundation with tokens, reusable components, and accessibility notes.",
    ],
  },
};
