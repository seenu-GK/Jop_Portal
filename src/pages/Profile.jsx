import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Profile.css";

const INITIAL_FORM = {
  name: "",
  email: "",
  phone: "",
  location: "",
  role: "",
  experience: "",
  summary: "",
  skills: "",
  linkedin: "",
  github: "",
  portfolio: "",
  education: "",
  college: "",
  year: "",
};

function Profile({ user, onLogout }) {
  const navigate = useNavigate();

  const savedProfile = JSON.parse(localStorage.getItem(`profile_${user?.email}`) || "null");

  const [mode, setMode] = useState(savedProfile ? "resume" : "form");
  const [form, setForm] = useState(savedProfile || { ...INITIAL_FORM, name: user?.name || "", email: user?.email || "" });
  const [errors, setErrors] = useState({});

  function validate() {
    const e = {};
    if (!form.name.trim()) e.name = "Required";
    if (!form.phone.trim()) e.phone = "Required";
    if (!form.role.trim()) e.role = "Required";
    if (!form.skills.trim()) e.skills = "Required";
    if (!form.education.trim()) e.education = "Required";
    return e;
  }

  function handleSave() {
    const e = validate();
    if (Object.keys(e).length) { setErrors(e); return; }
    localStorage.setItem(`profile_${user?.email}`, JSON.stringify(form));
    setMode("resume");
  }

  function handleChange(field, value) {
    setForm(prev => ({ ...prev, [field]: value }));
    setErrors(prev => ({ ...prev, [field]: "" }));
  }

  function handleLogout() {
    localStorage.removeItem("loggedInUser");
    onLogout();
    navigate("/login");
  }

  const initials = form.name
    .split(" ").map(n => n[0]).join("").toUpperCase() || "U";

  const skillList = form.skills.split(",").map(s => s.trim()).filter(Boolean);

  if (mode === "form") {
    return (
      <div className="profile-page">
        <div className="profile-form-card">
          <div className="form-header">
            <h2>Complete your profile</h2>
            <p>This info will be used to generate your resume</p>
          </div>

          <div className="form-section-title">Personal info</div>
          <div className="form-grid">
            <div className="form-group">
              <label>Full name *</label>
              <input value={form.name} onChange={e => handleChange("name", e.target.value)} placeholder="Seenu G" className={errors.name ? "input-error" : ""} />
              {errors.name && <span className="error-msg">{errors.name}</span>}
            </div>
            <div className="form-group">
              <label>Email</label>
              <input value={form.email} disabled className="input-disabled" />
            </div>
            <div className="form-group">
              <label>Phone *</label>
              <input value={form.phone} onChange={e => handleChange("phone", e.target.value)} placeholder="+91 98765 43210" className={errors.phone ? "input-error" : ""} />
              {errors.phone && <span className="error-msg">{errors.phone}</span>}
            </div>
            <div className="form-group">
              <label>Location</label>
              <input value={form.location} onChange={e => handleChange("location", e.target.value)} placeholder="Chennai, Tamil Nadu" />
            </div>
          </div>

          <div className="form-section-title">Professional info</div>
          <div className="form-grid">
            <div className="form-group">
              <label>Current role *</label>
              <input value={form.role} onChange={e => handleChange("role", e.target.value)} placeholder="Frontend Developer" className={errors.role ? "input-error" : ""} />
              {errors.role && <span className="error-msg">{errors.role}</span>}
            </div>
            <div className="form-group">
              <label>Experience</label>
              <select value={form.experience} onChange={e => handleChange("experience", e.target.value)}>
                <option value="">Select</option>
                <option>Fresher</option>
                <option>1 year</option>
                <option>2 years</option>
                <option>3 years</option>
                <option>4 years</option>
                <option>5+ years</option>
              </select>
            </div>
          </div>

          <div className="form-group full-width">
            <label>Professional summary</label>
            <textarea value={form.summary} onChange={e => handleChange("summary", e.target.value)} rows={3} placeholder="Brief description about yourself and your expertise..." />
          </div>

          <div className="form-group full-width">
            <label>Skills * <span className="label-hint">(comma separated)</span></label>
            <input value={form.skills} onChange={e => handleChange("skills", e.target.value)} placeholder="React, JavaScript, Tailwind CSS, Redux" className={errors.skills ? "input-error" : ""} />
            {errors.skills && <span className="error-msg">{errors.skills}</span>}
          </div>

          <div className="form-section-title">Education</div>
          <div className="form-grid">
            <div className="form-group">
              <label>Degree *</label>
              <input value={form.education} onChange={e => handleChange("education", e.target.value)} placeholder="M.Sc Computer Science" className={errors.education ? "input-error" : ""} />
              {errors.education && <span className="error-msg">{errors.education}</span>}
            </div>
            <div className="form-group">
              <label>College</label>
              <input value={form.college} onChange={e => handleChange("college", e.target.value)} placeholder="Government Thirumagal Mills College" />
            </div>
            <div className="form-group">
              <label>Year of passing</label>
              <input value={form.year} onChange={e => handleChange("year", e.target.value)} placeholder="2024" />
            </div>
          </div>

          <div className="form-section-title">Links</div>
          <div className="form-grid">
            <div className="form-group">
              <label>LinkedIn</label>
              <input value={form.linkedin} onChange={e => handleChange("linkedin", e.target.value)} placeholder="linkedin.com/in/yourname" />
            </div>
            <div className="form-group">
              <label>GitHub</label>
              <input value={form.github} onChange={e => handleChange("github", e.target.value)} placeholder="github.com/yourname" />
            </div>
            <div className="form-group">
              <label>Portfolio</label>
              <input value={form.portfolio} onChange={e => handleChange("portfolio", e.target.value)} placeholder="yourportfolio.com" />
            </div>
          </div>

          <div className="form-actions">
            {savedProfile && (
              <button className="cancel-btn" onClick={() => setMode("resume")}>Cancel</button>
            )}
            <button className="save-btn" onClick={handleSave}>Save & View Resume</button>
          </div>
        </div>
      </div>
    );
  }

  // Resume view
  return (
    <div className="profile-page">
      <div className="resume-actions">
        <button className="edit-btn" onClick={() => setMode("form")}>Edit Profile</button>
        <button className="logout-btn-sm" onClick={handleLogout}>Logout</button>
      </div>

      <div className="resume-card">
        {/* Header */}
        <div className="resume-header">
          <div className="resume-avatar">{initials}</div>
          <div className="resume-header-info">
            <h1 className="resume-name">{form.name}</h1>
            <p className="resume-role">{form.role}{form.experience ? ` · ${form.experience}` : ""}</p>
            <div className="resume-contacts">
              {form.phone && <span>{form.phone}</span>}
              {form.email && <span>{form.email}</span>}
              {form.location && <span>{form.location}</span>}
            </div>
            <div className="resume-links">
              {form.linkedin && <a href={`https://${form.linkedin}`} target="_blank" rel="noreferrer">LinkedIn</a>}
              {form.github && <a href={`https://${form.github}`} target="_blank" rel="noreferrer">GitHub</a>}
              {form.portfolio && <a href={`https://${form.portfolio}`} target="_blank" rel="noreferrer">Portfolio</a>}
            </div>
          </div>
        </div>

        {/* Summary */}
        {form.summary && (
          <div className="resume-section">
            <div className="resume-section-title">Professional Summary</div>
            <p className="resume-summary">{form.summary}</p>
          </div>
        )}

        {/* Skills */}
        {skillList.length > 0 && (
          <div className="resume-section">
            <div className="resume-section-title">Skills</div>
            <div className="resume-skills">
              {skillList.map((s, i) => (
                <span className="resume-skill-tag" key={i}>{s}</span>
              ))}
            </div>
          </div>
        )}

        {/* Education */}
        {form.education && (
          <div className="resume-section">
            <div className="resume-section-title">Education</div>
            <div className="resume-edu-row">
              <div>
                <div className="resume-edu-degree">{form.education}</div>
                {form.college && <div className="resume-edu-college">{form.college}</div>}
              </div>
              {form.year && <div className="resume-edu-year">{form.year}</div>}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default Profile;