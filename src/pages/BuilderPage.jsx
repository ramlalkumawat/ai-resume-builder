// BuilderPage combines form editing, AI suggestions, section ordering, preview, and PDF download.
import { useMemo, useRef, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { ArrowLeft, Download, Save } from "lucide-react";
import AiSuggestionPanel from "../components/resume/AiSuggestionPanel";
import ResumeForm from "../components/resume/ResumeForm";
import ResumePreview from "../components/resume/ResumePreview";
import SectionReorder from "../components/resume/SectionReorder";
import AppHeader from "../components/layout/AppHeader";
import Button from "../components/ui/Button";
import ProgressBar from "../components/ui/ProgressBar";
import { useResumes } from "../context/ResumeContext";
import { useToast } from "../context/ToastContext";
import { createId } from "../utils/formatters";
import { downloadResumePdf } from "../utils/pdf";
import { getResumeProgress, validateEmail, validateRequired } from "../utils/validation";

export default function BuilderPage() {
  const { resumeId } = useParams();
  const { resumes, updateResume } = useResumes();
  const resume = useMemo(() => resumes.find((item) => item.id === resumeId), [resumeId, resumes]);
  const [errors, setErrors] = useState({});
  const [isDownloading, setIsDownloading] = useState(false);
  const previewRef = useRef(null);
  const { showToast } = useToast();
  const navigate = useNavigate();

  if (!resume) {
    return (
      <div className="app-shell">
        <AppHeader />
        <main className="mx-auto max-w-3xl px-4 py-16 text-center">
          <h1 className="text-2xl font-black">Resume not found</h1>
          <p className="mt-2 text-slate-500">The resume may have been deleted or the link is incorrect.</p>
          <Button className="mt-6" onClick={() => navigate("/dashboard")}>Back to dashboard</Button>
        </main>
      </div>
    );
  }

  function update(changes) {
    updateResume(resume.id, changes);
  }

  function validateResume() {
    const nextErrors = {
      name: validateRequired(resume.personal.name, "Full name"),
      email: validateEmail(resume.personal.email),
    };
    setErrors(nextErrors);
    return !Object.values(nextErrors).some(Boolean);
  }

  function handleSave() {
    if (!validateResume()) {
      showToast("Please fix the highlighted fields.", "error");
      return;
    }
    showToast("Resume saved locally.");
  }

  async function handleDownload() {
    if (!validateResume()) {
      showToast("Complete required fields before downloading.", "error");
      return;
    }
    try {
      setIsDownloading(true);
      await downloadResumePdf(previewRef.current, `${resume.title || "resume"}.pdf`);
      showToast("PDF downloaded.");
    } catch (error) {
      showToast(error.message, "error");
    } finally {
      setIsDownloading(false);
    }
  }

  function applySkills(skills) {
    update({ skills: Array.from(new Set([...resume.skills, ...skills])) });
    showToast("Suggested skills added.");
  }

  function applyProject(details) {
    update({
      projects: [
        ...resume.projects,
        { id: createId("project"), name: `${resume.role} Project`, link: "", details },
      ],
    });
    showToast("Project suggestion added.");
  }

  return (
    <div className="app-shell">
      <AppHeader />
      <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
        <div className="mb-6 flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
          <div>
            <Link className="mb-3 inline-flex items-center gap-2 text-sm font-semibold text-slate-500 hover:text-teal-600" to="/dashboard">
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              Back to dashboard
            </Link>
            <h1 className="text-3xl font-black tracking-normal text-slate-950 dark:text-white">Resume builder</h1>
          </div>
          <div className="flex flex-wrap gap-2">
            <Button icon={Save} onClick={handleSave} variant="secondary">Save</Button>
            <Button icon={Download} isLoading={isDownloading} onClick={handleDownload}>Download PDF</Button>
          </div>
        </div>

        <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_420px]">
          <div className="space-y-6">
            <div className="panel p-4">
              <ProgressBar value={getResumeProgress(resume)} />
            </div>
            <ResumeForm errors={errors} resume={resume} update={update} />
          </div>

          <aside className="space-y-6 xl:sticky xl:top-24 xl:self-start">
            <AiSuggestionPanel
              onApplyProject={applyProject}
              onApplySkills={applySkills}
              onApplySummary={(summary) => update({ personal: { ...resume.personal, summary } })}
              onRoleChange={(role) => update({ role })}
              role={resume.role}
            />
            <section className="panel p-4">
              <h2 className="mb-4 font-bold text-slate-900 dark:text-white">Section order</h2>
              <SectionReorder onChange={(sectionOrder) => update({ sectionOrder })} order={resume.sectionOrder} />
            </section>
            <section className="overflow-auto rounded-lg border border-slate-200 bg-slate-100 p-3 dark:border-slate-800 dark:bg-slate-900">
              <div className="origin-top-left scale-[0.48] sm:scale-[0.52] md:scale-[0.58] xl:scale-[0.48]">
                <ResumePreview ref={previewRef} resume={resume} />
              </div>
            </section>
          </aside>
        </div>
      </main>
    </div>
  );
}
