import React, { useState } from "react";

export default function Calendar({ stories = [] }) {
    const [currentDate, setCurrentDate] = useState(new Date());

    const getDaysInMonth = (year, month) => {
        return new Date(year, month + 1, 0).getDate();
    };

    const getFirstDayOfMonth = (year, month) => {
        return new Date(year, month, 1).getDay();
    };

    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();
    const daysInMonth = getDaysInMonth(year, month);
    const firstDay = getFirstDayOfMonth(year, month);

    const monthNames = ["January", "February", "March", "April", "May", "June",
        "July", "August", "September", "October", "November", "December"
    ];

    const prevMonth = () => {
        setCurrentDate(new Date(year, month - 1, 1));
    };

    const nextMonth = () => {
        setCurrentDate(new Date(year, month + 1, 1));
    };

    const today = new Date();
    const isToday = (day) => {
        return day === today.getDate() && month === today.getMonth() && year === today.getFullYear();
    };

    // Helper to find stories due on a specific day
    const getStoriesForDay = (day) => {
        return stories.filter(s => {
            if (!s.due_date) return false;
            const d = new Date(s.due_date);
            return d.getDate() === day && d.getMonth() === month && d.getFullYear() === year;
        });
    };

    const renderCalendarDays = () => {
        const days = [];
        // Empty slots for days before the 1st
        for (let i = 0; i < firstDay; i++) {
            days.push(<div key={`empty-${i}`} style={dayCellStyle}></div>);
        }

        // Days of the month
        for (let day = 1; day <= daysInMonth; day++) {
            const dayStories = getStoriesForDay(day);
            days.push(
                <div key={day} style={{ ...dayCellStyle, backgroundColor: isToday(day) ? "#e9f2ff" : "white" }}>
                    <div style={dayNumberStyle}>
                        <span style={isToday(day) ? todayBadgeStyle : {}}>{day}</span>
                    </div>
                    <div style={storiesContainerStyle}>
                        {dayStories.map(s => (
                            <div key={s.id} style={storyBadgeStyle} title={s.title}>
                                <span style={{ fontWeight: "600" }}>{s.story_code}</span> {s.title}
                            </div>
                        ))}
                    </div>
                </div>
            );
        }
        return days;
    };

    return (
        <div style={{ padding: "40px", height: "100%", boxSizing: "border-box", display: "flex", flexDirection: "column" }}>
            {/* Header */}
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "20px" }}>
                <h1 style={{ margin: 0, color: "#172b4d", fontSize: "24px" }}>
                    {monthNames[month]} {year}
                </h1>
                <div style={{ display: "flex", gap: "10px" }}>
                    <button onClick={prevMonth} style={navButtonStyle}>&lt;</button>
                    <button onClick={() => setCurrentDate(new Date())} style={todayButtonStyle}>Today</button>
                    <button onClick={nextMonth} style={navButtonStyle}>&gt;</button>
                </div>
            </div>

            {/* Calendar Grid */}
            <div style={calendarGridStyle}>
                {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map(day => (
                    <div key={day} style={headerCellStyle}>{day}</div>
                ))}
                {renderCalendarDays()}
            </div>
        </div>
    );
}

/* STYLES */
const calendarGridStyle = {
    display: "grid",
    gridTemplateColumns: "repeat(7, 1fr)",
    gridAutoRows: "minmax(120px, 1fr)", // fluid height
    gap: "1px",
    background: "#dfe1e6", // Border color via gap
    border: "1px solid #dfe1e6",
    borderRadius: "3px",
    flex: 1,
};

const headerCellStyle = {
    background: "#f4f5f7",
    padding: "10px",
    textAlign: "center",
    fontWeight: "600",
    color: "#6b778c",
    fontSize: "12px",
    textTransform: "uppercase",
    height: "auto",
    minHeight: "0" // Override minmax
};

const dayCellStyle = {
    background: "white",
    padding: "8px",
    display: "flex",
    flexDirection: "column",
    gap: "4px",
    overflow: "hidden"
};

const dayNumberStyle = {
    textAlign: "right",
    fontSize: "14px",
    color: "#172b4d",
    marginBottom: "4px"
};

const todayBadgeStyle = {
    background: "#0052cc",
    color: "white",
    borderRadius: "50%",
    width: "24px",
    height: "24px",
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: "12px"
};

const navButtonStyle = {
    background: "none",
    border: "1px solid #dfe1e6",
    borderRadius: "3px",
    padding: "6px 12px",
    cursor: "pointer",
    fontSize: "16px",
    color: "#42526e",
    ":hover": { background: "#ebecf0" }
};

const todayButtonStyle = {
    background: "none",
    border: "1px solid #dfe1e6",
    borderRadius: "3px",
    padding: "6px 12px",
    cursor: "pointer",
    fontSize: "14px",
    color: "#42526e",
    fontWeight: "500"
};

const storiesContainerStyle = {
    display: "flex",
    flexDirection: "column",
    gap: "4px",
    overflowY: "auto",
    flex: 1
};

const storyBadgeStyle = {
    background: "#deebff", // Jira blue light
    color: "#0052cc",     // Jira blue text
    padding: "4px 8px",
    borderRadius: "3px",
    fontSize: "11px",
    whiteSpace: "nowrap",
    overflow: "hidden",
    textOverflow: "ellipsis",
    cursor: "pointer",
    borderLeft: "3px solid #0052cc"
};
