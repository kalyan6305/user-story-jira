import React from "react";

export default function IssueRow({ story, onClick }) {
    const statusColors = {
        backlog: { bg: "#dfe1e6", color: "#42526e", label: "TO DO" },
        open: { bg: "#dfe1e6", color: "#42526e", label: "TO DO" },
        in_progress: { bg: "#deebff", color: "#0747a6", label: "IN PROGRESS" },
        test_or_review: { bg: "#deebff", color: "#0747a6", label: "IN PROGRESS" },
        complete: { bg: "#e3fcef", color: "#006644", label: "DONE" },
    };

    const statusStyle = statusColors[story.status] || statusColors.backlog;

    return (
        <div style={row} onClick={() => onClick && onClick(story)}>
            {/* LEFT: Icon + Key + Title */}
            <div style={{ display: "flex", alignItems: "center", gap: "12px", flex: 1, overflow: "hidden" }}>
                {/* Fake Type Icon */}
                <div style={iconBox}>
                    <div style={{ width: "8px", height: "10px", background: "white", borderRadius: "1px" }} />
                </div>

                <span style={{ color: "#5e6c84", fontSize: "12px", minWidth: "40px" }}>
                    {story.story_code}
                </span>

                <span style={{ color: "#172b4d", fontSize: "14px", fontWeight: "400", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                    {story.title}
                </span>
            </div>

            {/* RIGHT: Status + Meta */}
            <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                {/* Status Badge */}
                <div style={{
                    background: statusStyle.bg,
                    color: statusStyle.color,
                    ...badge
                }}>
                    {statusStyle.label}
                    <span style={{ marginLeft: "4px", fontSize: "8px" }}>▼</span>
                </div>

                {/* Estimate placeholder */}
                <div style={circleBadge}>
                    -
                </div>

                {/* Priority placeholder (yellow lines) */}
                <div style={priorityIcon}>
                    =
                </div>

                {/* Assignee Circle */}
                <div style={avatar}>
                    {story.assignee ? story.assignee[0].toUpperCase() : "?"}
                </div>
            </div>
        </div>
    );
}

const row = {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    padding: "6px 12px",
    background: "#fff",
    borderBottom: "1px solid #dfe1e6",
    borderLeft: "1px solid #dfe1e6",
    borderRight: "1px solid #dfe1e6",
    cursor: "pointer",
    transition: "background 0.1s",
    minHeight: "40px"
};

const iconBox = {
    width: "16px",
    height: "16px",
    background: "#36b37e",
    borderRadius: "3px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center"
};

const badge = {
    fontSize: "11px",
    fontWeight: "700",
    padding: "2px 6px",
    borderRadius: "3px",
    textTransform: "uppercase",
    display: "flex",
    alignItems: "center",
    cursor: "pointer"
};

const circleBadge = {
    width: "20px",
    height: "20px",
    borderRadius: "50%",
    background: "#f4f5f7",
    color: "#42526e",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: "12px"
};

const priorityIcon = {
    color: "#ff991f",
    fontWeight: "bold",
    fontSize: "14px"
};

const avatar = {
    width: "24px",
    height: "24px",
    borderRadius: "50%",
    background: "#ff991f", // Orange/Gold
    color: "#fff",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    fontSize: "12px",
    fontWeight: "bold",
};
