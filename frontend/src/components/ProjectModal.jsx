import { useState } from "react";

const API = "http://localhost:8000";

export default function ProjectModal({ close, refresh }) {
  const [projectName, setProjectName] = useState("");
  const [projectPrefix, setProjectPrefix] = useState("");

  const createProject = async () => {
    const fd = new FormData();
    fd.append("project_name", projectName);
    fd.append("project_prefix", projectPrefix);

    const res = await fetch(`${API}/project`, {
      method: "POST",
      body: fd,
    });

    const data = await res.json();
    if (!res.ok) {
      alert(data.detail);
      return;
    }

    refresh(); // reload projects
    close();
  };

  return (
    <div style={overlay}>
      <div style={modal}>
        <h3>Create Project</h3>

        <input
          placeholder="Project Name"
          style={input}
          onChange={e => setProjectName(e.target.value)}
        />

        <input
          placeholder="Project Prefix (e.g BA)"
          style={input}
          onChange={e => setProjectPrefix(e.target.value)}
        />

        <div style={{ textAlign: "right" }}>
          <button onClick={close}>Cancel</button>
          <button style={btn} onClick={createProject}>Create</button>
        </div>
      </div>
    </div>
  );
}

/* INLINE STYLES */
const overlay = { position: "fixed", inset: 0, background: "rgba(0,0,0,0.4)", display: "flex", justifyContent: "center", alignItems: "center" };
const modal = { background: "#fff", padding: "20px", width: "300px", borderRadius: "6px" };
const input = { width: "100%", padding: "8px", marginBottom: "10px" };
const btn = { background: "#0052cc", color: "#fff", border: "none", padding: "6px 14px" };
