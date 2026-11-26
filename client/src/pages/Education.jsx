import React, { useState, useEffect, useContext } from "react";
import { AuthContext } from "../context/AuthContext";

const API_URL = "http://localhost:3000/api/qualifications";

export default function Education() {
  const { user, token } = useContext(AuthContext);
  const isAdmin = user?.role === "admin";

  const [qualifications, setQualifications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [statusMsg, setStatusMsg] = useState("");

  const [degree, setDegree] = useState("");
  const [institution, setInstitution] = useState("");
  const [dates, setDates] = useState("");
  const [editingId, setEditingId] = useState(null);

  const fetchQualifications = async () => {
    try {
      setLoading(true);
      setError("");
      const res = await fetch(API_URL);
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || data.message || "Failed to load education.");
        return;
      }
      setQualifications(
        Array.isArray(data) ? data : data.qualifications || []
      );
    } catch (err) {
      setError("Could not connect to server at http://localhost:3000.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchQualifications();
  }, []);

  const resetForm = () => {
    setDegree("");
    setInstitution("");
    setDates("");
    setEditingId(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setStatusMsg("");

    const payload = { degree, institution, dates };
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

      setStatusMsg(
        editingId ? "Qualification updated." : "Qualification added."
      );
      resetForm();
      fetchQualifications();
    } catch (err) {
      setError("Could not connect to server at http://localhost:3000.");
    }
  };

  const handleEdit = (item) => {
    setEditingId(item._id || item.id);
    setDegree(item.degree || item.title || "");
    setInstitution(item.institution || "");
    setDates(item.dates || item.completion || "");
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

      setStatusMsg("Qualification deleted.");
      if (editingId === id) resetForm();
      fetchQualifications();
    } catch (err) {
      setError("Could not connect to server at http://localhost:3000.");
    }
  };

  return (
    <section className="page-container">
      <h1>Education & Qualifications</h1>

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
          <h3>{editingId ? "Edit Qualification" : "Add Qualification"}</h3>
          <input
            type="text"
            placeholder="Degree / Diploma"
            value={degree}
            onChange={(e) => setDegree(e.target.value)}
            required
          />
          <input
            type="text"
            placeholder="Institution"
            value={institution}
            onChange={(e) => setInstitution(e.target.value)}
            required
          />
          <input
            type="text"
            placeholder="Dates (e.g., 2024 - Present)"
            value={dates}
            onChange={(e) => setDates(e.target.value)}
            required
          />
          <div style={{ display: "flex", gap: "0.5rem" }}>
            <button type="submit">
              {editingId ? "Update Qualification" : "Add Qualification"}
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
        <p>Loading education...</p>
      ) : qualifications.length === 0 ? (
        <p>No education records found in database.</p>
      ) : (
        <div className="education-list">
          {qualifications.map((item, idx) => {
            const id = item._id || item.id || idx;
            return (
              <div key={id} className="education-item">
                <h3>{item.degree || item.title}</h3>
                {(item.institution) && (
                  <p>
                    <strong>Institution:</strong> {item.institution}
                  </p>
                )}
                {(item.dates || item.completion) && (
                  <p>
                    <strong>Dates:</strong> {item.dates || item.completion}
                  </p>
                )}
                {isAdmin && (item._id || item.id) && (
                  <div style={{ display: "flex", gap: "0.5rem", marginTop: "0.5rem" }}>
                    <button type="button" onClick={() => handleEdit(item)}>
                      Edit
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDelete(item._id || item.id)}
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