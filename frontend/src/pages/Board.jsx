import React, { useState } from "react";

const API = "http://localhost:8000";

export default function Board({ stories = [], projectId, refresh }) {
    const projectStories = stories.filter(s => s.project_id === projectId);

    const columns = {
        todo: projectStories.filter(s => s.status === "open"),
        in_progress: projectStories.filter(s => s.status === "in_progress"),
        done: projectStories.filter(s => s.status === "complete")
    };

    const handleDrop = (e, newStatus) => {
        e.preventDefault();
        const storyId = e.dataTransfer.getData("storyId");

        // Optimistic UI update or wait for API? Let's just call API.
        updateStatus(storyId, newStatus);
    };

    const updateStatus = (id, status) => {
        // Need to fetch current story first to get all fields required for update? 
        // Or can we patch? The backend 'update_user_story' expects a full object usually in this generated code style,
        // let's check if we can find the story object from props to resend it with modified status.

        const story = stories.find(s => s.id.toString() === id.toString());
        if (!story) return;

        // Construct update payload
        // Note: Backend likely expects snake_case keys or matching pydantic model. 
        // Based on main.py 'UserStoryUpdate' schema usage, it likely wants fields.
        // We'll assume the PUT accepts json body.

        // However, main.py 'update_user_story' typically uses the Pydantic model. 
        // Let's check how 'issues' might do it? 
        // Safest is to send what we have with modified status.

        fetch(`${API}/user-story/${id}`, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                ...story,
                status: status,
                project_id: story.project_id // Ensure ID is preserved
            })
        })
            .then(res => {
                if (res.ok) {
                    refresh(); // Reload stories to update UI
                } else {
                    console.error("Failed to update status");
                }
            })
            .catch(err => console.error(err));
    };

    return (
        <div style={{ padding: "20px", height: "100%", overflowX: "auto" }}>
            <h2 style={{ color: "#172b4d", marginBottom: "20px" }}>Kanban Board</h2>

            <div style={{ display: "flex", gap: "20px", height: "calc(100vh - 150px)" }}>
                {/* TODO COLUMN */}
                <BoardColumn
                    title="To Do"
                    stories={columns.todo}
                    status="open"
                    onDrop={handleDrop}
                />

                {/* IN PROGRESS COLUMN */}
                <BoardColumn
                    title="In Progress"
                    stories={columns.in_progress}
                    status="in_progress"
                    onDrop={handleDrop}
                />

                {/* DONE COLUMN */}
                <BoardColumn
                    title="Done"
                    stories={columns.done}
                    status="complete"
                    onDrop={handleDrop}
                />
            </div>
        </div>
    );
}

function BoardColumn({ title, stories, status, onDrop }) {
    const handleDragOver = (e) => {
        e.preventDefault();
        e.currentTarget.style.background = "#e3e4e6";
    };

    const handleDragLeave = (e) => {
        e.currentTarget.style.background = "#f4f5f7";
    };

    const handleDropInternal = (e) => {
        e.currentTarget.style.background = "#f4f5f7";
        onDrop(e, status);
    };

    return (
        <div
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDropInternal}
            style={{
                background: "#f4f5f7",
                minWidth: "300px",
                width: "300px",
                borderRadius: "6px",
                display: "flex",
                flexDirection: "column",
                maxHeight: "100%",
                transition: "background 0.2s"
            }}
        >
            <div style={{
                padding: "10px 10px 0",
                fontSize: "12px",
                fontWeight: "600",
                color: "#5e6c84",
                textTransform: "uppercase",
                marginBottom: "10px"
            }}>
                {title} <span style={{ marginLeft: "5px" }}>{stories.length}</span>
            </div>

            <div style={{ padding: "0 8px 8px", overflowY: "auto", flex: 1 }}>
                {stories.map(story => (
                    <DraggableCard key={story.id} story={story} />
                ))}
                {stories.length === 0 && (
                    <div style={{ padding: "10px", textAlign: "center", color: "#6b778c", fontSize: "13px" }}>
                        Drop here
                    </div>
                )}
            </div>
        </div>
    );
}

function DraggableCard({ story }) {
    const handleDragStart = (e) => {
        e.dataTransfer.setData("storyId", story.id);
        e.dataTransfer.effectAllowed = "move";
    };

    return (
        <div
            draggable
            onDragStart={handleDragStart}
            style={card}
        >
            <div style={{ marginBottom: "5px", color: "#172b4d", fontSize: "14px" }}>{story.title}</div>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span style={{ color: "#0052cc", fontSize: "12px", fontWeight: "500" }}>{story.story_code}</span>

                <span style={{ fontSize: "12px", color: story.priority === 'High' ? '#ff5630' : '#ff991f' }}>
                    {story.priority === 'High' ? 'High' : 'Medium'}
                </span>
            </div>
        </div>
    );
}

const card = {
    background: "white",
    padding: "10px",
    borderRadius: "3px",
    boxShadow: "0 1px 2px rgba(0,0,0,0.1)",
    marginBottom: "8px",
    cursor: "grab",
    transition: "background 0.1s",
    "&:hover": {
        background: "#ebecf0"
    },
    "&:active": {
        cursor: "grabbing"
    }
};
