import { useApp } from "../context/AppContext";
import { useState } from "react";
import ApplyModal from "../components/ApplyModal";
import "./Saved.css";

function Saved() {
  const { savedJobs, toggleSave, isApplied } = useApp();
  const [applyJob, setApplyJob] = useState(null);

  if (savedJobs.length === 0) {
    return (
      <div className="saved-page">
        <div className="saved-empty">
          <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#d1d5db" strokeWidth="1.5">
            <path d="M19 21l-7-5-7 5V5a2 2 0 012-2h10a2 2 0 012 2z"/>
          </svg>
          <h3>No saved jobs yet</h3>
          <p>Click the bookmark icon on any job to save it here.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="saved-page">
      <div className="saved-header">
        <h2>Saved jobs</h2>
        <span className="saved-count">{savedJobs.length} job{savedJobs.length !== 1 ? "s" : ""}</span>
      </div>

      <div className="saved-grid">
        {savedJobs.map(job => {
          const applied = isApplied(job.id);
          const typeClass = job.type.toLowerCase().replace(/[^a-z]/g, "");
          return (
            <div key={job.id} className={`saved-card ${applied ? "applied" : ""}`}>
              <div className="sc-top">
                <div className="sc-logo">{job.company[0]}</div>
                <div className="sc-info">
                  <span className="sc-company">{job.company}</span>
                  <span className="sc-location">{job.location}</span>
                </div>
                <button className="sc-unsave" onClick={() => toggleSave(job)} title="Remove">
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="#185fa5" stroke="#185fa5" strokeWidth="2">
                    <path d="M19 21l-7-5-7 5V5a2 2 0 012-2h10a2 2 0 012 2z"/>
                  </svg>
                </button>
              </div>
              <div className="sc-title">{job.title}</div>
              <div className="sc-tags">
                <span className={`sc-type ${typeClass}`}>{job.type}</span>
                <span className="sc-salary">{job.salary}</span>
              </div>
              <div className="sc-skills">
                {job.skills.slice(0, 3).map(s => <span key={s}>{s}</span>)}
              </div>
              <div className="sc-footer">
                {applied ? (
                  <span className="sc-applied">Applied</span>
                ) : (
                  <button className="sc-apply" onClick={() => setApplyJob(job)}>Apply now</button>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {applyJob && <ApplyModal job={applyJob} onClose={() => setApplyJob(null)} />}
    </div>
  );
}

export default Saved;