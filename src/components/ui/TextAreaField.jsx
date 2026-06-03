// TextAreaField reuses the same form language for longer resume content.
export default function TextAreaField({ error, label, rows = 4, ...props }) {
  return (
    <label className="block">
      <span className="label">{label}</span>
      <textarea className={`field resize-y ${error ? "border-rose-400" : ""}`} rows={rows} {...props} />
      {error && <span className="mt-1 block text-xs text-rose-500">{error}</span>}
    </label>
  );
}
