// Realistic dummy resume data lets users test the app immediately after login.
import { defaultSections } from "./templates";
import { createId } from "../utils/formatters";

export const dummyResume = {
  id: "resume-demo",
  title: "Frontend Developer Resume",
  role: "Frontend Developer",
  template: "modern",
  updatedAt: new Date().toISOString(),
  sectionOrder: defaultSections,
  personal: {
    name: "Aarav Sharma",
    headline: "Frontend Developer",
    email: "aarav.sharma@example.com",
    phone: "+91 98765 43210",
    location: "Bengaluru, India",
    website: "aarav.dev",
    summary:
      "Frontend Developer with 3+ years of experience building responsive SaaS dashboards, reusable React components, and accessible user experiences.",
    photo: "",
  },
  education: [
    {
      id: createId("education"),
      school: "National Institute of Technology",
      degree: "B.Tech in Computer Science",
      start: "2018",
      end: "2022",
      details: "Graduated with coursework in data structures, web engineering, and human-computer interaction.",
    },
  ],
  experience: [
    {
      id: createId("experience"),
      company: "NovaStack Labs",
      role: "Frontend Developer",
      start: "2023",
      end: "Present",
      details:
        "Built React dashboards, optimized page performance by 38%, and partnered with designers to ship a reusable component system.",
    },
    {
      id: createId("experience"),
      company: "PixelWorks Studio",
      role: "UI Developer Intern",
      start: "2022",
      end: "2023",
      details: "Converted Figma designs into responsive interfaces and improved form accessibility across client projects.",
    },
  ],
  skills: ["React", "JavaScript", "Tailwind CSS", "REST APIs", "Accessibility", "Git"],
  projects: [
    {
      id: createId("project"),
      name: "InsightBoard",
      link: "github.com/aarav/insightboard",
      details:
        "Created a responsive analytics dashboard with filters, charts, and saved views for sales operations teams.",
    },
  ],
  certifications: [
    {
      id: createId("certification"),
      name: "Meta Front-End Developer Certificate",
      issuer: "Coursera",
      year: "2024",
    },
  ],
  achievements: [
    {
      id: createId("achievement"),
      title: "Hackathon Finalist",
      details: "Placed in the top 5 teams for a hiring automation product prototype.",
    },
  ],
  languages: ["English", "Hindi"],
  socialLinks: [
    { id: createId("social"), label: "LinkedIn", url: "linkedin.com/in/aaravsharma" },
    { id: createId("social"), label: "GitHub", url: "github.com/aaravsharma" },
  ],
};

export function createBlankResume() {
  return {
    ...dummyResume,
    id: createId("resume"),
    title: "Untitled Resume",
    updatedAt: new Date().toISOString(),
    personal: {
      name: "",
      headline: "",
      email: "",
      phone: "",
      location: "",
      website: "",
      summary: "",
      photo: "",
    },
    education: [],
    experience: [],
    skills: [],
    projects: [],
    certifications: [],
    achievements: [],
    languages: [],
    socialLinks: [],
  };
}
