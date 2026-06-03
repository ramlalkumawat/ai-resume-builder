// TemplateSelector lets users switch the resume design while keeping content intact.
import { Check } from "lucide-react";
import { resumeTemplates } from "../../data/templates";

export default function TemplateSelector({ selected, onSelect }) {
  return (
    <div className="grid gap-3 sm:grid-cols-3">
      {resumeTemplates.map((template) => (
        <button
          className={`rounded-lg border p-3 text-left transition hover:-translate-y-0.5 hover:shadow-md ${
            selected === template.id
              ? "border-teal-500 bg-teal-50 dark:bg-teal-950/40"
              : "border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900"
          }`}
          key={template.id}
          onClick={() => onSelect(template.id)}
          type="button"
        >
          <div className={`mb-3 h-16 rounded-md ${template.accent}`} />
          <div className="flex items-center justify-between gap-2">
            <p className="font-semibold text-slate-900 dark:text-white">{template.name}</p>
            {selected === template.id && <Check className="h-4 w-4 text-teal-600" aria-hidden="true" />}
          </div>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">{template.description}</p>
        </button>
      ))}
    </div>
  );
}
