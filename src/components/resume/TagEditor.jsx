// TagEditor manages comma-free list fields such as skills and languages.
import { Plus, X } from "lucide-react";
import { useState } from "react";
import Button from "../ui/Button";

export default function TagEditor({ items, label, onChange, placeholder }) {
  const [value, setValue] = useState("");

  function addTag() {
    const nextValue = value.trim();
    if (!nextValue || items.includes(nextValue)) return;
    onChange([...items, nextValue]);
    setValue("");
  }

  return (
    <section>
      <span className="label">{label}</span>
      <div className="flex gap-2">
        <input className="field" onChange={(event) => setValue(event.target.value)} onKeyDown={(event) => event.key === "Enter" && (event.preventDefault(), addTag())} placeholder={placeholder} value={value} />
        <Button aria-label={`Add ${label}`} icon={Plus} onClick={addTag} />
      </div>
      <div className="mt-3 flex flex-wrap gap-2">
        {items.map((item) => (
          <span className="inline-flex items-center gap-1 rounded-full bg-teal-50 px-3 py-1 text-sm font-medium text-teal-700 dark:bg-teal-950 dark:text-teal-200" key={item}>
            {item}
            <button aria-label={`Remove ${item}`} onClick={() => onChange(items.filter((current) => current !== item))} type="button">
              <X className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </span>
        ))}
      </div>
    </section>
  );
}
