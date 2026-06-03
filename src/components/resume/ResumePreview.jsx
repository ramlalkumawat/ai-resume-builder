// ResumePreview renders the selected template and is also used as the PDF capture target.
import { forwardRef } from "react";
import { Mail, MapPin, Phone, Globe } from "lucide-react";
import { formatDateRange } from "../../utils/formatters";

const sectionTitles = {
  summary: "Profile",
  experience: "Experience",
  education: "Education",
  skills: "Skills",
  projects: "Projects",
  certifications: "Certifications",
  achievements: "Achievements",
  languages: "Languages",
  socialLinks: "Links",
};

function Section({ children, title }) {
  if (!children) return null;
  return (
    <section className="break-inside-avoid">
      <h3 className="resume-heading mb-2">{title}</h3>
      {children}
    </section>
  );
}

function ContactItem({ icon: Icon, text }) {
  if (!text) return null;
  return (
    <span className="inline-flex items-center gap-1.5 text-xs text-slate-600">
      <Icon className="h-3.5 w-3.5" aria-hidden="true" />
      {text}
    </span>
  );
}

const ResumePreview = forwardRef(function ResumePreview({ resume }, ref) {
  const isModern = resume.template === "modern";
  const isMinimal = resume.template === "minimal";

  function renderSection(section) {
    switch (section) {
      case "summary":
        return resume.personal.summary ? (
          <Section title={sectionTitles.summary}>
            <p className="text-sm leading-6 text-slate-700">{resume.personal.summary}</p>
          </Section>
        ) : null;
      case "experience":
        return resume.experience.length ? (
          <Section title={sectionTitles.experience}>
            <div className="space-y-4">
              {resume.experience.map((item) => (
                <div key={item.id}>
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <p className="font-bold text-slate-900">{item.role}</p>
                    <p className="text-xs font-semibold text-slate-500">{formatDateRange(item.start, item.end)}</p>
                  </div>
                  <p className="text-sm font-semibold text-teal-700">{item.company}</p>
                  <p className="mt-1 text-sm leading-6 text-slate-700">{item.details}</p>
                </div>
              ))}
            </div>
          </Section>
        ) : null;
      case "education":
        return resume.education.length ? (
          <Section title={sectionTitles.education}>
            <div className="space-y-3">
              {resume.education.map((item) => (
                <div key={item.id}>
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <p className="font-bold text-slate-900">{item.degree}</p>
                    <p className="text-xs font-semibold text-slate-500">{formatDateRange(item.start, item.end)}</p>
                  </div>
                  <p className="text-sm text-slate-700">{item.school}</p>
                  {item.details && <p className="mt-1 text-sm leading-6 text-slate-600">{item.details}</p>}
                </div>
              ))}
            </div>
          </Section>
        ) : null;
      case "skills":
        return resume.skills.length ? (
          <Section title={sectionTitles.skills}>
            <div className="flex flex-wrap gap-2">
              {resume.skills.map((skill) => (
                <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700" key={skill}>
                  {skill}
                </span>
              ))}
            </div>
          </Section>
        ) : null;
      case "projects":
        return resume.projects.length ? (
          <Section title={sectionTitles.projects}>
            <div className="space-y-3">
              {resume.projects.map((project) => (
                <div key={project.id}>
                  <p className="font-bold text-slate-900">{project.name}</p>
                  {project.link && <p className="text-xs font-semibold text-teal-700">{project.link}</p>}
                  <p className="mt-1 text-sm leading-6 text-slate-700">{project.details}</p>
                </div>
              ))}
            </div>
          </Section>
        ) : null;
      case "certifications":
        return resume.certifications.length ? (
          <Section title={sectionTitles.certifications}>
            <ul className="space-y-2 text-sm text-slate-700">
              {resume.certifications.map((cert) => (
                <li key={cert.id}>
                  <strong className="text-slate-900">{cert.name}</strong> · {cert.issuer} {cert.year && `(${cert.year})`}
                </li>
              ))}
            </ul>
          </Section>
        ) : null;
      case "achievements":
        return resume.achievements.length ? (
          <Section title={sectionTitles.achievements}>
            <ul className="space-y-2 text-sm leading-6 text-slate-700">
              {resume.achievements.map((achievement) => (
                <li key={achievement.id}>
                  <strong className="text-slate-900">{achievement.title}:</strong> {achievement.details}
                </li>
              ))}
            </ul>
          </Section>
        ) : null;
      case "languages":
        return resume.languages.length ? (
          <Section title={sectionTitles.languages}>
            <p className="text-sm text-slate-700">{resume.languages.join(", ")}</p>
          </Section>
        ) : null;
      case "socialLinks":
        return resume.socialLinks.length ? (
          <Section title={sectionTitles.socialLinks}>
            <div className="space-y-1 text-sm text-slate-700">
              {resume.socialLinks.map((link) => (
                <p key={link.id}>
                  <strong className="text-slate-900">{link.label}:</strong> {link.url}
                </p>
              ))}
            </div>
          </Section>
        ) : null;
      default:
        return null;
    }
  }

  return (
    <article className={`resume-page ${isMinimal ? "p-10" : ""}`} ref={ref}>
      <header className={`${isModern ? "border-b-4 border-teal-600 pb-6" : "border-b border-slate-200 pb-5"}`}>
        <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-4xl font-black tracking-normal text-slate-950">{resume.personal.name || "Your Name"}</h1>
            <p className="mt-2 text-base font-semibold text-teal-700">{resume.personal.headline || resume.role}</p>
          </div>
          {resume.personal.photo && (
            <img alt="" className="h-24 w-24 rounded-full object-cover ring-4 ring-teal-100" src={resume.personal.photo} />
          )}
        </div>
        <div className="mt-4 flex flex-wrap gap-x-4 gap-y-2">
          <ContactItem icon={Mail} text={resume.personal.email} />
          <ContactItem icon={Phone} text={resume.personal.phone} />
          <ContactItem icon={MapPin} text={resume.personal.location} />
          <ContactItem icon={Globe} text={resume.personal.website} />
        </div>
      </header>
      <div className={`mt-6 grid gap-6 ${isMinimal ? "" : "md:grid-cols-[1fr_0.65fr]"}`}>
        {isMinimal ? (
          <div className="space-y-6">{resume.sectionOrder.map((section) => <div key={section}>{renderSection(section)}</div>)}</div>
        ) : (
          <>
            <div className="space-y-6">
              {resume.sectionOrder
                .filter((section) => ["summary", "experience", "projects", "education"].includes(section))
                .map((section) => <div key={section}>{renderSection(section)}</div>)}
            </div>
            <div className="space-y-6 rounded-lg bg-slate-50 p-4">
              {resume.sectionOrder
                .filter((section) => !["summary", "experience", "projects", "education"].includes(section))
                .map((section) => <div key={section}>{renderSection(section)}</div>)}
            </div>
          </>
        )}
      </div>
    </article>
  );
});

export default ResumePreview;
