import { useEffect, useState } from "react";

const API_URL = "https://dragonball-api.com/api/characters?limit=8";

function CharacterCard({ character }) {
  return (
    <article className="character-card">
      <div className="character-image-wrap">
        <img
          src={character.image}
          alt={character.name}
          className="character-image"
          loading="lazy"
        />
      </div>
      <div className="character-body">
        <h2 className="character-name">{character.name}</h2>
        <p className="character-meta">
          <span>Race:</span> {character.race || "Unknown"}
        </p>
        <p className="character-meta">
          <span>Affiliation:</span> {character.affiliation || "Unaffiliated"}
        </p>
        <p className="character-ki">
          <span>Ki:</span> {character.ki || "N/A"}
        </p>
      </div>
    </article>
  );
}

function HomeTab({ characters, loading, error, query, setQuery, onRetry }) {
  const filtered = characters.filter((item) => {
    const q = query.trim().toLowerCase();
    if (!q) return true;
    return (
      (item.name && item.name.toLowerCase().includes(q)) ||
      (item.race && item.race.toLowerCase().includes(q)) ||
      (item.affiliation && item.affiliation.toLowerCase().includes(q))
    );
  });

  return (
    <section aria-labelledby="home-heading">
      <div className="section-top">
        <div>
          <h1 id="home-heading" className="page-title">
            Dragon Ball Character Showcase
          </h1>
          <p className="page-subtitle">
            Live character cards fetched from the Dragon Ball Public API.
          </p>
        </div>

        <div className="search-box">
          <label htmlFor="character-search" className="sr-only">
            Search character
          </label>
          <input
            id="character-search"
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter by name, race, or affiliation..."
            className="search-input"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery("")}
              className="clear-btn"
            >
              Clear
            </button>
          )}
        </div>
      </div>

      {loading && (
        <div className="status-box" role="status">
          Loading Dragon Ball characters...
        </div>
      )}

      {!loading && error && (
        <div className="status-box status-error" role="alert">
          <p>{error}</p>
          <button type="button" onClick={onRetry} className="retry-btn">
            Try Again
          </button>
        </div>
      )}

      {!loading && !error && filtered.length === 0 && (
        <div className="status-box">
          No matching characters found for &ldquo;{query}&rdquo;.
        </div>
      )}

      {!loading && !error && filtered.length > 0 && (
        <div className="character-grid">
          {filtered.map((character) => (
            <CharacterCard key={character.id} character={character} />
          ))}
        </div>
      )}
    </section>
  );
}

function AboutTab() {
  return (
    <section aria-labelledby="about-heading" className="info-panel">
      <h1 id="about-heading" className="page-title">
        About This Project
      </h1>
      <p className="page-subtitle">
        Web System &amp; Technology 2 Final Exam submission built with React and Vite.
      </p>

      <div className="info-grid">
        <div className="info-card">
          <h3>Data Source</h3>
          <p>
            Fetches character records from{" "}
            <code className="inline-code">{API_URL}</code> using React{" "}
            <code className="inline-code">useState</code> and{" "}
            <code className="inline-code">useEffect</code>.
          </p>
        </div>

        <div className="info-card">
          <h3>CI &amp; Branch Workflow</h3>
          <p>
            Uses working branches merged into <code className="inline-code">develop</code>{" "}
            and <code className="inline-code">main</code>, verified automatically via
            GitHub Actions (<code className="inline-code">ci.yml</code>) and hosted on Vercel.
          </p>
        </div>
      </div>
    </section>
  );
}

function ContactTab() {
  return (
    <section aria-labelledby="contact-heading" className="info-panel">
      <h1 id="contact-heading" className="page-title">
        Student &amp; Submission Info
      </h1>
      <p className="page-subtitle">
        Final exam details and live links for Web System &amp; Technology 2.
      </p>

      <dl className="contact-list">
        <div className="contact-row">
          <dt>Student Name</dt>
          <dd>VJ C. Yawan</dd>
        </div>
        <div className="contact-row">
          <dt>Section</dt>
          <dd>BSIT-3A</dd>
        </div>
        <div className="contact-row">
          <dt>GitHub Repository</dt>
          <dd>
            <a
              href="https://github.com/jJie57/websys2-final-exam"
              target="_blank"
              rel="noreferrer"
              className="text-link"
            >
              https://github.com/jJie57/websys2-final-exam
            </a>
          </dd>
        </div>
        <div className="contact-row">
          <dt>Live Deployment</dt>
          <dd>
            <a
              href="https://websys2-final-exam.vercel.app"
              target="_blank"
              rel="noreferrer"
              className="text-link"
            >
              https://websys2-final-exam.vercel.app
            </a>
          </dd>
        </div>
      </dl>
    </section>
  );
}

export default function App() {
  const [activeTab, setActiveTab] = useState("home");
  const [characters, setCharacters] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [query, setQuery] = useState("");
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    let ignore = false;

    async function loadCharacters() {
      setLoading(true);
      setError("");

      try {
        const res = await fetch(API_URL);
        if (!res.ok) {
          throw new Error('Request failed (${res.status})');
        }
        const data = await res.json();
        const list = Array.isArray(data) ? data : data.items || [];

        if (!ignore) {
          setCharacters(list);
        }
      } catch (err) {
        if (!ignore) {
          setError(err.message || "Failed to load character data.");
        }
      } finally {
        if (!ignore) {
          setLoading(false);
        }
      }
    }

    loadCharacters();

    return () => {
      ignore = true;
    };
  }, [reloadKey]);

  return (
    <div className="app-shell">
      <header className="topbar">
        <div className="brand-block">
          <span className="brand-kicker">WEBSYS 2 • FINAL EXAM</span>
          <span className="brand-title">DB Showcase</span>
        </div>

        <nav aria-label="Main Navigation" className="nav-links">
          <button
            type="button"
            onClick={() => setActiveTab("home")}
            className={`nav-btn ${activeTab === "home" ? "is-active" : ""}`}
          >
            Home
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("about")}
            className={`nav-btn ${activeTab === "about" ? "is-active" : ""}`}
          >
            About
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("contact")}
            className={`nav-btn ${activeTab === "contact" ? "is-active" : ""}`}
          >
            Contact
          </button>
        </nav>
      </header>

      <main className="main-content">
        {activeTab === "home" && (
          <HomeTab
            characters={characters}
            loading={loading}
            error={error}
            query={query}
            setQuery={setQuery}
            onRetry={() => setReloadKey((k) => k + 1)}
          />
        )}
        {activeTab === "about" && <AboutTab />}
        {activeTab === "contact" && <ContactTab />}
      </main>

      <footer className="site-footer">
        <span>VJ C. Yawan • BSIT-3A</span>
        <span>Dragon Ball Public API</span>
      </footer>
    </div>
  );
}
