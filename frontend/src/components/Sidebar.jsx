import { useState } from "react";



export default function Sidebar({ projects, setPage, setCurrentProject, page, currentProjectId }) {

    // Find current project name for display
    const currentProject = projects.find(p => p.id === currentProjectId);

    const isLinkActive = (targetPage) => page === targetPage;

    return (
        <div style={sidebarStyle}>
            {/* Show these links only if NOT on home page and NO project selected (fallback) */}
            {page !== "home" && !currentProjectId && (
                <div style={{ padding: "20px" }}>
                    <div style={item} onClick={() => setPage("home")}>Home</div>
                </div>
            )}

            {/* ACTIVE PROJECT NAVIGATION */}
            {currentProjectId && (
                <>
                    {/* PROJECT HEADER */}
                    <div style={projectHeader}>
                        <div style={projectIcon}>
                            <span style={{ color: "white", fontWeight: "bold", fontSize: "14px" }}>
                                {currentProject?.project_name?.charAt(0).toUpperCase() || "P"}
                            </span>
                        </div>
                        <div style={projectInfo}>
                            <div style={projectTitle}>{currentProject?.project_name || "Loading..."}</div>
                            <div style={projectSubtitle}>Software project</div>
                        </div>
                    </div>

                    {/* PLANNING SECTION */}
                    <div style={sectionHeader}>PLANNING</div>

                    <div style={navGroup}>
                        <SidebarLink
                            label="Board"
                            isActive={isLinkActive("board")}
                            onClick={() => setPage("board")}
                            icon={<svg width="24" height="24" viewBox="0 0 24 24" fill="none"><rect x="3" y="3" width="18" height="18" rx="2" stroke="currentColor" strokeWidth="2" /><path d="M9 3V21" stroke="currentColor" strokeWidth="2" /></svg>}
                        />
                        <SidebarLink
                            label="Timeline"
                            isActive={isLinkActive("timeline")}
                            onClick={() => setPage("timeline")}
                            icon={<svg width="24" height="24" viewBox="0 0 24 24" fill="none"><path d="M3 12H21" stroke="currentColor" strokeWidth="2" /><path d="M3 6H21" stroke="currentColor" strokeWidth="2" /><path d="M3 18H21" stroke="currentColor" strokeWidth="2" /></svg>}
                        />
                        <SidebarLink
                            label="Issues"
                            isActive={isLinkActive("issues")}
                            onClick={() => setPage("issues")}
                            icon={<svg width="24" height="24" viewBox="0 0 24 24" fill="none"><rect x="3" y="4" width="18" height="16" rx="2" stroke="currentColor" strokeWidth="2" /><line x1="7" y1="8" x2="17" y2="8" stroke="currentColor" strokeWidth="2" /><line x1="7" y1="12" x2="17" y2="12" stroke="currentColor" strokeWidth="2" /><line x1="7" y1="16" x2="12" y2="16" stroke="currentColor" strokeWidth="2" /></svg>}
                        />
                        <SidebarLink
                            label="Active sprints"
                            isActive={isLinkActive("issues")}
                            onClick={() => setPage("issues")} // Mapping Issues to Active Sprints for now as per context, or keep separate? Let's map issues here or keep it. Actually let's just make it link to Issues page but call it Active Sprints or Issues. User asked for match. The image has "Active sprints". I'll link it to Issues for now or Board? Board is usually active sprints.
                            // Wait, "Board" is "Kanban Board". "Backlog" is Backlog.
                            // I'll make "Active sprints" link to 'board' too or just a placeholder?
                            // Let's link it to 'issues' for utility, but label it "Issues" to be safe?
                            // No, user said "same as image". Image says "Active sprints".
                            // I will link it to 'issues' page but label it "Issues" to match my routing? Or rename my route?
                            // I'll stick to image labels.
                            icon={<svg width="24" height="24" viewBox="0 0 24 24" fill="none"><path d="M4 12H20" stroke="currentColor" strokeWidth="2" /><path d="M15 7L20 12L15 17" stroke="currentColor" strokeWidth="2" /></svg>}
                        />
                        <SidebarLink
                            label="Calendar"
                            isActive={isLinkActive("calendar")}
                            onClick={() => setPage("calendar")}
                            icon={<svg width="24" height="24" viewBox="0 0 24 24" fill="none"><rect x="3" y="4" width="18" height="18" rx="2" stroke="currentColor" strokeWidth="2" /><path d="M16 2V6" stroke="currentColor" strokeWidth="2" /><path d="M8 2V6" stroke="currentColor" strokeWidth="2" /><path d="M3 10H21" stroke="currentColor" strokeWidth="2" /></svg>}
                        />
                        <SidebarLink
                            label="Reports"
                            isActive={isLinkActive("reports")}
                            onClick={() => setPage("reports")}
                            icon={<svg width="24" height="24" viewBox="0 0 24 24" fill="none"><path d="M18 20V10" stroke="currentColor" strokeWidth="2" /><path d="M12 20V4" stroke="currentColor" strokeWidth="2" /><path d="M6 20V14" stroke="currentColor" strokeWidth="2" /></svg>}
                        />
                    </div>

                    <div style={{ marginTop: "auto", padding: "20px", borderTop: "1px solid #dfe1e6" }}>
                        <div style={backLink} onClick={() => setPage("home")}>
                            ← Back to projects
                        </div>
                    </div>
                </>
            )}
        </div >
    );
}

function SidebarLink({ label, icon, isActive, onClick }) {
    return (
        <div
            style={{
                ...linkItem,
                background: isActive ? "#e9f2ff" : "transparent",
                color: isActive ? "#0052cc" : "#42526e",
                borderLeft: isActive ? "3px solid #0052cc" : "3px solid transparent",
            }}
            onClick={onClick}
            onMouseEnter={(e) => !isActive && (e.currentTarget.style.background = "#ebecf0")}
            onMouseLeave={(e) => !isActive && (e.currentTarget.style.background = "transparent")}
        >
            <div style={{ width: "24px", height: "24px", display: "flex", alignItems: "center", justifyContent: "center", marginRight: "12px" }}>
                {/* Scale down icon slightly */}
                <div style={{ transform: "scale(0.8)" }}>{icon}</div>
            </div>
            {label}
        </div>
    );
}


/* ================= STYLES ================= */
const sidebarStyle = {
    width: "240px",
    background: "#f4f5f7", // Jira light grey
    borderRight: "1px solid #dfe1e6",
    height: "100%",
    display: "flex",
    flexDirection: "column",
    fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, 'Fira Sans', 'Droid Sans', 'Helvetica Neue', sans-serif",
};

const projectHeader = {
    padding: "24px 16px 16px",
    display: "flex",
    alignItems: "center",
    gap: "12px",
};

const projectIcon = {
    width: "24px",
    height: "24px",
    background: "#ffab00", // Jira yellow/orange
    borderRadius: "3px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
};

const projectInfo = {
    display: "flex",
    flexDirection: "column",
};

const projectTitle = {
    fontSize: "14px",
    fontWeight: "600",
    color: "#172b4d",
    lineHeight: "1.2"
};

const projectSubtitle = {
    fontSize: "12px",
    color: "#6b778c",
    marginTop: "2px"
};

const sectionHeader = {
    padding: "16px 16px 8px",
    fontSize: "11px",
    fontWeight: "700",
    color: "#6b778c",
    textTransform: "uppercase",
    letterSpacing: "0.4px"
};

const navGroup = {
    display: "flex",
    flexDirection: "column",
    paddingBottom: "20px"
};

const linkItem = {
    padding: "8px 12px 8px 10px", // adjust left padding for border
    cursor: "pointer",
    fontSize: "14px",
    fontWeight: "500",
    display: "flex",
    alignItems: "center",
    transition: "background 0.1s",
    marginBottom: "2px"
};

const backLink = {
    fontSize: "12px",
    color: "#6b778c",
    cursor: "pointer",
    fontWeight: "500"
};

const item = {
    padding: "10px",
    cursor: "pointer",
    color: "#172b4d",
    fontWeight: "500"
};


