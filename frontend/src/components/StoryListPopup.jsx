import React from "react";

export default function StoryListPopup({ title, data, close }) {
    return (
        <div style={overlay}>
            <div style={modal}>
                <h3>{title} STORIES</h3>

                {data.length === 0 && <p>No stories found.</p>}

                {data.map((story) => (
                    <div key={story.id} style={storyCard}>
                        <b>{story.story_code} - {story.title}</b>
                        <p>{story.description}</p>
                        <small>
                            Sprint: {story.sprint_number} | Assignee: {story.assignee}
                        </small>
                    </div>
                ))}

                <div style={{ textAlign: "right" }}>
                    <button onClick={close}>Close</button>
                </div>
            </div>
        </div>
    );
}

/* ================= INLINE STYLES ================= */

const overlay = {
    position: "fixed",
    inset: 0,
    background: "rgba(0,0,0,0.4)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    zIndex: 1000,
};

const modal = {
    background: "#fff",
    width: "500px",
    maxHeight: "70vh",
    overflowY: "auto",
    padding: "20px",
    borderRadius: "6px",
};

const storyCard = {
    border: "1px solid #ddd",
    padding: "10px",
    borderRadius: "4px",
    marginBottom: "10px",
};
