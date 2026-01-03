import React from "react";

export default function BacklogColumn({ title, stories, color, onAddClick, isTodo, onStoryClick, onDragStart, onDrop, statusId }) {

    const handleDragOver = (e) => {
        e.preventDefault(); // Necessary to allow dropping
    };

    return (
        <div
            style={{ ...column, borderTop: `4px solid ${color}` }}
            onDragOver={handleDragOver}
            onDrop={() => onDrop(statusId)}
        >
            <h3 style={{ marginBottom: "15px", color: "#42526e" }}>
                {title} <span style={{ fontSize: "12px", color: "#888" }}>({stories.length})</span>
            </h3>

            {/* 🔹 Empty State for TODO */}
            {isTodo && stories.length === 0 && (
                <div style={{ textAlign: "center", padding: "20px" }}>
                    <p style={{ marginBottom: "10px", color: "#6b778c" }}>No stories yet</p>
                    <button style={createBtn} onClick={onAddClick}>
                        + Create Story
                    </button>
                </div>
            )}

            {/* 🔹 Story List */}
            <div style={listContainer}>
                {stories.map((story) => (
                    <div
                        key={story.id}
                        style={storyCard}
                        draggable
                        onDragStart={() => onDragStart(story)}
                        onClick={() => onStoryClick && onStoryClick(story)}
                    >
                        <div style={{ fontWeight: "bold", marginBottom: "4px" }}>
                            {story.story_code}
                        </div>
                        <div style={{ marginBottom: "6px", color: "#172b4d" }}>
                            {story.title}
                        </div>
                        <div style={{ fontSize: "11px", color: "#6b778c" }}>
                            {story.assignee || "Unassigned"}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}

const column = {
    background: "#f4f5f7",
    padding: "10px",
    borderRadius: "6px",
    minHeight: "400px",
    display: "flex",
    flexDirection: "column",
};

const listContainer = {
    flex: 1,
    display: "flex",
    flexDirection: "column",
    gap: "8px",
};

const storyCard = {
    background: "#fff",
    padding: "10px",
    borderRadius: "4px",
    boxShadow: "0 1px 2px rgba(0,0,0,0.1)",
    fontSize: "14px",
    cursor: "grab", // Indicate draggable
};

const createBtn = {
    background: "#0052cc",
    color: "white",
    border: "none",
    padding: "8px 12px",
    borderRadius: "4px",
    cursor: "pointer",
    fontSize: "13px",
    fontWeight: "500",
};
