import { useEffect, useState } from "react";

function App() {
  const [notes, setNotes] = useState([]);
  const [input, setInput] = useState("");

  const API = "http://localhost:5000/api/notes";

  const loadNotes = () => {
    fetch(API)
      .then(res => res.json())
      .then(data => setNotes(data));
  };

  useEffect(() => {
    loadNotes();
  }, []);

  const addNote = () => {
    fetch(API, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ note: input })
    }).then(() => {
      setInput("");
      loadNotes();
    });
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>📝 Notes App (React + DB)</h1>

      <input
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Enter note"
      />
      <button onClick={addNote}>Add</button>

      <ul>
        {notes.map((n, i) => (
          <li key={i}>{n.text}</li>
        ))}
      </ul>
    </div>
  );
}

export default App;