import React, { useState, useEffect } from "react";
import StoryDetailsModal from "../components/StoryDetailsModal";

const API = "http://localhost:8000";

export default function Issues({ targetStory, targetStoryId }) {
    const [stories, setStories] = useState([]);
    const [selectedStory, setSelectedStory] = useState(null);
    const [openEdit, setOpenEdit] = useState(false);

    // Collapse state
    const [collapsedDetails, setCollapsedDetails] = useState(false);
    const [collapsedDescription, setCollapsedDescription] = useState(false);

    useEffect(() => {
        fetch(`${API}/user-story`)
            .then(res => res.json())
            .then(data => {
                setStories(data);
                if (targetStory) {
                    const match = data.find(s => s.id === targetStory.id);
                    if (match) setSelectedStory(match);
                    else if (data.length > 0) setSelectedStory(data[0]);
                } else if (targetStoryId) {
                    const match = data.find(s => s.id === targetStoryId);
                    if (match) setSelectedStory(match);
                    else if (data.length > 0) setSelectedStory(data[0]);
                } else if (data.length > 0) {
                    setSelectedStory(data[0]);
                }
            })
            .catch(err => console.error(err));
    }, [targetStory, targetStoryId]);

    const refreshStories = () => {
        fetch(`${API}/user-story`)
            .then(res => res.json())
            .then(data => {
                setStories(data);
                // Keep selected story updated
                if (selectedStory) {
                    const updated = data.find(s => s.id === selectedStory.id);
                    if (updated) setSelectedStory(updated);
                }
            });
    };

    if (!selectedStory) {
        return <div style={{ padding: "20px" }}>Loading issues...</div>;
    }

    return (
        <div style={{ padding: "20px 40px", maxWidth: "1400px", margin: "0 auto", display: "flex", gap: "20px" }}>

            {/* LEFT SIDEBAR: LIST OF ISSUES (Simplified for navigation) */}
            {/* LEFT SIDEBAR: LIST OF ISSUES (Simplified for navigation) */}
            <div style={{ width: "250px", borderRight: "1px solid #dfe1e6", paddingRight: "20px", display: "none" }}>
                {/* Hidden for now to focus on the Detail View as per screenshot, 
                    but in a real app you'd pick issues here */}
                <h3>Issues</h3>
                {stories.map(s => (
                    <div key={s.id} onClick={() => setSelectedStory(s)}>
                        {s.story_code}
                    </div>
                ))}
            </div>

            {/* MAIN CONTENT: ISSUE DETAIL VIEW */}
            <div style={{ flex: 1 }}>
                {/* HEADER */}
                <div style={{ marginBottom: "20px" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: "10px", color: "#5e6c84", fontSize: "14px", marginBottom: "8px" }}>
                        <div style={projectIcon}>
                            <div style={{ width: "12px", height: "12px", background: "white", borderRadius: "2px" }} />
                        </div>
                        <span>{selectedStory.project_name}</span>
                        <span>/</span>
                        <span>{selectedStory.story_code}</span>
                    </div>
                    <h1 style={{ fontSize: "24px", color: "#172b4d", fontWeight: "500", margin: 0 }}>
                        {selectedStory.title}
                    </h1>
                </div>

                {/* TOOLBAR */}
                <div style={{ display: "flex", flexWrap: "wrap", gap: "10px", marginBottom: "20px" }}>
                    <button style={toolbarBtn} onClick={() => setOpenEdit(true)}>
                        ✏️ Edit
                    </button>
                    <button style={toolbarBtn}>💬 Comment</button>
                    <button style={toolbarBtn}>Assign</button>
                    <button style={toolbarBtn}>More ▾</button>

                    <div style={{ display: "flex", marginLeft: "auto", gap: "5px" }}>
                        <button style={workflowBtn}>To Do</button>
                        <button style={workflowBtn}>In Progress</button>
                        <button style={workflowBtn}>Done</button>
                        <button style={{ ...toolbarBtn, marginLeft: "10px" }}>Admin ▾</button>
                    </div>
                </div>

                {/* DETAILS AREA */}
                <div style={{ display: "flex", gap: "40px" }}>

                    {/* CENTER COLUMN */}
                    <div style={{ flex: 2 }}>
                        {/* DETAILS GRID */}
                        <div style={sectionBox}>
                            <h3 style={sectionTitle} onClick={() => setCollapsedDetails(!collapsedDetails)}>
                                <span style={{ transform: collapsedDetails ? "rotate(-90deg)" : "rotate(0deg)", transition: "transform 0.2s", display: "inline-block" }}>▼</span>
                                Details
                            </h3>
                            {!collapsedDetails && (
                                <div style={detailsGrid}>
                                    {/* Row 1 */}
                                    <div style={label}>Type:</div>
                                    <div style={value}>
                                        <span style={{
                                            background: "#36b37e", color: "white", padding: "2px 4px", borderRadius: "3px",
                                            fontSize: "10px", marginRight: "5px", fontWeight: "bold"
                                        }}>Story</span>
                                        Story
                                    </div>

                                    <div style={label}>Status:</div>
                                    <div style={value}>
                                        <span style={{
                                            background: "#42526e", color: "#fff", padding: "2px 6px", borderRadius: "3px",
                                            fontSize: "11px", fontWeight: "bold", textTransform: "uppercase"
                                        }}>
                                            {selectedStory.status.replace("_", " ")}
                                        </span>
                                        <span style={{ marginLeft: "5px", color: "#0052cc", fontSize: "12px", cursor: "pointer" }}>
                                            (View Workflow)
                                        </span>
                                    </div>

                                    {/* Row 2 */}
                                    <div style={label}>Priority:</div>
                                    <div style={value}>
                                        <span style={{ color: "#ff991f", fontWeight: "bold", marginRight: "5px" }}>↑</span>
                                        Medium
                                    </div>

                                    <div style={label}>Resolution:</div>
                                    <div style={value}>Unresolved</div>

                                    {/* Row 3 */}
                                    <div style={label}>Affects Version/s:</div>
                                    <div style={value}>None</div>

                                    <div style={label}>Fix Version/s:</div>
                                    <div style={{ ...value, color: "#0052cc" }}>
                                        {selectedStory.release_number || "None"}
                                    </div>

                                    {/* Row 4 */}
                                    <div style={label}>Component/s:</div>
                                    <div style={value}>Team 1</div>

                                    <div style={label}></div>
                                    <div style={value}></div>

                                    {/* Row 5 */}
                                    <div style={label}>Labels:</div>
                                    <div style={value}>
                                        <span style={tag}>automation</span>
                                    </div>

                                    <div style={label}></div>
                                    <div style={value}></div>

                                    {/* Row 6 */}
                                    <div style={label}>Epic Link:</div>
                                    <div style={value}>
                                        <span style={{ ...tag, background: "#0052cc", color: "white" }}>Implement Login Module</span>
                                    </div>

                                    <div style={label}></div>
                                    <div style={value}></div>

                                    {/* Row 7 */}
                                    <div style={label}>Story Points:</div>
                                    <div style={value}>3</div>
                                </div>
                            )}
                        </div>

                        {/* DESCRIPTION */}
                        <div style={sectionBox}>
                            <h3 style={sectionTitle} onClick={() => setCollapsedDescription(!collapsedDescription)}>
                                <span style={{ transform: collapsedDescription ? "rotate(-90deg)" : "rotate(0deg)", transition: "transform 0.2s", display: "inline-block" }}>▼</span>
                                Description
                            </h3>
                            {!collapsedDescription && (
                                <div style={{ fontSize: "14px", color: "#172b4d", lineHeight: "1.5", whiteSpace: "pre-wrap" }}>
                                    {selectedStory.description || "No description provided."}
                                </div>
                            )}
                        </div>

                        {/* ATTACHMENTS */}
                        <div style={sectionBox}>
                            <h3 style={sectionTitle}>Attachments</h3>
                            <div style={{ color: "#5e6c84", fontSize: "14px", fontStyle: "italic" }}>
                                {selectedStory.support_doc ? (
                                    <a href="#" style={{ color: "#0052cc" }}>{selectedStory.support_doc}</a>
                                ) : "No attachments"}
                            </div>
                        </div>
                    </div>

                    {/* RIGHT COLUMN (People, Dates) */}
                    <div style={{ flex: 1, minWidth: "250px" }}>
                        <div style={sectionBox}>
                            <h3 style={sectionTitle}>People</h3>
                            <div style={rightGrid}>
                                <div style={label}>Assignee:</div>
                                <div style={{ ...value, color: "#0052cc" }}>
                                    {selectedStory.assignee || "Unassigned"}
                                </div>

                                <div style={label}>Reporter:</div>
                                <div style={{ ...value, color: "#0052cc" }}>
                                    {selectedStory.reviewer || "admin"}
                                </div>
                            </div>
                        </div>

                        <div style={sectionBox}>
                            <h3 style={sectionTitle}>Dates</h3>
                            <div style={rightGrid}>
                                <div style={label}>Created:</div>
                                <div style={value}>Just now</div>

                                <div style={label}>Updated:</div>
                                <div style={value}>Just now</div>
                            </div>
                        </div>
                    </div>

                </div>
            </div>

            {/* EDIT MODAL */}
            {openEdit && (
                <StoryDetailsModal
                    story={selectedStory}
                    close={() => setOpenEdit(false)}
                    onSuccess={(updated) => {
                        refreshStories();
                        setOpenEdit(false);
                        setSelectedStory(updated);
                    }}
                />
            )}
        </div>
    );
}

// STYLES
const projectIcon = {
    width: "24px",
    height: "24px",
    background: "#6554c0", // Purple
    borderRadius: "3px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center"
};

const toolbarBtn = {
    background: "#f4f5f7",
    border: "none",
    padding: "6px 12px",
    borderRadius: "3px",
    color: "#42526e",
    fontWeight: "500",
    fontSize: "14px",
    cursor: "pointer",
    display: "flex",
    alignItems: "center",
    gap: "5px"
};

const workflowBtn = {
    background: "#fff",
    border: "1px solid #dfe1e6",
    padding: "6px 12px",
    color: "#42526e",
    fontSize: "14px",
    cursor: "pointer",
    fontWeight: "500"
};

const sectionBox = {
    marginBottom: "25px"
};

const sectionTitle = {
    fontSize: "12px",
    fontWeight: "bold",
    color: "#5e6c84",
    textTransform: "uppercase",
    marginBottom: "10px",
    display: "flex",
    alignItems: "center",
    gap: "5px",
    cursor: "pointer" // Implies collapse
};

const detailsGrid = {
    display: "grid",
    gridTemplateColumns: "120px 1fr 120px 1fr", // 4 cols for 2 sets of Label:Value
    gap: "10px 15px",
    fontSize: "14px"
};

const rightGrid = {
    display: "grid",
    gridTemplateColumns: "100px 1fr",
    gap: "10px",
    fontSize: "13px"
};

const label = {
    color: "#5e6c84",
    textAlign: "right",
    paddingRight: "10px"
};

const value = {
    color: "#172b4d",
    display: "flex",
    alignItems: "center"
};

const tag = {
    background: "#dfe1e6",
    color: "#42526e",
    padding: "2px 6px",
    borderRadius: "3px",
    fontSize: "12px",
    display: "inline-block"
};
