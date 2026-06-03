// Resume context owns all CRUD operations and persists resumes in Local Storage.
import { createContext, useContext, useMemo } from "react";
import { dummyResume, createBlankResume } from "../data/dummyResume";
import { useLocalStorage } from "../hooks/useLocalStorage";
import { createId } from "../utils/formatters";

const ResumeContext = createContext(null);

export function ResumeProvider({ children }) {
  const [resumes, setResumes] = useLocalStorage("resume_builder_resumes", [dummyResume]);

  function createResume() {
    const resume = createBlankResume();
    setResumes((current) => [resume, ...current]);
    return resume.id;
  }

  function updateResume(id, updater) {
    setResumes((current) =>
      current.map((resume) => {
        if (resume.id !== id) return resume;
        const changes = typeof updater === "function" ? updater(resume) : updater;
        return { ...resume, ...changes, updatedAt: new Date().toISOString() };
      }),
    );
  }

  function duplicateResume(id) {
    const source = resumes.find((resume) => resume.id === id);
    if (!source) return null;
    const copy = {
      ...source,
      id: createId("resume"),
      title: `${source.title} Copy`,
      updatedAt: new Date().toISOString(),
    };
    setResumes((current) => [copy, ...current]);
    return copy.id;
  }

  function deleteResume(id) {
    setResumes((current) => current.filter((resume) => resume.id !== id));
  }

  const value = useMemo(
    () => ({ createResume, deleteResume, duplicateResume, resumes, updateResume }),
    [resumes],
  );

  return <ResumeContext.Provider value={value}>{children}</ResumeContext.Provider>;
}

export function useResumes() {
  const context = useContext(ResumeContext);
  if (!context) throw new Error("useResumes must be used inside ResumeProvider");
  return context;
}
