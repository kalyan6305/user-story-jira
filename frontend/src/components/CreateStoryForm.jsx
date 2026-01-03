import { useState, useEffect } from "react";

const API_BASE = "http://localhost:8000";

export default function CreateStoryForm({ projectId, onSuccess }) {
    const [projects, setProjects] = useState([]);

    const [form, setForm] = useState({
        project_id: projectId || "",
        release_number: "",
        sprint_number: "",
        assignee: "",
        reviewer: "",
        title: "",
        description: "",
        status: "todo",
    });

    /* 🔹 Load projects for selection if not pre-set */
    useEffect(() => {
        if (!projectId) {
            fetch(`${API_BASE}/project`)
                .then(res => res.json())
                .then(data => setProjects(data));
        } else {
            setForm(prev => ({ ...prev, project_id: projectId }));
        }
    }, [projectId]);

    /* 🔹 Handle input */
    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    /* 🔹 Submit form to backend */
    const handleSubmit = async () => {
        // Basic validation
        if (!form.project_id || !form.title) {
            alert("Project and Title are required");
            return;
        }

        const fd = new FormData();
        Object.entries(form).forEach(([key, value]) => {
            fd.append(key, value);
        });

        try {
            const res = await fetch(`${API_BASE}/user-story`, {
                method: "POST",
                body: fd,
            });

            const data = await res.json();

            if (!res.ok) {
                alert(data.detail);
                return;
            }

            // Reset form but keep project
            setForm({
                project_id: projectId || "",
                release_number: "",
                sprint_number: "",
                assignee: "",
                reviewer: "",
                title: "",
                description: "",
                status: "todo",
            })

            if (onSuccess) onSuccess(data);
            alert("User story created successfully!");

        } catch (err) {
            console.error("Error creating story:", err);
            alert("Failed to create story");
        }
    };

    const [users, setUsers] = useState([]);

    // Fetch users (assuming backend has this endpoint exposed, auth token needed potentially)
    // For simplicity, we fetch all users. 
    useEffect(() => {
        fetch(`${API_BASE}/auth/users`)
            .then(res => res.json())
            .then(data => setUsers(data))
            .catch(err => console.error("Failed to load users", err));
    }, []);

    return (
        <div style={container}>
            <h3>Create New Story</h3>
            <div style={grid}>
                {!projectId && (
                    <select name="project_id" style={input} onChange={handleChange} value={form.project_id}>
                        <option value="">Select Project</option>
                        {projects.map(p => (
                            <option key={p.id} value={p.id}>
                                {p.project_name}
                            </option>
                        ))}
                    </select>
                )}

                <input name="release_number" placeholder="Release (R1.0)" style={input} onChange={handleChange} value={form.release_number} />
                <input name="sprint_number" placeholder="Sprint (Sprint-1)" style={input} onChange={handleChange} value={form.sprint_number} />

                <select name="assignee" style={input} onChange={handleChange} value={form.assignee}>
                    <option value="">Select Assignee</option>
                    {users.map(u => (
                        <option key={u.id} value={u.full_name}>{u.full_name} ({u.role})</option>
                    ))}
                </select>

                <input name="reviewer" placeholder="Reviewer" style={input} onChange={handleChange} value={form.reviewer} />
            </div>

            <input name="title" placeholder="Story Title" style={{ ...input, width: "100%", marginTop: "10px" }} onChange={handleChange} value={form.title} />
            <textarea name="description" placeholder="Description" style={{ ...input, width: "100%", height: "70px", marginTop: "10px" }} onChange={handleChange} value={form.description} />

            <div style={{ marginTop: "10px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <select name="status" style={{ ...input, width: "200px", margin: 0 }} onChange={handleChange} value={form.status}>
                    <option value="todo">To Do</option>
                    <option value="in_progress">In Progress</option>
                    <option value="complete">Complete</option>
                </select>

                <button style={btn} onClick={handleSubmit}>Create Story</button>
            </div>
        </div>
    );
}

const container = {
    background: "#f4f5f7",
    padding: "20px",
    borderRadius: "8px",
    marginTop: "30px",
    border: "1px solid #dfe1e6"
};

const grid = {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
    gap: "10px",
};

const input = {
    padding: "8px",
    borderRadius: "4px",
    border: "1px solid #ccc",
};

const btn = {
    background: "#0052cc",
    color: "#fff",
    border: "none",
    padding: "8px 16px",
    borderRadius: "4px",
    cursor: "pointer",
    fontWeight: "bold"
};
