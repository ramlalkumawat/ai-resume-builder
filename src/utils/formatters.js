// Formatting helpers keep display values pleasant and consistent.
export function formatDateRange(start, end) {
  if (!start && !end) return "";
  return `${start || "Present"} - ${end || "Present"}`;
}

export function createId(prefix = "item") {
  return `${prefix}-${Date.now()}-${Math.random().toString(16).slice(2)}`;
}
