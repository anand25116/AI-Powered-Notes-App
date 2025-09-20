import React, { useState, useEffect } from "react";
import axios from "axios";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import "./App.css";

function App() {
  const [notes, setNotes] = useState([]);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [editingNoteId, setEditingNoteId] = useState(null);
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [aiLoadingId, setAiLoadingId] = useState(null); // Track which note is being processed by AI

  // Fetch all notes
  const fetchNotes = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/notes");
      setNotes(res.data);
    } catch (err) {
      console.error("Failed to fetch notes:", err);
      alert("Error fetching notes from server!");
    }
  };

  useEffect(() => {
    fetchNotes();
  }, []);

  // Create new note
  const createNote = async () => {
    if (!title.trim() || !content.trim()) return alert("Title and content required!");
    try {
      await axios.post("http://localhost:5000/api/notes", { title, content });
      setTitle("");
      setContent("");
      fetchNotes();
    } catch (err) {
      console.error("Failed to create note:", err);
      alert("Error creating note!");
    }
  };

  // Delete note
  const deleteNote = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/api/notes/${id}`);
      fetchNotes();
    } catch (err) {
      console.error("Failed to delete note:", err);
      alert("Error deleting note!");
    }
  };

  // Save updated date
  const saveDate = async () => {
    try {
      await axios.put(`http://localhost:5000/api/notes/${editingNoteId}`, {
        updatedAt: selectedDate,
      });
      setEditingNoteId(null);
      fetchNotes();
    } catch (err) {
      console.error("Failed to update date:", err);
      alert("Error updating note date!");
    }
  };

  // AI Summarize/Rephrase
  const handleAI = async (id, text, action) => {
    try {
      setAiLoadingId(id); // start loading
      const res = await axios.post("http://localhost:5000/api/ai/summarize", { text, action });

      // Replace note content with AI result
      setNotes((prevNotes) =>
        prevNotes.map((note) =>
          note._id === id ? { ...note, content: res.data.result } : note
        )
      );
    } catch (err) {
      console.error("AI error:", err);
      alert("AI processing failed! Make sure your backend and OpenAI key are working.");
    } finally {
      setAiLoadingId(null); // stop loading
    }
  };

  return (
    <div className="container">
      <h1>AI-Powered Notes App</h1>

      {/* Add Note Form */}
      <div className="note-form">
        <input
          type="text"
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <textarea
          placeholder="Content"
          value={content}
          onChange={(e) => setContent(e.target.value)}
        />
        <button onClick={createNote}>Add Note</button>
      </div>

      <hr />

      {/* Notes List */}
      <h2>All Notes</h2>
      {notes.length === 0 && <p>No notes yet. Add one above!</p>}
      {notes.map((note) => (
        <div key={note._id} className="note">
          <h3>{note.title}</h3>
          <small>
            Created: {new Date(note.createdAt).toLocaleString()} <br />
            Updated: {new Date(note.updatedAt).toLocaleString()}
          </small>
          <p>{note.content}</p>

          <div className="note-buttons">
            <button onClick={() => deleteNote(note._id)}>Delete</button>
            <button
              onClick={() => {
                setEditingNoteId(note._id);
                setSelectedDate(new Date(note.updatedAt));
              }}
            >
              Edit Date
            </button>
            <button
              onClick={() => handleAI(note._id, note.content, "summarize")}
              disabled={aiLoadingId === note._id}
            >
              {aiLoadingId === note._id ? "Processing..." : "Summarize"}
            </button>
            <button
              onClick={() => handleAI(note._id, note.content, "rephrase")}
              disabled={aiLoadingId === note._id}
            >
              {aiLoadingId === note._id ? "Processing..." : "Rephrase"}
            </button>
          </div>
        </div>
      ))}

      {/* Calendar Modal */}
      {editingNoteId && (
        <div className="modal">
          <div className="modal-content">
            <h3>Modify Note Date</h3>
            <DatePicker
              selected={selectedDate}
              onChange={(date) => setSelectedDate(date)}
              showTimeSelect
              dateFormat="Pp"
            />
            <div className="modal-buttons">
              <button onClick={saveDate}>Save</button>
              <button
                onClick={() => setEditingNoteId(null)}
                className="cancel-button"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
