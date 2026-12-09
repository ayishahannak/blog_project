import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import api from "../api";

function Register() {
  const [form, setForm] = useState({ username: "", email: "", password: "" });
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.post("register/", form);
      navigate("/login");
    } catch (err) {
      const data = err.response?.data;
      setError(data ? JSON.stringify(data) : "Cannot reach the server.");
    }
  };

  return (
    <div className="card form-card">
      <h2>Create account</h2>
      {error && <div className="error">{error}</div>}
      <form onSubmit={handleSubmit}>
        <input name="username" placeholder="Username" onChange={handleChange} required />
        <input name="email" type="email" placeholder="Email" onChange={handleChange} required />
        <input name="password" type="password" placeholder="Password (min 6)" onChange={handleChange} required />
        <button type="submit" className="btn btn-primary btn-full">Register</button>
      </form>
      <p className="muted center">Already have an account? <Link to="/login">Login</Link></p>
    </div>
  );
}

export default Register;