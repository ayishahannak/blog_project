import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../api";

const readTime = (text) => Math.max(1, Math.ceil(text.split(" ").length / 200));

function Home() {
  const [articles, setArticles] = useState([]);
  const [search, setSearch] = useState("");
  const [mineOnly, setMineOnly] = useState(false);
  const currentUser = localStorage.getItem("username");
  const loggedIn = !!localStorage.getItem("access");

  useEffect(() => {
    api.get("articles/").then((res) => setArticles(res.data));
  }, []);

  const writers = new Set(articles.map((a) => a.author)).size;
  const filtered = articles
    .filter((a) => a.title.toLowerCase().includes(search.toLowerCase()))
    .filter((a) => !mineOnly || a.author === currentUser);

  return (
    <>
      <div className="h-hero">
        <h1>Share your story with the world</h1>
        <p>Read, write and discover ideas from our community.</p>
        <div className="h-stats">
          <div><b>{articles.length}</b><span>Articles</span></div>
          <div><b>{writers}</b><span>Writers</span></div>
        </div>
        <Link to={loggedIn ? "/articles/new" : "/register"} className="btn h-btn">
          {loggedIn ? "Write your article" : "Join now"}
        </Link>
      </div>

      <div className="container wide-container">
        <input
          className="h-search"
          placeholder="🔍 Search articles by title..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        {loggedIn && (
          <div className="actions" style={{ marginBottom: 16 }}>
            <button
              className={`btn ${!mineOnly ? "btn-primary" : "btn-outline"}`}
              onClick={() => setMineOnly(false)}
            >
              All articles
            </button>
            <button
              className={`btn ${mineOnly ? "btn-primary" : "btn-outline"}`}
              onClick={() => setMineOnly(true)}
            >
              My articles
            </button>
          </div>
        )}

        <h2>{mineOnly ? "My articles" : "Latest articles"}</h2>
        {filtered.length === 0 && <p className="muted">No articles found.</p>}

        <div className="g-grid">
          {filtered.map((a) => (
            <div className="g-card" key={a.id}>
              <div className="g-top">
                <div className="g-avatar">{a.author[0].toUpperCase()}</div>
                <div>
                  <strong>{a.author}</strong>
                  <div className="muted">
                    {new Date(a.created_at).toLocaleDateString()} · {readTime(a.content)} min read
                  </div>
                </div>
              </div>
              <h3>{a.title}</h3>
              <p className="preview">
                {a.content.length > 100 ? a.content.slice(0, 100) + "..." : a.content}
              </p>
              <div className="actions" style={{ marginTop: 0 }}>
                <Link to={`/articles/${a.id}`} className="btn btn-outline">Read more →</Link>
                {currentUser === a.author && (
                  <Link to={`/articles/${a.id}/edit`} className="btn btn-primary">Edit</Link>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

export default Home;