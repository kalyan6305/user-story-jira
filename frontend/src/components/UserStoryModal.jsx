import { useEffect, useState } from "react";

const API_BASE = "http://localhost:8000";

export default function UserStoryModal({ close, setStories, currentProjectId }) {
  const [projects, setProjects] = useState([]);

  const [form, setForm] = useState({
    project_id: "",
    release_number: "",
    sprint_number: "",
    assignee: "",
    reviewer: "",
    title: "",
    description: "",
    status: "backlog",
    due_date: "",
  });

  /* 🔹 Load projects */
  useEffect(() => {
    // If currentProjectId provided, set it immediately
    if (currentProjectId) {
      setForm(prev => ({ ...prev, project_id: currentProjectId }));
    }

    fetch(`${API_BASE}/project`)
      .then(res => res.json())
      .then(data => setProjects(data));
  }, [currentProjectId]);

  /* 🔹 Handle input */
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  /* 🔹 Submit form to backend */
  const handleSubmit = async () => {
    const fd = new FormData();

    Object.entries(form).forEach(([key, value]) => {
      fd.append(key, value);
    });

    const res = await fetch(`${API_BASE}/user-story`, {
      method: "POST",
      body: fd,
    });

    const data = await res.json();

    if (!res.ok) {
      alert(data.detail);
      return;
    }

    // Update frontend state with DB response
    setStories(prev => [...prev, data]);
    close();
  };

  return (
    <div style={overlay}>
      <div style={modal}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "20px" }}>
          <h3 style={{ margin: 0, color: "#172b4d" }}>Create User Story</h3>
          <button onClick={close} style={closeBtn}>&times;</button>
        </div>

        <div style={grid}>
          {/* Project Selection */}
          <div style={{ ...fieldGroup, gridColumn: "span 2" }}>
            <label style={label}>Project</label>
            {currentProjectId ? (
              <input
                style={{ ...input, background: "#f4f5f7", color: "#6b778c", cursor: "not-allowed", border: "2px solid #dfe1e6" }}
                value={projects.find(p => p.id === currentProjectId)?.project_name || "Loading..."}
                readOnly
              />
            ) : (
              <select
                name="project_id"
                style={input}
                onChange={handleChange}
                value={form.project_id}
              >
                <option value="">Select Project</option>
                {projects.map(p => (
                  <option key={p.id} value={p.id}>{p.project_name}</option>
                ))}
              </select>
            )}
          </div>

          {/* Title */}
          <div style={{ ...fieldGroup, gridColumn: "span 2" }}>
            <label style={label}>Summary</label>
            <input name="title" placeholder="What needs to be done?" style={input} onChange={handleChange} />
          </div>

          {/* Description */}
          <div style={{ ...fieldGroup, gridColumn: "span 2" }}>
            <label style={label}>Description</label>
            <textarea name="description" placeholder="Add details..." style={{ ...input, height: "100px", resize: "vertical", fontFamily: "inherit" }} onChange={handleChange} />
          </div>

          {/* Row 1: Release & Sprint */}
          <div style={fieldGroup}>
            <label style={label}>Release</label>
            <input name="release_number" placeholder="e.g. R1.0" style={input} onChange={handleChange} />
          </div>
          <div style={fieldGroup}>
            <label style={label}>Sprint</label>
            <input name="sprint_number" placeholder="e.g. Sprint-1" style={input} onChange={handleChange} />
          </div>

          {/* Row 2: Assignee & Reviewer */}
          <div style={fieldGroup}>
            <label style={label}>Assignee</label>
            <input name="assignee" placeholder="Name" style={input} onChange={handleChange} />
          </div>
          <div style={fieldGroup}>
            <label style={label}>Reviewer</label>
            <input name="reviewer" placeholder="Name" style={input} onChange={handleChange} />
          </div>

          {/* Status */}
          <div style={fieldGroup}>
            <label style={label}>Status</label>
            <select name="status" style={input} onChange={handleChange}>
              <option value="backlog">Backlog</option>
              <option value="open">Open</option>
              <option value="in_progress">In Progress</option>
              <option value="test_or_review">Test / Review</option>
              <option value="complete">Complete</option>
            </select>
          </div>

          {/* Due Date */}
          <div style={fieldGroup}>
            <label style={label}>Due Date</label>
            <input name="due_date" type="date" style={input} onChange={handleChange} />
          </div>
        </div>

        <div style={actions}>
          <button style={cancelBtn} onClick={close}>Cancel</button>
          <button style={saveBtn} onClick={handleSubmit}>Create</button>
        </div>
      </div>
    </div>
  );
}

/* ================= STYLES ================= */
const overlay = {
  position: "fixed",
  inset: 0,
  background: "rgba(9, 30, 66, 0.54)",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  zIndex: 1000
};

const modal = {
  background: "#fff",
  padding: "24px",
  width: "600px",
  borderRadius: "3px",
  boxShadow: "0 8px 16px -4px rgba(9, 30, 66, 0.25), 0 0 1px rgba(9, 30, 66, 0.31)"
};

const grid = {
  display: "grid",
  gridTemplateColumns: "1fr 1fr",
  gap: "16px",
  marginBottom: "24px"
};

const fieldGroup = {
  display: "flex",
  flexDirection: "column",
};

const label = {
  fontSize: "12px",
  fontWeight: "600",
  color: "#6b778c",
  marginBottom: "4px"
};

const input = {
  width: "100%",
  padding: "8px 6px",
  borderRadius: "3px",
  border: "2px solid #dfe1e6",
  fontSize: "14px",
  color: "#172b4d",
  backgroundColor: "#fafbfc",
  outline: "none",
  transition: "background-color 0.2s, border-color 0.2s"
};

const actions = {
  display: "flex",
  justifyContent: "flex-end",
  gap: "12px",
  paddingTop: "16px",
  borderTop: "1px solid #ebecf0"
};

const saveBtn = {
  background: "#0052cc",
  color: "#fff",
  border: "none",
  padding: "8px 16px",
  borderRadius: "3px",
  fontWeight: "500",
  cursor: "pointer",
  fontSize: "14px"
};

const cancelBtn = {
  background: "none",
  color: "#42526e",
  border: "none",
  padding: "8px 16px",
  borderRadius: "3px",
  fontWeight: "500",
  cursor: "pointer",
  fontSize: "14px"
};

const closeBtn = {
  background: "none",
  border: "none",
  fontSize: "24px",
  color: "#42526e",
  cursor: "pointer",
  lineHeight: "1"
};
