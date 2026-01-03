import { useState, useEffect } from "react";

const API_BASE = "http://localhost:8000";

export default function StoryDetailsModal({ story, close, onSuccess }) {
    const [form, setForm] = useState({
        description: "",
        status: "",
        assignee: "",
        reviewer: "",
        sprint_number: "",
        release_number: "",
    });

    useEffect(() => {
        if (story) {
            setForm({
                description: story.description || "",
                status: story.status || "todo",
                assignee: story.assignee || "",
                reviewer: story.reviewer || "",
                sprint_number: story.sprint_number || "",
                release_number: story.release_number || "",
            });
        }
    }, [story]);

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = async () => {
        try {
            const res = await fetch(`${API_BASE}/user-story/${story.id}`, {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(form),
            });

            const data = await res.json();

            if (!res.ok) {
                alert(data.detail);
                return;
            }

            if (onSuccess) onSuccess(data);
            close();
        } catch (err) {
            console.error("Failed to update story", err);
            alert("Failed to update story");
        }
    };

    const [users, setUsers] = useState([]);
    useEffect(() => {
        fetch(`${API_BASE}/auth/users`)
            .then(res => res.json())
            .then(data => setUsers(data))
            .catch(err => console.error(err));
    }, []);

    return (
        <div style={overlay}>
            <div style={modal}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '15px' }}>
                    <h3>{story.story_code}</h3>
                    <button style={closeBtn} onClick={close}>✕</button>
                </div>

                {/* TITLE (READ ONLY) */}
                <div style={{ marginBottom: "15px" }}>
                    <label style={label}>Title</label>
                    <div style={readOnlyField}>{story.title}</div>
                </div>

                {/* STATUS */}
                <div style={{ marginBottom: "15px" }}>
                    <label style={label}>Status</label>
                    <select name="status" style={input} value={form.status} onChange={handleChange}>
                        <option value="todo">To Do</option>
                        <option value="in_progress">In Progress</option>
                        <option value="complete">Complete</option>
                    </select>
                </div>

                <div style={grid}>
                    <div>
                        <label style={label}>Sprint</label>
                        <input name="sprint_number" style={input} value={form.sprint_number} onChange={handleChange} />
                    </div>
                    <div>
                        <label style={label}>Release</label>
                        <input name="release_number" style={input} value={form.release_number} onChange={handleChange} />
                    </div>
                </div>

                <div style={grid}>
                    <div>
                        <label style={label}>Assignee</label>
                        <select name="assignee" style={input} value={form.assignee} onChange={handleChange}>
                            <option value="">Select Assignee</option>
                            {users.map(u => (
                                <option key={u.id} value={u.full_name}>{u.full_name} ({u.role})</option>
                            ))}
                        </select>
                    </div>
                    <div>
                        <label style={label}>Reviewer</label>
                        <input name="reviewer" style={input} value={form.reviewer} onChange={handleChange} />
                    </div>
                </div>

                <div style={{ marginBottom: "20px" }}>
                    <label style={label}>Description</label>
                    <textarea name="description" style={{ ...input, height: "80px" }} value={form.description} onChange={handleChange} />
                </div>

                <div style={{ textAlign: "right" }}>
                    <button style={saveBtn} onClick={handleSubmit}>Save Changes</button>
                </div>
            </div>
        </div>
    );
}

const overlay = {
    position: "fixed",
    inset: 0,
    background: "rgba(0,0,0,0.5)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    zIndex: 1000,
};

const modal = {
    background: "#fff",
    width: "500px",
    padding: "25px",
    borderRadius: "8px",
    position: "relative",
};

const closeBtn = {
    background: "transparent",
    border: "none",
    fontSize: "18px",
    cursor: "pointer",
    fontWeight: "bold",
    color: "#888"
};

const label = {
    display: "block",
    fontSize: "12px",
    fontWeight: "bold",
    marginBottom: "4px",
    color: "#5e6c84",
    textTransform: "uppercase"
};

const readOnlyField = {
    background: "#f4f5f7",
    padding: "10px",
    borderRadius: "4px",
    color: "#172b4d",
    fontWeight: "500",
    border: "1px solid #dfe1e6"
};

const input = {
    width: "100%",
    padding: "8px",
    borderRadius: "4px",
    border: "1px solid #ccc",
    marginBottom: "5px"
};

const grid = {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: "15px",
    marginBottom: "15px"
};

const saveBtn = {
    background: "#0052cc",
    color: "#fff",
    border: "none",
    padding: "8px 16px",
    borderRadius: "4px",
    cursor: "pointer",
    fontWeight: "bold"
};
