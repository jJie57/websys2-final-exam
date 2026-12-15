import { useEffect, useState } from "react";

function App() {
  const [characters, setCharacters] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch("https://dragonball-api.com/api/characters?limit=8")
      .then((res) => {
        if (!res.ok) {
          throw new Error("Failed to fetch characters from API");
        }
        return res.json();
      })
      .then((data) => {
        setCharacters(data.items || []);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  return (
    <div>
      <header className="header">
        <h1>Character Showcase</h1>
        <p>Basic API display webpage built with React for Web System &amp; Technology 2</p>
      </header>

      <main className="container">
        {loading && <p className="status">Loading characters from API...</p>}
        {error && <p className="status error">{error}</p>}

        {!loading && !error && (
          <section className="grid">
            {characters.map((char) => (
              <article className="card" key={char.id}>
                <img
                  src={char.image}
                  alt={char.name}
                  className="card-img"
                />
                <span className="badge">{char.race} • {char.affiliation}</span>
                <h2>{char.name}</h2>
                <p>
                  <strong>Ki:</strong> {char.ki}
                </p>
              </article>
            ))}
          </section>
        )}
      </main>

      <footer className="footer">
        <p>Web System &amp; Technology 2 • CI/CD Final Exam</p>
      </footer>
    </div>
  );
}

export default App;
