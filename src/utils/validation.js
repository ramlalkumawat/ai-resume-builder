// Validation helpers keep beginner-friendly checks close to the form layer.
export function validateRequired(value, label) {
  if (!String(value || "").trim()) {
    return `${label} is required.`;
  }
  return "";
}

export function validateEmail(value) {
  if (!value) return "Email is required.";
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value) ? "" : "Enter a valid email.";
}

export function getResumeProgress(resume) {
  const checks = [
    resume.personal.name,
    resume.personal.email,
    resume.personal.phone,
    resume.personal.summary,
    resume.experience.length,
    resume.education.length,
    resume.skills.length >= 3,
    resume.projects.length,
    resume.languages.length,
    resume.socialLinks.length,
  ];
  return Math.round((checks.filter(Boolean).length / checks.length) * 100);
}
