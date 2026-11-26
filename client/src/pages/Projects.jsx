import React, { useState, useEffect, useContext } from "react";
import { AuthContext } from "../context/AuthContext";

const API_URL = "http://localhost:3000/api/projects";

export default function Projects() {
  const { user, token } = useContext(AuthContext);
  const isAdmin = user?.role === "admin";

  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [statusMsg, setStatusMsg] = useState("");

  const [title, setTitle] = useState("");
  const [role, setRole] = useState("");
  const [outcome, setOutcome] = useState("");
  const [editingId, setEditingId] = useState(null);

  const fetchProjects = async () => {
    try {
      setLoading(true);
      setError("");
      const res = await fetch(API_URL);
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || data.message || "Failed to load projects.");
        return;
      }
      setProjects(Array.isArray(data) ? data : data.projects || []);
    } catch (err) {
      setError("Could not connect to server at http://localhost:3000.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProjects();
  }, []);

  const resetForm = () => {
    setTitle("");
    setRole("");
    setOutcome("");
    setEditingId(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setStatusMsg("");

    const payload = { title, role, outcome };
    const url = editingId ? `${API_URL}/${editingId}` : API_URL;
    const method = editingId ? "PUT" : "POST";

    try {
      const res = await fetch(url, {
        method,
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(payload),
      });

      const data = await res.json();
      if (!res.ok) {
        setError(data.error || data.message || "Operation failed.");
        return;
      }

      setStatusMsg(editingId ? "Project updated." : "Project added.");
      resetForm();
      fetchProjects();
    } catch (err) {
      setError("Could not connect to server at http://localhost:3000.");
    }
  };

  const handleEdit = (proj) => {
    setEditingId(proj._id || proj.id);
    setTitle(proj.title || "");
    setRole(proj.role || "");
    setOutcome(proj.outcome || proj.description || "");
    setStatusMsg("");
    setError("");
  };

  const handleDelete = async (id) => {
    setError("");
    setStatusMsg("");

    try {
      const res = await fetch(`${API_URL}/${id}`, {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setError(data.error || data.message || "Delete failed.");
        return;
      }

      setStatusMsg("Project deleted.");
      if (editingId === id) resetForm();
      fetchProjects();
    } catch (err) {
      setError("Could not connect to server at http://localhost:3000.");
    }
  };

  return (
    <section className="page-container">
      <h1>Featured Projects</h1>

      {statusMsg && <p style={{ color: "green" }}>{statusMsg}</p>}
      {error && <p style={{ color: "red" }}>{error}</p>}

      {isAdmin && (
        <form
          onSubmit={handleSubmit}
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "0.6rem",
            maxWidth: "480px",
            marginBottom: "1.5rem",
            padding: "1rem",
            border: "1px solid #ccc",
            borderRadius: "8px",
          }}
        >
          <h3>{editingId ? "Edit Project" : "Add New Project"}</h3>
          <input
            type="text"
            placeholder="Project Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />
          <input
            type="text"
            placeholder="Role (e.g., Full-Stack Developer)"
            value={role}
            onChange={(e) => setRole(e.target.value)}
            required
          />
          <textarea
            placeholder="Outcome / Description"
            value={outcome}
            onChange={(e) => setOutcome(e.target.value)}
            rows={3}
            required
          />
          <div style={{ display: "flex", gap: "0.5rem" }}>
            <button type="submit">
              {editingId ? "Update Project" : "Add Project"}
            </button>
            {editingId && (
              <button type="button" onClick={resetForm}>
                Cancel
              </button>
            )}
          </div>
        </form>
      )}

      {loading ? (
        <p>Loading projects...</p>
      ) : projects.length === 0 ? (
        <p>No projects found in database.</p>
      ) : (
        <div className="card-grid">
          {projects.map((proj, idx) => {
            const id = proj._id || proj.id || idx;
            return (
              <div key={id} className="card">
                <div className="img-placeholder">Project Image {idx + 1}</div>
                <h3>{proj.title}</h3>
                {proj.role && (
                  <p>
                    <strong>Role:</strong> {proj.role}
                  </p>
                )}
                <p>
                  <strong>Outcome:</strong> {proj.outcome || proj.description}
                </p>
                {isAdmin && (proj._id || proj.id) && (
                  <div style={{ display: "flex", gap: "0.5rem", marginTop: "0.75rem" }}>
                    <button type="button" onClick={() => handleEdit(proj)}>
                      Edit
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDelete(proj._id || proj.id)}
                    >
                      Delete
                    </button>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
}