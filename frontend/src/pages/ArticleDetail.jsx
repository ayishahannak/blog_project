import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import api from "../api";

function ArticleDetail() {
  const { id } = useParams();
  const [article, setArticle] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    api.get(`articles/${id}/`).then((res) => setArticle(res.data));
  }, [id]);

  const handleDelete = async () => {
    if (!window.confirm("Delete this article?")) return;
    await api.delete(`articles/${id}/`);
    navigate("/");
  };

  if (!article) return <div className="container"><p>Loading...</p></div>;

  const isAuthor = localStorage.getItem("username") === article.author;

  return (
    <div className="container">
      <Link to="/">← Back</Link>
      <div className="card" style={{ marginTop: 16 }}>
        <h2 className="article-title">{article.title}</h2>
        <p className="muted">
          by {article.author} on {new Date(article.created_at).toLocaleDateString()}
        </p>
        <p className="article-content">{article.content}</p>
        {isAuthor && (
          <div className="actions">
            <Link to={`/articles/${id}/edit`} className="btn btn-primary">Edit</Link>
            <button onClick={handleDelete} className="btn btn-danger">Delete</button>
          </div>
        )}
      </div>
    </div>
  );
}

export default ArticleDetail;