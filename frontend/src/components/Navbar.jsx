import { useState } from "react";
import ProjectModal from "./ProjectModal";
import UserStoryModal from "./UserStoryModal";

export default function Navbar({ user, setUser, refreshProjects, setStories, stories = [], projects = [], navigateToStory, currentProjectId, assigneeFilter, setAssigneeFilter, setPage }) {
    const [openProject, setOpenProject] = useState(false);
    const [openStory, setOpenStory] = useState(false);
    const [showProjectsDropdown, setShowProjectsDropdown] = useState(false);
    const [showYourWorkDropdown, setShowYourWorkDropdown] = useState(false);
    const [showFiltersDropdown, setShowFiltersDropdown] = useState(false);
    const [showProfileDropdown, setShowProfileDropdown] = useState(false);

    // Search State
    const [searchQuery, setSearchQuery] = useState("");
    const [suggestions, setSuggestions] = useState([]);

    // Extract unique assignees from stories based on current project
    const relevantStories = currentProjectId
        ? stories.filter(s => s.project_id === Number(currentProjectId))
        : stories;
    const availableAssignees = [...new Set(relevantStories.map(s => s.assignee))].filter(Boolean);

    const handleSearch = (e) => {
        const query = e.target.value;
        setSearchQuery(query);

        if (query.length > 0) {
            const filtered = stories.filter(s =>
                (s.story_code && s.story_code.toLowerCase().includes(query.toLowerCase())) ||
                (s.title && s.title.toLowerCase().includes(query.toLowerCase()))
            );
            setSuggestions(filtered.slice(0, 5)); // Limit to 5 suggestions
        } else {
            setSuggestions([]);
        }
    };

    const handleLogout = () => {
        localStorage.removeItem("user");
        localStorage.removeItem("token");
        setUser(null);
        setPage("login");
    };

    return (
        <>
            {/* ===== NAVBAR ===== */}
            <nav style={navbarStyle}>
                {/* LEFT SECTION */}
                <div style={leftSection}>
                    {/* LOGO */}
                    <div style={logoContainer} onClick={() => window.location.href = "/"}>
                        <div style={logoIcon}>
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path fillRule="evenodd" clipRule="evenodd" d="M11.2 4H4V13.8C4 16.7823 6.41766 19.2 9.4 19.2C10.3941 19.2 11.2 18.3941 11.2 17.4V4ZM19.2 4H12V11.2H19.2V4ZM19.2 12H12V17.4C12 18.3941 12.8059 19.2 13.8 19.2C16.7823 19.2 19.2 16.7823 19.2 13.8V12Z" fill="#0052CC" />
                            </svg>
                        </div>
                        <span style={logoText}>Jira Software</span>
                    </div>

                    {/* LINKS */}
                    <div style={navLinks}>
                        {/* YOUR WORK DROPDOWN */}
                        <div
                            style={navItem}
                            onClick={() => setShowYourWorkDropdown(!showYourWorkDropdown)}
                            onBlur={() => setTimeout(() => setShowYourWorkDropdown(false), 200)}
                            tabIndex={0}
                        >
                            Your work <ChevronDown />

                            {showYourWorkDropdown && (
                                <div style={dropdownMenu}>
                                    <div style={dropdownHeader}>Assigned to me</div>
                                    {stories.filter(s => s.assignee === user?.full_name).length > 0 ? (
                                        stories.filter(s => s.assignee === user?.full_name).slice(0, 5).map(story => (
                                            <div
                                                key={story.id}
                                                style={dropdownItem}
                                                onClick={(e) => {
                                                    e.stopPropagation();
                                                    navigateToStory(story);
                                                }}
                                            >
                                                <div style={{ ...projectIconSmall, background: "#0052cc", fontSize: "10px", width: "20px", height: "20px" }}>
                                                    {story.story_code ? story.story_code.split("-")[0].charAt(0) : "S"}
                                                </div>
                                                <div style={projectInfoDropdown}>
                                                    <div style={{ ...projectNameDropdown, fontSize: "13px" }}>{story.title}</div>
                                                    <div style={{ fontSize: "11px", color: "#6b778c" }}>
                                                        {story.story_code || `STORY-${story.id}`} • {story.status}
                                                    </div>
                                                </div>
                                            </div>
                                        ))
                                    ) : (
                                        <div style={{ padding: "10px", color: "#6b778c", fontSize: "14px" }}>No issues assigned to you</div>
                                    )}
                                    <div style={dropdownDivider}></div>
                                    <div style={dropdownFooter} onClick={() => {
                                        setAssigneeFilter(user?.full_name);
                                        setPage("issues");
                                    }}>Go to your work page</div>
                                </div>
                            )}
                        </div>

                        {/* PROJECTS DROPDOWN */}
                        <div
                            style={navItem}
                            onClick={() => setShowProjectsDropdown(!showProjectsDropdown)}
                            onBlur={() => setTimeout(() => setShowProjectsDropdown(false), 200)} // Delay to allow click
                            tabIndex={0}
                        >
                            Projects <ChevronDown />

                            {showProjectsDropdown && (
                                <div style={dropdownMenu}>
                                    <div style={dropdownHeader}>Recent Projects</div>
                                    {projects.length > 0 ? (
                                        projects.map(p => (
                                            <div
                                                key={p.id}
                                                style={dropdownItem}
                                                onClick={(e) => {
                                                    e.stopPropagation(); // Prevent closing immediately
                                                    window.location.href = `/?page=dashboard&projectId=${p.id}`;
                                                }}
                                            >
                                                <div style={projectIconSmall}>{p.project_name.charAt(0).toUpperCase()}</div>
                                                <div style={projectInfoDropdown}>
                                                    <div style={projectNameDropdown}>{p.project_name}</div>
                                                    <div style={projectTypeDropdown}>Software project</div>
                                                </div>
                                            </div>
                                        ))
                                    ) : (
                                        <div style={{ padding: "10px", color: "#6b778c", fontSize: "14px" }}>No projects found</div>
                                    )}
                                    <div style={dropdownDivider}></div>
                                    <div style={dropdownFooter} onClick={() => window.location.href = "/"}>View all projects</div>
                                    {user && user.role === "admin" && (
                                        <div style={dropdownFooter} onClick={() => setOpenProject(true)}>Create project</div>
                                    )}
                                </div>
                            )}
                        </div>

                        {/* FILTERS DROPDOWN */}
                        <div
                            style={{ ...navItem, backgroundColor: assigneeFilter ? "#e9f2ff" : "transparent", color: assigneeFilter ? "#0052cc" : "#42526e" }}
                            onClick={() => setShowFiltersDropdown(!showFiltersDropdown)}
                            onBlur={() => setTimeout(() => setShowFiltersDropdown(false), 200)}
                            tabIndex={0}
                        >
                            Filters {assigneeFilter && <span style={{ marginLeft: "4px", fontSize: "11px", background: "#0052cc", color: "white", padding: "0 6px", borderRadius: "10px" }}>1</span>} <ChevronDown />

                            {showFiltersDropdown && (
                                <div style={dropdownMenu}>
                                    <div style={dropdownHeader}>Assignee</div>
                                    {availableAssignees.length > 0 ? (
                                        availableAssignees.map(assignee => (
                                            <div
                                                key={assignee}
                                                style={{ ...dropdownItem, backgroundColor: assigneeFilter === assignee ? "#ebecf0" : "transparent" }}
                                                onClick={(e) => {
                                                    e.stopPropagation();
                                                    // Toggle filter: if same selected, clear it.
                                                    if (assigneeFilter === assignee) {
                                                        setAssigneeFilter(null);
                                                    } else {
                                                        setAssigneeFilter(assignee);
                                                    }
                                                    setShowFiltersDropdown(false);
                                                }}
                                            >
                                                <div style={userAvatar}>{assignee.charAt(0).toUpperCase()}</div>
                                                <div style={{ fontSize: "14px", color: "#172b4d", fontWeight: assigneeFilter === assignee ? "600" : "400" }}>
                                                    {assignee}
                                                </div>
                                                {assigneeFilter === assignee && <span style={{ marginLeft: "auto", color: "#0052cc" }}>✓</span>}
                                            </div>
                                        ))
                                    ) : (
                                        <div style={{ padding: "10px", color: "#6b778c", fontSize: "14px" }}>No assignees found</div>
                                    )}
                                    {assigneeFilter && (
                                        <>
                                            <div style={dropdownDivider}></div>
                                            <div style={dropdownFooter} onClick={(e) => {
                                                e.stopPropagation();
                                                setAssigneeFilter(null);
                                                setShowFiltersDropdown(false);
                                            }}>Clear all filters</div>
                                        </>
                                    )}
                                </div>
                            )}
                        </div>

                        <div style={navItem} onClick={() => setPage("dashboard")}>
                            Dashboards
                        </div>
                    </div>

                    {/* CREATE BUTTON */}
                    <button style={createBtn} onClick={() => setOpenStory(true)}>
                        Create
                    </button>
                </div>

                {/* RIGHT SECTION (SEARCH + PROFILE) */}
                <div style={rightSection}>
                    <div style={searchContainer}>
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#6b778c" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={searchIcon}>
                            <circle cx="11" cy="11" r="8"></circle>
                            <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
                        </svg>
                        <input
                            placeholder="Search"
                            value={searchQuery}
                            onChange={handleSearch}
                            style={searchInput}
                        />

                        {/* SEARCH SUGGESTIONS DROPDOWN */}
                        {suggestions.length > 0 && searchQuery && (
                            <div style={suggestionsDropdown}>
                                {suggestions.map(s => (
                                    <div
                                        key={s.id}
                                        style={suggestionItem}
                                        onClick={() => {
                                            navigateToStory(s);
                                            setSearchQuery("");
                                            setSuggestions([]);
                                        }}
                                        onMouseEnter={(e) => e.currentTarget.style.background = "#ebecf0"}
                                        onMouseLeave={(e) => e.currentTarget.style.background = "white"}
                                    >
                                        <span style={{ fontWeight: "bold", marginRight: "8px", color: "#0052cc", fontSize: "12px" }}>
                                            {s.story_code}
                                        </span>
                                        <span style={{ whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                                            {s.title}
                                        </span>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>

                    {/* PROFILE DROPDOWN */}
                    <div
                        style={{ marginLeft: "20px", position: "relative", cursor: "pointer" }}
                        onClick={() => setShowProfileDropdown(!showProfileDropdown)}
                        onBlur={() => setTimeout(() => setShowProfileDropdown(false), 200)}
                        tabIndex={0}
                    >
                        <div style={profileAvatar}>
                            {user && user.full_name ? user.full_name.charAt(0).toUpperCase() : "U"}
                        </div>

                        {showProfileDropdown && (
                            <div style={{ ...dropdownMenu, width: "160px", right: 0, left: "auto" }}>
                                <div style={dropdownHeader}>Account</div>
                                <div style={dropdownItem}>
                                    <div style={{ fontSize: "12px", color: "#42526e" }}>
                                        {user ? user.email : ""}
                                    </div>
                                </div>
                                <div style={dropdownDivider}></div>
                                <div style={{ ...dropdownItem, color: "#de350b" }} onClick={handleLogout}>
                                    Log Out
                                </div>
                            </div>
                        )}
                    </div>

                </div>
            </nav>

            {/* ===== PROJECT MODAL ===== */}
            {openProject && (
                <ProjectModal
                    close={() => setOpenProject(false)}
                    refresh={refreshProjects}
                />
            )}

            {/* ===== USER STORY MODAL ===== */}
            {openStory && (
                <UserStoryModal
                    close={() => setOpenStory(false)}
                    setStories={setStories}
                    currentProjectId={currentProjectId}
                />
            )}
        </>
    );
}

/* ================= STYLES ================= */
const navbarStyle = {
    height: "56px",
    background: "white",
    borderBottom: "1px solid #dfe1e6",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    padding: "0 20px",
    fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, 'Fira Sans', 'Droid Sans', 'Helvetica Neue', sans-serif",
    zIndex: 100,
    position: "relative"
};

const leftSection = {
    display: "flex",
    alignItems: "center",
    gap: "20px",
};

const logoContainer = {
    display: "flex",
    alignItems: "center",
    gap: "8px",
    cursor: "pointer",
};

const logoIcon = {
    display: "flex",
    alignItems: "center",
    color: "#0052cc"
};

const logoText = {
    fontSize: "20px",
    fontWeight: "bold",
    color: "#0c2b5e",
    letterSpacing: "-0.5px",
    display: "flex",
    alignItems: "center",
    gap: "4px"
};

const navLinks = {
    display: "flex",
    gap: "4px", // Gap between nav items
};

const navItem = {
    color: "#42526e",
    fontSize: "14px",
    fontWeight: "500",
    padding: "6px 12px",
    borderRadius: "3px",
    cursor: "pointer",
    display: "flex",
    alignItems: "center",
    gap: "4px",
    transition: "background 0.1s",
    position: "relative", // For dropdown positioning
    ":hover": { backgroundColor: "#ebecf0" }
};

// Simple Chevron SVG
const ChevronDown = () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" style={chevronIcon}>
        <path d="M6 9L12 15L18 9" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
);

const chevronIcon = {
    width: "16px",
    height: "16px",
    marginTop: "2px",
    display: "block"
};

const dropdownMenu = {
    position: "absolute",
    top: "calc(100% + 4px)",
    left: "0",
    minWidth: "200px",
    background: "white",
    boxShadow: "0 4px 8px -2px rgba(9, 30, 66, 0.25), 0 0 1px rgba(9, 30, 66, 0.31)",
    borderRadius: "3px",
    padding: "4px 0",
    zIndex: 1000,
    cursor: "default",
    border: "1px solid #dfe1e6"
};

const dropdownHeader = {
    fontSize: "11px",
    fontWeight: "700",
    color: "#6b778c",
    padding: "8px 16px 4px",
    textTransform: "uppercase",
    marginBottom: "4px"
};

const dropdownItem = {
    display: "flex",
    alignItems: "center",
    padding: "8px 16px",
    cursor: "pointer",
    transition: "background 0.1s",
    gap: "12px",
    color: "#172b4d",
    fontSize: "14px",
    ":hover": { backgroundColor: "#ebecf0" }
};

const projectIconSmall = {
    width: "24px",
    height: "24px",
    background: "#ffab00",
    borderRadius: "3px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    color: "white",
    fontWeight: "bold",
    fontSize: "12px"
};

const projectInfoDropdown = {
    display: "flex",
    flexDirection: "column"
};

const projectNameDropdown = {
    fontSize: "14px",
    fontWeight: "500",
    color: "#172b4d"
};

const projectTypeDropdown = {
    fontSize: "12px",
    color: "#6b778c"
};

const dropdownDivider = {
    height: "1px",
    background: "#ebecf0",
    margin: "4px 0"
};

const dropdownFooter = {
    padding: "8px 16px",
    cursor: "pointer",
    color: "#172b4d",
    fontSize: "14px",
    fontWeight: "500",
    ":hover": { backgroundColor: "#ebecf0" }
};

const userAvatar = {
    width: "24px",
    height: "24px",
    background: "#0052cc",
    borderRadius: "50%",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    color: "white",
    fontSize: "11px",
    fontWeight: "bold"
};

const createBtn = {
    background: "#0052cc",
    color: "white",
    border: "none",
    padding: "6px 12px",
    borderRadius: "3px",
    fontWeight: "500",
    fontSize: "14px",
    cursor: "pointer",
    marginLeft: "10px",
};

const rightSection = {
    display: "flex",
    alignItems: "center",
};

const searchContainer = {
    position: "relative",
    display: "flex",
    alignItems: "center",
};

const searchInput = {
    width: "200px",
    padding: "6px 6px 6px 32px",
    borderRadius: "4px",
    border: "2px solid #dfe1e6",
    fontSize: "14px",
    outline: "none",
    color: "#172b4d",
    background: "#FAFBFC",
    transition: "background 0.1s, border-color 0.1s",
};

const searchIcon = {
    position: "absolute",
    left: "8px",
    top: "50%",
    transform: "translateY(-50%)",
    pointerEvents: "none",
};

const suggestionsDropdown = {
    position: "absolute",
    top: "36px",
    left: "0",
    width: "100%",
    background: "white",
    boxShadow: "0 4px 8px rgba(0,0,0,0.1)",
    borderRadius: "4px",
    zIndex: 1000,
    overflow: "hidden",
    border: "1px solid #dfe1e6"
};

const suggestionItem = {
    padding: "8px 12px",
    borderBottom: "1px solid #ebecf0",
    cursor: "pointer",
    color: "#172b4d",
    fontSize: "14px",
    display: "flex",
    alignItems: "center"
};

const profileAvatar = {
    width: "32px",
    height: "32px",
    background: "#0052cc",
    borderRadius: "50%",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    color: "white",
    fontSize: "14px",
    fontWeight: "bold",
    border: "2px solid white",
    boxShadow: "0 0 0 2px #dfe1e6"
};
