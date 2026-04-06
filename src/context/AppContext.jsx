import { createContext, useContext, useState } from "react";

const AppContext = createContext();

export function AppProvider({ children }) {
  const [savedJobs, setSavedJobs] = useState(() => {
    return JSON.parse(localStorage.getItem("savedJobs") || "[]");
  });

  const [appliedJobs, setAppliedJobs] = useState(() => {
    return JSON.parse(localStorage.getItem("appliedJobs") || "[]");
  });

  function toggleSave(job) {
    setSavedJobs(prev => {
      const exists = prev.find(j => j.id === job.id);
      const updated = exists ? prev.filter(j => j.id !== job.id) : [...prev, job];
      localStorage.setItem("savedJobs", JSON.stringify(updated));
      return updated;
    });
  }

  function applyJob(job, form) {
    const application = { ...job, appliedOn: new Date().toLocaleDateString("en-IN"), form };
    setAppliedJobs(prev => {
      const updated = [...prev, application];
      localStorage.setItem("appliedJobs", JSON.stringify(updated));
      return updated;
    });
  }

  function isApplied(id) { return appliedJobs.some(j => j.id === id); }
  function isSaved(id) { return savedJobs.some(j => j.id === id); }

  return (
    <AppContext.Provider value={{ savedJobs, appliedJobs, toggleSave, applyJob, isApplied, isSaved }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() { return useContext(AppContext); }