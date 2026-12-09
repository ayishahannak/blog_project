import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import api from "../api";

function ArticleForm() {
  const { id } = useParams();
  const [form, setForm] = useState({ title: "", content: "" });
  const [error, setError] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    if (id) {
      api.get(`articles/${id}/`).then((res) =>
        setForm({ title: res.data.title, content: res.data.content })
      );
    }
  }, [id]);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (id) await api.put(`articles/${id}/`, form);
      else await api.post("articles/", form);
      navigate("/");
    } catch (err) {
      setError("Could not save. Are you logged in?");
    }
  };

  return (
    <div className="card form-card wide">
      <h2>{id ? "Edit article" : "Write article"}</h2>
      {error && <div className="error">{error}</div>}
      <form onSubmit={handleSubmit}>
        <input name="title" placeholder="Title" value={form.title} onChange={handleChange} required />
        <textarea name="content" placeholder="Content" rows="10" value={form.content} onChange={handleChange} required />
        <button type="submit" className="btn btn-primary">{id ? "Update" : "Publish"}</button>
      </form>
    </div>
  );
}

export default ArticleForm;