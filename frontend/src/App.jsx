import { useEffect, useState } from "react";

const apiBase = import.meta.env.VITE_API_BASE_URL || "";

export default function App() {
  const [health, setHealth] = useState("checking...");
  const [items, setItems] = useState([]);
  const [name, setName] = useState("");
  const [loading, setLoading] = useState(false);

  async function fetchHealth() {
    const response = await fetch(`${apiBase}/api/health`);
    const data = await response.json();
    setHealth(data.status);
  }

  async function fetchItems() {
    const response = await fetch(`${apiBase}/api/items`);
    const data = await response.json();
    setItems(data);
  }

  async function onSubmit(event) {
    event.preventDefault();
    if (!name.trim()) return;

    setLoading(true);
    try {
      await fetch(`${apiBase}/api/items`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name }),
      });
      setName("");
      await fetchItems();
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchHealth();
    fetchItems();
  }, []);

  return (
    <main className="container">
      <h1>Coolify Demo</h1>
      <p>API health: {health}</p>

      <form onSubmit={onSubmit} className="form">
        <input
          value={name}
          onChange={(event) => setName(event.target.value)}
          placeholder="New item name"
        />
        <button type="submit" disabled={loading}>
          {loading ? "Saving..." : "Add Item"}
        </button>
      </form>

      <ul className="list">
        {items.map((item) => (
          <li key={item.id}>{item.name}</li>
        ))}
      </ul>
    </main>
  );
}
