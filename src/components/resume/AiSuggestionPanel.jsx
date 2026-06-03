// AiSuggestionPanel provides role-based writing snippets users can insert into the resume.
import { Sparkles } from "lucide-react";
import Button from "../ui/Button";
import { aiSuggestions, jobRoles } from "../../data/aiSuggestions";

export default function AiSuggestionPanel({ role, onApplyProject, onApplySkills, onApplySummary, onRoleChange }) {
  const suggestions = aiSuggestions[role] || aiSuggestions[jobRoles[0]];

  return (
    <aside className="panel p-4">
      <div className="mb-4 flex items-center gap-2">
        <Sparkles className="h-5 w-5 text-teal-500" aria-hidden="true" />
        <h2 className="font-bold text-slate-900 dark:text-white">AI suggestions</h2>
      </div>
      <label className="block">
        <span className="label">Job role</span>
        <select className="field" onChange={(event) => onRoleChange(event.target.value)} value={role}>
          {jobRoles.map((jobRole) => (
            <option key={jobRole}>{jobRole}</option>
          ))}
        </select>
      </label>
      <div className="mt-4 space-y-4">
        <div>
          <p className="label">Professional summaries</p>
          {suggestions.summaries.map((summary) => (
            <button
              className="mb-2 w-full rounded-md bg-slate-50 p-3 text-left text-sm text-slate-700 transition hover:bg-teal-50 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
              key={summary}
              onClick={() => onApplySummary(summary)}
              type="button"
            >
              {summary}
            </button>
          ))}
        </div>
        <Button className="w-full" onClick={() => onApplySkills(suggestions.skills)} icon={Sparkles} variant="secondary">
          Add suggested skills
        </Button>
        <div>
          <p className="label">Project descriptions</p>
          {suggestions.projects.map((project) => (
            <button
              className="mb-2 w-full rounded-md bg-slate-50 p-3 text-left text-sm text-slate-700 transition hover:bg-teal-50 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
              key={project}
              onClick={() => onApplyProject(project)}
              type="button"
            >
              {project}
            </button>
          ))}
        </div>
      </div>
    </aside>
  );
}
