// DashboardPage lists saved resumes and provides common management actions.
import { useNavigate } from "react-router-dom";
import { Copy, Edit3, FilePlus2, FileText, Trash2 } from "lucide-react";
import AppHeader from "../components/layout/AppHeader";
import Button from "../components/ui/Button";
import EmptyState from "../components/ui/EmptyState";
import ProgressBar from "../components/ui/ProgressBar";
import { useResumes } from "../context/ResumeContext";
import { useToast } from "../context/ToastContext";
import { getResumeProgress } from "../utils/validation";

export default function DashboardPage() {
  const { createResume, deleteResume, duplicateResume, resumes } = useResumes();
  const { showToast } = useToast();
  const navigate = useNavigate();

  function handleCreate() {
    const id = createResume();
    showToast("New resume created.");
    navigate(`/builder/${id}`);
  }

  function handleDuplicate(id) {
    const copyId = duplicateResume(id);
    if (copyId) {
      showToast("Resume duplicated.");
      navigate(`/builder/${copyId}`);
    }
  }

  return (
    <div className="app-shell">
      <AppHeader />
      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wide text-teal-600">Dashboard</p>
            <h1 className="mt-2 text-3xl font-black tracking-normal text-slate-950 dark:text-white">Your resumes</h1>
            <p className="mt-2 text-slate-500 dark:text-slate-400">Create, edit, duplicate, and manage resumes saved in this browser.</p>
          </div>
          <Button icon={FilePlus2} onClick={handleCreate}>Create resume</Button>
        </div>

        {resumes.length === 0 ? (
          <EmptyState
            action={{ icon: FilePlus2, label: "Create your first resume", onClick: handleCreate }}
            description="Start with a blank resume and use AI suggestions to fill it faster."
            icon={FileText}
            title="No resumes yet"
          />
        ) : (
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {resumes.map((resume) => (
              <article className="panel p-5 transition hover:-translate-y-1 hover:shadow-soft" key={resume.id}>
                <div className="mb-5 flex items-start justify-between gap-3">
                  <div>
                    <h2 className="text-lg font-bold text-slate-900 dark:text-white">{resume.title}</h2>
                    <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">{resume.personal.name || "Unnamed candidate"} · {resume.role}</p>
                  </div>
                  <span className="rounded-full bg-teal-50 px-3 py-1 text-xs font-bold text-teal-700 dark:bg-teal-950 dark:text-teal-200">{resume.template}</span>
                </div>
                <ProgressBar value={getResumeProgress(resume)} />
                <div className="mt-5 flex flex-wrap gap-2">
                  <Button icon={Edit3} onClick={() => navigate(`/builder/${resume.id}`)}>Edit</Button>
                  <Button icon={Copy} onClick={() => handleDuplicate(resume.id)} variant="secondary">Duplicate</Button>
                  <Button icon={Trash2} onClick={() => (deleteResume(resume.id), showToast("Resume deleted.", "info"))} variant="ghost">Delete</Button>
                </div>
              </article>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
