import React, { useState, useEffect } from "react";

const API = "http://localhost:8000";

export default function AllUserStories() {
    const [stories, setStories] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetch(`${API}/user-story`)
            .then(res => res.json())
            .then(data => {
                setStories(data);
                setLoading(false);
            })
            .catch(err => {
                console.error("Failed to load stories", err);
                setLoading(false);
            });
    }, []);

    if (loading) {
        return <div style={{ padding: "20px" }}>Loading stories...</div>;
    }

    return (
        <div style={{ padding: "20px 40px", maxWidth: "1200px", margin: "0 auto" }}>
            <h1 style={{ fontSize: "24px", color: "#172b4d", marginBottom: "20px" }}>All User Stories</h1>

            <div style={{ background: "white", borderRadius: "8px", boxShadow: "0 1px 3px rgba(0,0,0,0.12)", overflow: "hidden" }}>
                <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "14px" }}>
                    <thead>
                        <tr style={{ background: "#fafbfc", borderBottom: "2px solid #dfe1e6", textAlign: "left" }}>
                            <th style={th}>Code</th>
                            <th style={th}>Title</th>
                            <th style={th}>Project</th>
                            <th style={th}>Status</th>
                            <th style={th}>Priority</th>
                            <th style={th}>Assignee</th>
                        </tr>
                    </thead>
                    <tbody>
                        {stories.length === 0 ? (
                            <tr>
                                <td colSpan="6" style={{ padding: "20px", textAlign: "center", color: "#6b778c" }}>
                                    No user stories found.
                                </td>
                            </tr>
                        ) : (
                            stories.map(story => (
                                <tr key={story.id} style={tr}>
                                    <td style={{ ...td, fontWeight: "500", color: "#0052cc" }}>{story.story_code}</td>
                                    <td style={{ ...td, color: "#172b4d" }}>{story.title}</td>
                                    <td style={{ ...td, color: "#5e6c84" }}>{story.project_name || "N/A"}</td>
                                    <td style={td}>
                                        <span style={{
                                            padding: "2px 6px",
                                            borderRadius: "3px",
                                            background: "#dfe1e6",
                                            color: "#42526e",
                                            fontSize: "12px",
                                            fontWeight: "600",
                                            textTransform: "uppercase"
                                        }}>
                                            {story.status?.replace("_", " ") || "TODO"}
                                        </span>
                                    </td>
                                    <td style={td}>{story.priority || "Medium"}</td>
                                    <td style={td}>
                                        <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                                            <div style={{ width: "20px", height: "20px", borderRadius: "50%", background: "#dfe1e6", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "10px", fontWeight: "bold", color: "#42526e" }}>
                                                {(story.assignee || "U").charAt(0).toUpperCase()}
                                            </div>
                                            {story.assignee || "Unassigned"}
                                        </div>
                                    </td>
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
}

// STYLES
const th = {
    padding: "12px 16px",
    color: "#5e6c84",
    fontWeight: "600",
    fontSize: "12px",
    textTransform: "uppercase",
    borderBottom: "1px solid #dfe1e6"
};

const td = {
    padding: "12px 16px",
    borderBottom: "1px solid #ebecf0",
    color: "#172b4d"
};

const tr = {
    background: "white",
    transition: "background 0.1s"
};
