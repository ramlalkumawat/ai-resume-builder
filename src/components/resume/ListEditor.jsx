// ListEditor handles repeatable resume sections like education, projects, and social links.
import { Plus, Trash2 } from "lucide-react";
import Button from "../ui/Button";
import InputField from "../ui/InputField";
import TextAreaField from "../ui/TextAreaField";
import { createId } from "../../utils/formatters";

export default function ListEditor({ fields, items, onChange, title, type }) {
  function addItem() {
    const nextItem = fields.reduce((item, field) => ({ ...item, [field.name]: "" }), { id: createId(type) });
    onChange([...items, nextItem]);
  }

  function updateItem(id, name, value) {
    onChange(items.map((item) => (item.id === id ? { ...item, [name]: value } : item)));
  }

  function removeItem(id) {
    onChange(items.filter((item) => item.id !== id));
  }

  return (
    <section className="space-y-3">
      <div className="flex items-center justify-between gap-3">
        <h3 className="font-bold text-slate-900 dark:text-white">{title}</h3>
        <Button icon={Plus} onClick={addItem} variant="secondary">
          Add
        </Button>
      </div>
      {items.length === 0 && <p className="rounded-md bg-slate-50 p-3 text-sm text-slate-500 dark:bg-slate-800">No items added yet.</p>}
      {items.map((item) => (
        <div className="rounded-lg border border-slate-200 p-4 dark:border-slate-800" key={item.id}>
          <div className="grid gap-3 sm:grid-cols-2">
            {fields.map((field) =>
              field.type === "textarea" ? (
                <div className="sm:col-span-2" key={field.name}>
                  <TextAreaField label={field.label} onChange={(event) => updateItem(item.id, field.name, event.target.value)} value={item[field.name]} />
                </div>
              ) : (
                <InputField key={field.name} label={field.label} onChange={(event) => updateItem(item.id, field.name, event.target.value)} value={item[field.name]} />
              ),
            )}
          </div>
          <Button className="mt-3" icon={Trash2} onClick={() => removeItem(item.id)} variant="ghost">
            Remove
          </Button>
        </div>
      ))}
    </section>
  );
}
