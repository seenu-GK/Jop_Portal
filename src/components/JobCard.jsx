import { useState } from "react";
import { useApp } from "../context/AppContext";
import ApplyModal from "./ApplyModal";
import "./JobCard.css";

function JobCard({ job }) {
  const { toggleSave, isSaved, isApplied } = useApp();
  const [showModal, setShowModal] = useState(false);
  const saved = isSaved(job.id);
  const applied = isApplied(job.id);

  const typeClass = job.type.toLowerCase().replace(/[^a-z]/g, "");

  return (
    <>
      <div className={`job-card ${applied ? "job-card-applied" : ""}`}>

        {/* Top row */}
        <div className="jc-top">
          <div className="jc-company-logo">
            {job.company[0]}
          </div>
          <div className="jc-meta">
            <span className="jc-company">{job.company}</span>
            <span className="jc-location">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M21 10c0 7-9 13-9 13S3 17 3 10a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/>
              </svg>
              {job.location}
            </span>
          </div>
          <button
            className={`jc-save-btn ${saved ? "saved" : ""}`}
            onClick={() => toggleSave(job)}
            title={saved ? "Unsave" : "Save job"}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill={saved ? "#185fa5" : "none"} stroke="#185fa5" strokeWidth="2">
              <path d="M19 21l-7-5-7 5V5a2 2 0 012-2h10a2 2 0 012 2z"/>
            </svg>
          </button>
        </div>

        {/* Title */}
        <h3 className="jc-title">{job.title}</h3>

        {/* Tags row */}
        <div className="jc-tags">
          <span className={`jc-type ${typeClass}`}>{job.type}</span>
          <span className="jc-salary">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 000 7h5a3.5 3.5 0 010 7H6"/>
            </svg>
            {job.salary}
          </span>
        </div>

        {/* Skills */}
        <div className="jc-skills">
          {job.skills.slice(0, 3).map(s => (
            <span className="jc-skill" key={s}>{s}</span>
          ))}
          {job.skills.length > 3 && (
            <span className="jc-skill jc-skill-more">+{job.skills.length - 3}</span>
          )}
        </div>

        {/* Footer */}
        <div className="jc-footer">
          {applied ? (
            <span className="jc-applied-badge">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <polyline points="20 6 9 17 4 12"/>
              </svg>
              Applied
            </span>
          ) : (
            <button className="jc-apply-btn" onClick={() => setShowModal(true)}>
              Apply now
            </button>
          )}
        </div>
      </div>

      {showModal && (
        <ApplyModal job={job} onClose={() => setShowModal(false)} />
      )}
    </>
  );
}

export default JobCard;