import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Login.css";

function Login({ onLogin }) {
  const [isRegister, setIsRegister] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState("");
  const navigate = useNavigate();

  function validate() {
    const e = {};
    if (isRegister && !form.name.trim()) e.name = "Name is required";
    if (!form.email.includes("@")) e.email = "Enter a valid email";
    if (form.password.length < 6) e.password = "Minimum 6 characters";
    return e;
  }

  function handleSubmit() {
    const e = validate();
    if (Object.keys(e).length) { setErrors(e); return; }
    setErrors({});
    setServerError("");

    if (isRegister) {
      // Check if email already exists
      const existing = JSON.parse(localStorage.getItem("users") || "[]");
      if (existing.find(u => u.email === form.email)) {
        setServerError("Email already registered. Please login.");
        return;
      }
      // Save new user
      const newUser = { name: form.name, email: form.email, password: form.password };
      localStorage.setItem("users", JSON.stringify([...existing, newUser]));
      localStorage.setItem("loggedInUser", JSON.stringify(newUser));
      onLogin(newUser);
      navigate("/");
    } else {
      // Login — check credentials
      const existing = JSON.parse(localStorage.getItem("users") || "[]");
      const user = existing.find(u => u.email === form.email && u.password === form.password);
      if (!user) {
        setServerError("Invalid email or password.");
        return;
      }
      localStorage.setItem("loggedInUser", JSON.stringify(user));
      onLogin(user);
      navigate("/");
    }
  }

  function handleChange(field, value) {
    setForm(prev => ({ ...prev, [field]: value }));
    setErrors(prev => ({ ...prev, [field]: "" }));
    setServerError("");
  }

  return (
    <div className="login-page">
      <div className="login-card">

        <div className="login-logo">Seenudev</div>
        <h2 className="login-title">{isRegister ? "Create account" : "Welcome back"}</h2>
        <p className="login-sub">{isRegister ? "Register to find your next job" : "Login to continue"}</p>

        {serverError && (
          <div className="server-error">{serverError}</div>
        )}

        {isRegister && (
          <div className="form-group">
            <label>Full name</label>
            <input
              type="text"
              placeholder="Seenu G"
              value={form.name}
              onChange={e => handleChange("name", e.target.value)}
              className={errors.name ? "input-error" : ""}
            />
            {errors.name && <span className="error-msg">{errors.name}</span>}
          </div>
        )}

        <div className="form-group">
          <label>Email address</label>
          <input
            type="email"
            placeholder="you@example.com"
            value={form.email}
            onChange={e => handleChange("email", e.target.value)}
            className={errors.email ? "input-error" : ""}
          />
          {errors.email && <span className="error-msg">{errors.email}</span>}
        </div>

        <div className="form-group">
          <label>Password</label>
          <input
            type="password"
            placeholder="Min 6 characters"
            value={form.password}
            onChange={e => handleChange("password", e.target.value)}
            className={errors.password ? "input-error" : ""}
          />
          {errors.password && <span className="error-msg">{errors.password}</span>}
        </div>

        <button className="login-btn" onClick={handleSubmit}>
          {isRegister ? "Register" : "Login"}
        </button>

        <p className="toggle-text">
          {isRegister ? "Already have an account?" : "Don't have an account?"}
          <span className="toggle-link" onClick={() => {
            setIsRegister(!isRegister);
            setErrors({});
            setServerError("");
            setForm({ name: "", email: "", password: "" });
          }}>
            {isRegister ? " Login" : " Register"}
          </span>
        </p>

      </div>
    </div>
  );
}

export default Login;