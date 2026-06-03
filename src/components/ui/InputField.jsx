// InputField displays a label, input, and optional validation error in one component.
export default function InputField({ error, label, ...props }) {
  return (
    <label className="block">
      <span className="label">{label}</span>
      <input className={`field ${error ? "border-rose-400" : ""}`} {...props} />
      {error && <span className="mt-1 block text-xs text-rose-500">{error}</span>}
    </label>
  );
}
