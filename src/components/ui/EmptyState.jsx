// EmptyState makes blank dashboards and sections feel intentional instead of broken.
import Button from "./Button";

export default function EmptyState({ action, description, icon: Icon, title }) {
  return (
    <div className="panel flex flex-col items-center justify-center px-6 py-12 text-center">
      {Icon && <Icon className="mb-4 h-10 w-10 text-teal-500" aria-hidden="true" />}
      <h2 className="text-lg font-bold text-slate-900 dark:text-white">{title}</h2>
      <p className="mt-2 max-w-md text-sm text-slate-500 dark:text-slate-400">{description}</p>
      {action && (
        <Button className="mt-5" onClick={action.onClick} icon={action.icon}>
          {action.label}
        </Button>
      )}
    </div>
  );
}
