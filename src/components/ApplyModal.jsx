import { useState } from "react";
import { useApp } from "../context/AppContext";
import "./ApplyModal.css";

const STEPS = ["Personal info", "Experience", "Review"];

function ApplyModal({ job, onClose }) {
  const { applyJob } = useApp();
  const [step, setStep] = useState(0);
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: "", email: "", phone: "",
    experience: "", currentRole: "", noticePeriod: "",
    coverLetter: "", resume: "",
  });
  const [errors, setErrors] = useState({});

  // Pre-fill from saved profile
  useState(() => {
    const user = JSON.parse(localStorage.getItem("loggedInUser") || "null");
    if (user) {
      const profile = JSON.parse(localStorage.getItem(`profile_${user.email}`) || "null");
      if (profile) {
        setForm(prev => ({
          ...prev,
          name: profile.name || "",
          email: profile.email || "",
          phone: profile.phone || "",
          experience: profile.experience || "",
          currentRole: profile.role || "",
        }));
      } else {
        setForm(prev => ({ ...prev, name: user.name || "", email: user.email || "" }));
      }
    }
  }, []);

  function change(field, value) {
    setForm(prev => ({ ...prev, [field]: value }));
    setErrors(prev => ({ ...prev, [field]: "" }));
  }

  function validateStep() {
    const e = {};
    if (step === 0) {
      if (!form.name.trim()) e.name = "Required";
      if (!form.email.includes("@")) e.email = "Valid email required";
      if (!form.phone.trim()) e.phone = "Required";
    }
    if (step === 1) {
      if (!form.experience) e.experience = "Required";
    }
    return e;
  }

  function next() {
    const e = validateStep();
    if (Object.keys(e).length) { setErrors(e); return; }
    setStep(s => s + 1);
  }

  function handleSubmit() {
    applyJob(job, form);
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="modal-overlay" onClick={onClose}>
        <div className="modal-box" onClick={e => e.stopPropagation()}>
          <div className="modal-success">
            <div className="success-icon">
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.5">
                <polyline points="20 6 9 17 4 12"/>
              </svg>
            </div>
            <h3>Application submitted!</h3>
            <p>Your application for <strong>{job.title}</strong> at <strong>{job.company}</strong> has been sent successfully.</p>
            <div className="success-meta">
              <span>Applied on {new Date().toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" })}</span>
            </div>
            <button className="modal-close-btn" onClick={onClose}>Done</button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-box" onClick={e => e.stopPropagation()}>

        {/* Header */}
        <div className="modal-header">
          <div>
            <div className="modal-job-title">{job.title}</div>
            <div className="modal-job-meta">{job.company} · {job.location} · {job.salary}</div>
          </div>
          <button className="modal-x" onClick={onClose}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
            </svg>
          </button>
        </div>

        {/* Stepper */}
        <div className="modal-stepper">
          {STEPS.map((s, i) => (
            <div key={s} className={`step-item ${i === step ? "active" : ""} ${i < step ? "done" : ""}`}>
              <div className="step-circle">
                {i < step
                  ? <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="3"><polyline points="20 6 9 17 4 12"/></svg>
                  : i + 1}
              </div>
              <span className="step-label">{s}</span>
              {i < STEPS.length - 1 && <div className={`step-line ${i < step ? "done" : ""}`} />}
            </div>
          ))}
        </div>

        {/* Step content */}
        <div className="modal-body">

          {step === 0 && (
            <>
              <div className="modal-form-grid">
                <div className="mfg">
                  <label>Full name *</label>
                  <input value={form.name} onChange={e => change("name", e.target.value)} placeholder="Your name" className={errors.name ? "err" : ""} />
                  {errors.name && <span className="err-msg">{errors.name}</span>}
                </div>
                <div className="mfg">
                  <label>Email *</label>
                  <input value={form.email} onChange={e => change("email", e.target.value)} placeholder="you@example.com" className={errors.email ? "err" : ""} />
                  {errors.email && <span className="err-msg">{errors.email}</span>}
                </div>
                <div className="mfg">
                  <label>Phone *</label>
                  <input value={form.phone} onChange={e => change("phone", e.target.value)} placeholder="+91 98765 43210" className={errors.phone ? "err" : ""} />
                  {errors.phone && <span className="err-msg">{errors.phone}</span>}
                </div>
                <div className="mfg">
                  <label>Current role</label>
                  <input value={form.currentRole} onChange={e => change("currentRole", e.target.value)} placeholder="Frontend Developer" />
                </div>
              </div>
            </>
          )}

          {step === 1 && (
            <>
              <div className="modal-form-grid">
                <div className="mfg">
                  <label>Years of experience *</label>
                  <select value={form.experience} onChange={e => change("experience", e.target.value)} className={errors.experience ? "err" : ""}>
                    <option value="">Select</option>
                    <option>Fresher</option>
                    <option>1 year</option>
                    <option>2 years</option>
                    <option>3 years</option>
                    <option>4 years</option>
                    <option>5+ years</option>
                  </select>
                  {errors.experience && <span className="err-msg">{errors.experience}</span>}
                </div>
                <div className="mfg">
                  <label>Notice period</label>
                  <select value={form.noticePeriod} onChange={e => change("noticePeriod", e.target.value)}>
                    <option value="">Select</option>
                    <option>Immediate</option>
                    <option>15 days</option>
                    <option>30 days</option>
                    <option>60 days</option>
                    <option>90 days</option>
                  </select>
                </div>
              </div>
              <div className="mfg full">
                <label>Cover letter <span className="hint">(optional)</span></label>
                <textarea
                  value={form.coverLetter}
                  onChange={e => change("coverLetter", e.target.value)}
                  rows={4}
                  placeholder={`Why are you a great fit for ${job.title} at ${job.company}?`}
                />
              </div>
            </>
          )}

          {step === 2 && (
            <div className="modal-review">
              <div className="review-section">
                <div className="review-title">Applying for</div>
                <div className="review-job-box">
                  <div className="review-job-name">{job.title}</div>
                  <div className="review-job-meta">{job.company} · {job.location} · {job.salary}</div>
                  <div className="review-job-skills">
                    {job.skills.map(s => <span key={s} className="review-skill">{s}</span>)}
                  </div>
                </div>
              </div>
              <div className="review-section">
                <div className="review-title">Your details</div>
                <div className="review-rows">
                  {[
                    ["Name", form.name],
                    ["Email", form.email],
                    ["Phone", form.phone],
                    ["Current role", form.currentRole || "—"],
                    ["Experience", form.experience || "—"],
                    ["Notice period", form.noticePeriod || "—"],
                  ].map(([label, value]) => (
                    <div className="review-row" key={label}>
                      <span className="review-label">{label}</span>
                      <span className="review-value">{value}</span>
                    </div>
                  ))}
                </div>
              </div>
              {form.coverLetter && (
                <div className="review-section">
                  <div className="review-title">Cover letter</div>
                  <p className="review-cover">{form.coverLetter}</p>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="modal-footer">
          {step > 0
            ? <button className="modal-back-btn" onClick={() => setStep(s => s - 1)}>Back</button>
            : <button className="modal-cancel-btn" onClick={onClose}>Cancel</button>
          }
          {step < STEPS.length - 1
            ? <button className="modal-next-btn" onClick={next}>Next</button>
            : <button className="modal-submit-btn" onClick={handleSubmit}>Submit Application</button>
          }
        </div>

      </div>
    </div>
  );
}

export default ApplyModal;