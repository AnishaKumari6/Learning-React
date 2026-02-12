import { useState } from "react";

function GithubSearch() {
  const [username, setUsername] = useState("");
  const [user, setUser] = useState(null);
  const [repos, setRepos] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSearch = async (e) => {
    e.preventDefault();

    if (!username.trim()) return;

    setLoading(true);
    setError("");
    setUser(null);
    setRepos([]);

    try {
      // Fetch user profile
      const userRes = await fetch(
        `https://api.github.com/users/${username}`
      );

      if (!userRes.ok) {
        if (userRes.status === 404) {
          throw new Error("User not found");
        }
        throw new Error("Something went wrong");
      }

      const userData = await userRes.json();
      setUser(userData);

      // Fetch latest 5 repositories
      const repoRes = await fetch(
        `https://api.github.com/users/${username}/repos?sort=created&per_page=5`
      );

      const repoData = await repoRes.json();
      setRepos(repoData);

    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.container}>
      <h2>GitHub User Search</h2>

      <form onSubmit={handleSearch} style={styles.form}>
        <input
          type="text"
          placeholder="Enter GitHub username..."
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          style={styles.input}
        />
        <button type="submit" style={styles.button}>
          Search
        </button>
      </form>

      {loading && <p>Loading...</p>}
      {error && <p style={styles.error}>{error}</p>}

      {user && (
        <div style={styles.card}>
          <img
            src={user.avatar_url}
            alt="avatar"
            style={styles.avatar}
          />
          <h3>{user.name || user.login}</h3>
          <p>{user.bio || "No bio available"}</p>
          <p>Followers: {user.followers}</p>
        </div>
      )}

      {repos.length > 0 && (
        <div style={styles.repoBox}>
          <h4>Latest Repositories</h4>
          <ul>
            {repos.map((repo) => (
              <li key={repo.id}>
                <a
                  href={repo.html_url}
                  target="_blank"
                  rel="noreferrer"
                >
                  {repo.name}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

const styles = {
  container: {
    maxWidth: "500px",
    margin: "40px auto",
    fontFamily: "sans-serif",
    textAlign: "center",
  },
  form: {
    display: "flex",
    gap: "10px",
    marginBottom: "20px",
  },
  input: {
    flex: 1,
    padding: "10px",
  },
  button: {
    padding: "10px 16px",
    cursor: "pointer",
  },
  error: {
    color: "red",
  },
  card: {
    padding: "20px",
    border: "1px solid #ddd",
    borderRadius: "10px",
    marginTop: "20px",
  },
  avatar: {
    width: "100px",
    borderRadius: "50%",
  },
  repoBox: {
    marginTop: "20px",
    textAlign: "left",
  },
};

export default GithubSearch;
