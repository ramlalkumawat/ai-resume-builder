// Progress bar gives users a quick sense of resume completion.
export default function ProgressBar({ value }) {
  return (
    <div>
      <div className="mb-2 flex items-center justify-between text-sm">
        <span className="font-semibold text-slate-700 dark:text-slate-200">Resume progress</span>
        <span className="text-slate-500 dark:text-slate-400">{value}%</span>
      </div>
      <div className="h-2 overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
        <div className="h-full rounded-full bg-teal-500 transition-all" style={{ width: `${value}%` }} />
      </div>
    </div>
  );
}
