// ResumeForm collects all editable resume content in organized beginner-friendly sections.
import InputField from "../ui/InputField";
import TextAreaField from "../ui/TextAreaField";
import ListEditor from "./ListEditor";
import ProfileImageUpload from "./ProfileImageUpload";
import TagEditor from "./TagEditor";
import TemplateSelector from "./TemplateSelector";

const educationFields = [
  { name: "school", label: "School" },
  { name: "degree", label: "Degree" },
  { name: "start", label: "Start" },
  { name: "end", label: "End" },
  { name: "details", label: "Details", type: "textarea" },
];

const experienceFields = [
  { name: "company", label: "Company" },
  { name: "role", label: "Role" },
  { name: "start", label: "Start" },
  { name: "end", label: "End" },
  { name: "details", label: "Details", type: "textarea" },
];

const projectFields = [
  { name: "name", label: "Project name" },
  { name: "link", label: "Link" },
  { name: "details", label: "Description", type: "textarea" },
];

export default function ResumeForm({ errors, resume, update }) {
  function updatePersonal(name, value) {
    update({ personal: { ...resume.personal, [name]: value } });
  }

  return (
    <div className="space-y-6">
      <section className="panel space-y-4 p-4">
        <h2 className="text-lg font-bold text-slate-900 dark:text-white">Resume setup</h2>
        <InputField label="Resume title" onChange={(event) => update({ title: event.target.value })} value={resume.title} />
        <TemplateSelector onSelect={(template) => update({ template })} selected={resume.template} />
      </section>

      <section className="panel space-y-4 p-4">
        <h2 className="text-lg font-bold text-slate-900 dark:text-white">Personal details</h2>
        <ProfileImageUpload image={resume.personal.photo} onChange={(photo) => updatePersonal("photo", photo)} />
        <div className="grid gap-4 sm:grid-cols-2">
          <InputField error={errors.name} label="Full name" onChange={(event) => updatePersonal("name", event.target.value)} value={resume.personal.name} />
          <InputField label="Headline" onChange={(event) => updatePersonal("headline", event.target.value)} value={resume.personal.headline} />
          <InputField error={errors.email} label="Email" onChange={(event) => updatePersonal("email", event.target.value)} value={resume.personal.email} />
          <InputField label="Phone" onChange={(event) => updatePersonal("phone", event.target.value)} value={resume.personal.phone} />
          <InputField label="Location" onChange={(event) => updatePersonal("location", event.target.value)} value={resume.personal.location} />
          <InputField label="Website" onChange={(event) => updatePersonal("website", event.target.value)} value={resume.personal.website} />
        </div>
        <TextAreaField label="Professional summary" onChange={(event) => updatePersonal("summary", event.target.value)} value={resume.personal.summary} />
      </section>

      <section className="panel space-y-5 p-4">
        <ListEditor fields={experienceFields} items={resume.experience} onChange={(experience) => update({ experience })} title="Experience" type="experience" />
        <ListEditor fields={educationFields} items={resume.education} onChange={(education) => update({ education })} title="Education" type="education" />
        <TagEditor items={resume.skills} label="Skills" onChange={(skills) => update({ skills })} placeholder="Add a skill" />
        <ListEditor fields={projectFields} items={resume.projects} onChange={(projects) => update({ projects })} title="Projects" type="project" />
        <ListEditor fields={[{ name: "name", label: "Certification" }, { name: "issuer", label: "Issuer" }, { name: "year", label: "Year" }]} items={resume.certifications} onChange={(certifications) => update({ certifications })} title="Certifications" type="certification" />
        <ListEditor fields={[{ name: "title", label: "Achievement" }, { name: "details", label: "Details", type: "textarea" }]} items={resume.achievements} onChange={(achievements) => update({ achievements })} title="Achievements" type="achievement" />
        <TagEditor items={resume.languages} label="Languages" onChange={(languages) => update({ languages })} placeholder="Add a language" />
        <ListEditor fields={[{ name: "label", label: "Platform" }, { name: "url", label: "URL" }]} items={resume.socialLinks} onChange={(socialLinks) => update({ socialLinks })} title="Social links" type="social" />
      </section>
    </div>
  );
}
