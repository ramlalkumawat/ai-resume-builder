// SectionReorder uses native drag events to reorder resume sections without extra packages.
import { GripVertical } from "lucide-react";

const sectionLabels = {
  summary: "Summary",
  experience: "Experience",
  education: "Education",
  skills: "Skills",
  projects: "Projects",
  certifications: "Certifications",
  achievements: "Achievements",
  languages: "Languages",
  socialLinks: "Social links",
};

export default function SectionReorder({ order, onChange }) {
  function handleDrop(source, target) {
    if (source === target) return;
    const nextOrder = [...order];
    const [removed] = nextOrder.splice(source, 1);
    nextOrder.splice(target, 0, removed);
    onChange(nextOrder);
  }

  return (
    <div className="grid gap-2">
      {order.map((section, index) => (
        <div
          className="flex cursor-grab items-center gap-3 rounded-md border border-slate-200 bg-white px-3 py-2 text-sm font-semibold text-slate-700 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-100"
          draggable
          key={section}
          onDragOver={(event) => event.preventDefault()}
          onDragStart={(event) => event.dataTransfer.setData("text/plain", String(index))}
          onDrop={(event) => handleDrop(Number(event.dataTransfer.getData("text/plain")), index)}
        >
          <GripVertical className="h-4 w-4 text-slate-400" aria-hidden="true" />
          {sectionLabels[section]}
        </div>
      ))}
    </div>
  );
}
