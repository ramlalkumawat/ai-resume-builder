// Template metadata controls preview styling and user-facing template choices.
export const resumeTemplates = [
  {
    id: "classic",
    name: "Classic",
    description: "Clean two-column structure for corporate roles.",
    accent: "bg-slate-900",
    previewClass: "template-classic",
  },
  {
    id: "modern",
    name: "Modern",
    description: "Bold header and teal accents for tech roles.",
    accent: "bg-teal-600",
    previewClass: "template-modern",
  },
  {
    id: "minimal",
    name: "Minimal",
    description: "Spacious layout for concise resumes.",
    accent: "bg-indigo-600",
    previewClass: "template-minimal",
  },
];

export const defaultSections = [
  "summary",
  "experience",
  "education",
  "skills",
  "projects",
  "certifications",
  "achievements",
  "languages",
  "socialLinks",
];
