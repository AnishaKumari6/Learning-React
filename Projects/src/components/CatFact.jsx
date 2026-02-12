import { useEffect, useState } from "react";

function CatFact() {
  const [fact, setFact] = useState("");
  const [loading, setLoading] = useState(false);

  const fetchCatFact = async () => {
    try {
      setLoading(true);
      const response = await fetch("https://catfact.ninja/fact");
      const data = await response.json();
      setFact(data.fact);
    } catch {
      setFact("Failed to load cat fact 😿");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCatFact();
  }, []);

  return (
    <div style={styles.card}>
      <h2>🐱 Random Cat Fact</h2>

      <p style={styles.text}>
        {loading ? "Loading..." : fact}
      </p>

      <button onClick={fetchCatFact} style={styles.button}>
        Get New Fact
      </button>
    </div>
  );
}

const styles = {
  card: {
    width: "350px",
    padding: "20px",
    borderRadius: "12px",
    boxShadow: "0 10px 25px rgba(0,0,0,0.1)",
    textAlign: "center",
    fontFamily: "sans-serif",
    margin: "40px auto",
  },
  text: {
    minHeight: "60px",
    margin: "16px 0",
  },
  button: {
    padding: "10px 16px",
    borderRadius: "8px",
    border: "none",
    backgroundColor: "#4f46e5",
    color: "#fff",
    cursor: "pointer",
  },
};

export default CatFact;
