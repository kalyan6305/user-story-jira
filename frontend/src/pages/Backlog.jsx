import React, { useState } from "react";
import CreateStoryForm from "../components/CreateStoryForm";
import IssueRow from "../components/IssueRow";
import StoryDetailsModal from "../components/StoryDetailsModal";

export default function Backlog({ stories, projectName, projectId, refreshStories }) {
    const [openCreate, setOpenCreate] = useState(false);
    const [selectedStory, setSelectedStory] = useState(null);
    const [search, setSearch] = useState("");

    // Filter by search
    const filteredStories = stories.filter(s =>
        s.title.toLowerCase().includes(search.toLowerCase()) ||
        s.story_code.toLowerCase().includes(search.toLowerCase())
    );

    // Group by Sprint vs Backlog
    // Assuming 'sprint_number' exists. If null/empty -> Backlog
    const sprintStories = filteredStories.filter(s => s.sprint_number);
    const backlogStories = filteredStories.filter(s => !s.sprint_number);

    // Group sprint stories by sprint number (simplistic grouping)
    const sprints = {};
    sprintStories.forEach(s => {
        if (!sprints[s.sprint_number]) sprints[s.sprint_number] = [];
        sprints[s.sprint_number].push(s);
    });

    return (
        <div style={{ padding: "20px 40px", maxWidth: "1200px", margin: "0 auto" }}>
            {/* WRAPPER: Header + Breadcrumbs (Visual only) */}
            <div style={{ marginBottom: "20px" }}>
                <div style={{ fontSize: "14px", color: "#5e6c84", marginBottom: "5px" }}>
                    Projects / {projectName || "..."}
                </div>
                <h2 style={{ margin: 0, color: "#172b4d" }}>ISSUES</h2>
            </div>

            {/* TOOLBAR: Search + Filters */}
            <div style={{ display: "flex", alignItems: "center", marginBottom: "20px", gap: "15px" }}>
                <input
                    type="text"
                    placeholder="Search"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    style={{
                        padding: "8px",
                        borderRadius: "3px",
                        border: "1px solid #dfe1e6",
                        width: "150px"
                    }}
                />
                <div style={avatars}>
                    <div style={{ ...avatar, background: "#ff991f" }}>BR</div>
                    <div style={{ ...avatar, background: "#00875a" }}>BE</div>
                    <div style={{ ...avatar, background: "#0052cc" }}>N</div>
                </div>
                {/* Mock filters */}
                <span style={filterLink}>Version ▾</span>
                <span style={filterLink}>Epic ▾</span>
                <span style={filterLink}>Type ▾</span>
                <div style={{ flex: 1 }} />
                <button style={insightBtn}>📈 Insights</button>
            </div>

            {/* SPRINT SECTIONS */}
            {Object.keys(sprints).map(sprintNum => (
                <div key={sprintNum} style={{ marginBottom: "30px", background: "#f4f5f7", borderRadius: "10px", padding: "10px" }}>
                    <div style={sectionHeader}>
                        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                            <span style={{ fontWeight: "600", fontSize: "14px" }}>
                                {projectName} Sprint {sprintNum}
                            </span>
                            <span style={{ color: "#5e6c84", fontSize: "12px" }}>
                                6 Oct - 20 Oct ({sprints[sprintNum].length} issues)
                            </span>
                        </div>
                        <div style={{ display: "flex", gap: "5px" }}>
                            <span style={badgeCount}>{sprints[sprintNum].filter(s => s.status === 'todo').length}</span>
                            <span style={{ ...badgeCount, background: "#0052cc", color: "white" }}>{sprints[sprintNum].filter(s => s.status === 'in_progress').length}</span>
                            <span style={{ ...badgeCount, background: "#00875a", color: "white" }}>{sprints[sprintNum].filter(s => s.status === 'complete').length}</span>
                            <button style={completeSprintBtn}>Complete sprint</button>
                            <button style={moreBtn}>•••</button>
                        </div>
                    </div>

                    <div style={{ background: "#fff", border: "1px solid #dfe1e6", borderTop: "none" }}>
                        {sprints[sprintNum].map(story => (
                            <IssueRow
                                key={story.id}
                                story={story}
                                onClick={() => window.open(`/?page=issues&storyId=${story.id}&projectId=${projectId || story.project_id}`, "_blank")}
                            />
                        ))}
                    </div>
                </div>
            ))}

            {/* BACKLOG SECTION */}
            <div style={{ marginTop: "30px" }}>
                <div style={sectionHeader}>
                    <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                        <span style={{ fontWeight: "600", fontSize: "14px" }}>Backlog</span>
                        <span style={{ color: "#5e6c84", fontSize: "12px" }}>({backlogStories.length} issues)</span>
                    </div>
                    <div style={{ display: "flex", gap: "10px", alignItems: "center" }}>
                        <div style={{ display: "flex", gap: "5px" }}>
                            <span style={badgeCount}>{backlogStories.filter(s => s.status === 'todo').length}</span>
                            <span style={{ ...badgeCount, background: "#0052cc", color: "white" }}>{backlogStories.filter(s => s.status === 'in_progress').length}</span>
                            <span style={{ ...badgeCount, background: "#00875a", color: "white" }}>{backlogStories.filter(s => s.status === 'complete').length}</span>
                        </div>
                        <button style={createSprintBtn}>Create sprint</button>
                    </div>
                </div>

                <div style={{ background: "#fff", border: "1px solid #dfe1e6" }}>
                    {backlogStories.map(story => (
                        <IssueRow
                            key={story.id}
                            story={story}
                            onClick={() => window.open(`/?page=issues&storyId=${story.id}&projectId=${projectId || story.project_id}`, "_blank")}
                        />
                    ))}
                    <div
                        style={createIssueRow}
                        onClick={() => setOpenCreate(true)}
                    >
                        + Create issue
                    </div>
                </div>
            </div>

            {/* MODAL */}
            {openCreate && (
                <div style={overlay}>
                    <div style={modal}>
                        <h3>Create Issue</h3>
                        <CreateStoryForm
                            projectId={projectId}
                            onSuccess={() => { setOpenCreate(false); refreshStories(); }}
                        />
                        <button style={closeBtn} onClick={() => setOpenCreate(false)}>Cancel</button>
                    </div>
                </div>
            )}

            {/* EDIT DETAILS MODAL */}
            {selectedStory && (
                <StoryDetailsModal
                    story={selectedStory}
                    close={() => setSelectedStory(null)}
                    onSuccess={() => { refreshStories(); }}
                />
            )}
        </div>
    );
}

// STYLES
const sectionHeader = {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "8px 0",
    marginBottom: "5px"
};

const avatars = {
    display: "flex",
    gap: "-5px"
};

const avatar = {
    width: "24px",
    height: "24px",
    borderRadius: "50%",
    color: "#fff",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: "10px",
    fontWeight: "bold",
    border: "2px solid #fff",
    marginLeft: "-5px"
};

const filterLink = {
    fontSize: "14px",
    color: "#42526e",
    cursor: "pointer",
    fontWeight: "500"
};

const insightBtn = {
    background: "none",
    border: "none",
    color: "#42526e",
    fontWeight: "bold",
    cursor: "pointer"
};

const badgeCount = {
    background: "#dfe1e6",
    color: "#42526e",
    borderRadius: "10px",
    padding: "2px 8px",
    fontSize: "11px",
    fontWeight: "bold",
    minWidth: "20px",
    textAlign: "center"
};

const completeSprintBtn = {
    background: "#f4f5f7",
    border: "none",
    padding: "4px 10px",
    borderRadius: "3px",
    fontSize: "12px",
    cursor: "pointer",
    marginRight: "5px"
};

const createSprintBtn = {
    background: "#f4f5f7",
    border: "none",
    padding: "6px 12px",
    borderRadius: "3px",
    fontSize: "12px",
    cursor: "pointer",
    fontWeight: "bold"
};

const moreBtn = {
    background: "none",
    border: "none",
    cursor: "pointer",
    fontSize: "16px",
    color: "#42526e"
};

const createIssueRow = {
    padding: "10px 15px",
    borderTop: "1px solid #dfe1e6",
    cursor: "pointer",
    color: "#5e6c84",
    fontSize: "14px",
    fontWeight: "500",
    "&:hover": { background: "#fafbfc" }
};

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
    width: "400px",
    padding: "20px",
    borderRadius: "8px",
};

const closeBtn = {
    marginTop: "10px",
    background: "transparent",
    border: "1px solid #ccc",
    padding: "6px 12px",
    borderRadius: "4px",
    cursor: "pointer",
    width: "100%",
};
