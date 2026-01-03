import React, { useState } from 'react';

export default function Reports({ stories = [] }) {
    const [currentView, setCurrentView] = useState("browser"); // "browser" | "pie-status" | "pie-assignee"
    const [selectedReport, setSelectedReport] = useState(null);

    // Calculate Data
    const getCounts = (key) => {
        return stories.reduce((acc, story) => {
            const val = story[key] || "Unassigned";
            acc[val] = (acc[val] || 0) + 1;
            return acc;
        }, {});
    };

    const renderBrowser = () => (
        <div style={browserContainer}>
            <div style={header}>
                <h1 style={pageTitle}>Reports</h1>
                <p style={pageSubtitle}>Overview of your project's progress and statistics.</p>
            </div>

            <div style={sectionTitle}>AGILE REPORTS</div>
            <div style={grid}>
                <ReportCard
                    title="Burndown Chart"
                    desc="Track the total work remaining and project the likelihood of achieving the sprint goal."
                    icon={<ChartIcon type="line" />}
                    onClick={() => setCurrentView("burndown")}
                />
                <ReportCard
                    title="Sprint Report"
                    desc="Understand the work completed or pushed back to the backlog in each sprint."
                    icon={<ChartIcon type="bar" />}
                    onClick={() => setCurrentView("sprint-report")}
                />
            </div>

            <div style={sectionTitle}>ISSUE ANALYSIS</div>
            <div style={grid}>
                <ReportCard
                    title="Pie Chart Report (Status)"
                    desc="Shows issue distribution by status for a project or filter."
                    icon={<ChartIcon type="pie" />}
                    onClick={() => { setSelectedReport("Status"); setCurrentView("pie-status"); }}
                />
                <ReportCard
                    title="Pie Chart Report (Assignee)"
                    desc="Shows issue distribution by assignee for a project or filter."
                    icon={<ChartIcon type="pie" />}
                    onClick={() => { setSelectedReport("Assignee"); setCurrentView("pie-assignee"); }}
                />
            </div>
        </div>
    );

    const renderReportView = (type) => {
        const dataKey = type === "Status" ? "status" : "assignee";
        const counts = getCounts(dataKey);
        const total = stories.length;

        // Prepare data for Pie Chart
        const data = Object.keys(counts).map((key, index) => ({
            label: key,
            value: counts[key],
            color: COLORS[index % COLORS.length]
        }));

        return (
            <div style={reportContainer}>
                <div style={breadcrumb}>
                    <span style={breadcrumbLink} onClick={() => setCurrentView("browser")}>Reports</span>
                    <span style={breadcrumbSeparator}>/</span>
                    <span style={breadcrumbCurrent}>{type} Report</span>
                </div>

                <h2 style={reportHeader}>Pie Chart Report: {type}</h2>

                <div style={reportContent}>
                    {/* Chart Area */}
                    <div style={chartArea}>
                        <PieChart data={data} size={300} />
                    </div>

                    {/* Data Table */}
                    <div style={tableArea}>
                        <table style={table}>
                            <thead>
                                <tr>
                                    <th style={{ ...th, width: "50%" }}>{type}</th>
                                    <th style={{ ...th, width: "25%" }}>Issues</th>
                                    <th style={{ ...th, width: "25%" }}>Percentage</th>
                                </tr>
                            </thead>
                            <tbody>
                                {data.map(item => (
                                    <tr key={item.label} style={tr}>
                                        <td style={{ ...td, display: "flex", alignItems: "center", gap: "10px", borderBottom: 0 }}>
                                            <span style={{ ...colorDot, background: item.color }}></span>
                                            {item.label}
                                        </td>
                                        <td style={td}>{item.value}</td>
                                        <td style={td}>{Math.round((item.value / total) * 100)}%</td>
                                    </tr>
                                ))}
                                <tr style={trTotal}>
                                    <td style={tdTotal}>Total</td>
                                    <td style={tdTotal}>{total}</td>
                                    <td style={tdTotal}>100%</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        );
    };

    const renderBurndown = () => {
        // Mock data for visual demonstration since we don't have historical sprint data yet
        const dataPoints = [
            { day: 1, ideal: 30, actual: 30 },
            { day: 2, ideal: 25, actual: 28 },
            { day: 3, ideal: 20, actual: 25 },
            { day: 4, ideal: 15, actual: 20 },
            { day: 5, ideal: 10, actual: 12 },
            { day: 6, ideal: 5, actual: 8 },
            { day: 7, ideal: 0, actual: 5 }
        ];

        return (
            <div style={reportContainer}>
                <div style={breadcrumb}>
                    <span style={breadcrumbLink} onClick={() => setCurrentView("browser")}>Reports</span>
                    <span style={breadcrumbSeparator}>/</span>
                    <span style={breadcrumbCurrent}>Burndown Chart</span>
                </div>

                <h2 style={reportHeader}>Burndown Chart</h2>

                <div style={card}>
                    <div style={{ height: "300px", position: "relative", padding: "20px 0" }}>
                        {/* Simple SVG Line Chart */}
                        <svg viewBox="0 0 100 100" preserveAspectRatio="none" style={{ width: "100%", height: "100%", overflow: "visible" }}>
                            {/* Grid Lines */}
                            <line x1="0" y1="0" x2="100" y2="0" stroke="#ebecf0" strokeWidth="0.5" />
                            <line x1="0" y1="25" x2="100" y2="25" stroke="#ebecf0" strokeWidth="0.5" />
                            <line x1="0" y1="50" x2="100" y2="50" stroke="#ebecf0" strokeWidth="0.5" />
                            <line x1="0" y1="75" x2="100" y2="75" stroke="#ebecf0" strokeWidth="0.5" />
                            <line x1="0" y1="100" x2="100" y2="100" stroke="#dfe1e6" strokeWidth="1" />

                            {/* Ideal Line (Grey) */}
                            <polyline
                                points="0,0 100,100"
                                fill="none"
                                stroke="#dfe1e6"
                                strokeWidth="1"
                                strokeDasharray="2"
                            />

                            {/* Actual Line (Red/Blue) */}
                            <polyline
                                points="0,0 16,7 33,17 50,33 66,60 83,73 100,83"
                                fill="none"
                                stroke="#de350b"
                                strokeWidth="1.5"
                            />

                            {/* Points */}
                            <circle cx="0" cy="0" r="1.5" fill="#de350b" />
                            <circle cx="16" cy="7" r="1.5" fill="#de350b" />
                            <circle cx="33" cy="17" r="1.5" fill="#de350b" />
                            <circle cx="50" cy="33" r="1.5" fill="#de350b" />
                            <circle cx="66" cy="60" r="1.5" fill="#de350b" />
                            <circle cx="83" cy="73" r="1.5" fill="#de350b" />
                            <circle cx="100" cy="83" r="1.5" fill="#de350b" />
                        </svg>

                        {/* Axis Labels */}
                        <div style={{ position: "absolute", bottom: "-25px", left: 0, fontSize: "11px", color: "#6b778c" }}>Day 1</div>
                        <div style={{ position: "absolute", bottom: "-25px", right: 0, fontSize: "11px", color: "#6b778c" }}>Day 7</div>
                        <div style={{ position: "absolute", top: "0", left: "-25px", fontSize: "11px", color: "#6b778c" }}>30pts</div>
                        <div style={{ position: "absolute", bottom: "0", left: "-25px", fontSize: "11px", color: "#6b778c" }}>0pts</div>
                    </div>

                    <div style={{ marginTop: "20px", display: "flex", gap: "20px", fontSize: "12px", justifyContent: "center" }}>
                        <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                            <div style={{ width: 12, height: 2, background: "#dfe1e6" }}></div>
                            <span style={{ color: "#6b778c" }}>Guideline</span>
                        </div>
                        <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                            <div style={{ width: 12, height: 2, background: "#de350b" }}></div>
                            <span style={{ color: "#6b778c" }}>Remaining Values</span>
                        </div>
                    </div>
                </div>

                <p style={{ marginTop: "20px", fontSize: "14px", color: "#172b4d", lineHeight: "1.5" }}>
                    <b>Sprint 1</b> is currently active. The team has completed 17% of the committed work.
                </p>
            </div>
        );
    };

    const renderSprintReport = () => {
        const completedStories = stories.filter(s => s.status === "Done");
        const incompleteStories = stories.filter(s => s.status !== "Done");

        return (
            <div style={reportContainer}>
                <div style={breadcrumb}>
                    <span style={breadcrumbLink} onClick={() => setCurrentView("browser")}>Reports</span>
                    <span style={breadcrumbSeparator}>/</span>
                    <span style={breadcrumbCurrent}>Sprint Report</span>
                </div>

                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: "30px" }}>
                    <div>
                        <h2 style={{ ...reportHeader, marginBottom: "8px" }}>Sprint Report</h2>
                        <div style={pageSubtitle}>Sprint 1</div>
                    </div>
                    <div style={{ fontSize: "24px", fontWeight: "bold", color: "#172b4d" }}>
                        {completedStories.length} <span style={{ fontSize: "14px", color: "#6b778c", fontWeight: "normal" }}>issues completed</span>
                    </div>
                </div>

                <div style={{ marginBottom: "40px" }}>
                    <h3 style={{ fontSize: "14px", fontWeight: "600", color: "#172b4d", marginBottom: "12px" }}>Completed Issues</h3>
                    <div style={issueTable}>
                        {completedStories.length > 0 ? completedStories.map(s => (
                            <div key={s.id} style={issueRow}>
                                <div style={{ flex: 1, display: "flex", gap: "10px", alignItems: "center" }}>
                                    <span style={{ color: "#0052cc", fontWeight: "500", fontSize: "12px" }}>{s.story_code || `STORY-${s.id}`}</span>
                                    <span style={{ color: "#172b4d", fontSize: "14px", fontWeight: "500" }}>{s.title}</span>
                                </div>
                                <div style={{ width: "120px", fontSize: "12px", color: "#42526e" }}>{s.assignee || "Unassigned"}</div>
                                <div style={{ width: "80px", color: "#36b37e", fontWeight: "600", fontSize: "11px", textTransform: "uppercase" }}>DONE</div>
                            </div>
                        )) : (
                            <div style={{ padding: "20px", color: "#6b778c", fontStyle: "italic", textAlign: "center", border: "1px dashed #dfe1e6" }}>No completed issues yet.</div>
                        )}
                    </div>
                </div>

                <div>
                    <h3 style={{ fontSize: "14px", fontWeight: "600", color: "#172b4d", marginBottom: "12px" }}>Issues Not Completed</h3>
                    <div style={issueTable}>
                        {incompleteStories.length > 0 ? incompleteStories.map(s => (
                            <div key={s.id} style={issueRow}>
                                <div style={{ flex: 1, display: "flex", gap: "10px", alignItems: "center" }}>
                                    <span style={{ color: "#0052cc", fontWeight: "500", fontSize: "12px" }}>{s.story_code || `STORY-${s.id}`}</span>
                                    <span style={{ color: "#172b4d", fontSize: "14px", fontWeight: "500" }}>{s.title}</span>
                                </div>
                                <div style={{ width: "120px", fontSize: "12px", color: "#42526e" }}>{s.assignee || "Unassigned"}</div>
                                <div style={{ width: "80px", color: "#0052cc", fontWeight: "600", fontSize: "11px", textTransform: "uppercase" }}>{s.status || "TO DO"}</div>
                            </div>
                        )) : (
                            <div style={{ padding: "20px", color: "#6b778c", fontStyle: "italic", textAlign: "center", border: "1px dashed #dfe1e6" }}>All issues completed!</div>
                        )}
                    </div>
                </div>
            </div>
        );
    };

    return (
        <div style={pageWrapper}>
            {currentView === "browser" && renderBrowser()}
            {currentView === "pie-status" && renderReportView("Status")}
            {currentView === "pie-assignee" && renderReportView("Assignee")}
            {currentView === "burndown" && renderBurndown()}
            {currentView === "sprint-report" && renderSprintReport()}
        </div>
    );
}

// ... (Sub-components & Helpers remain mostly the same, add styles for new tables)

const issueTable = {
    border: "1px solid #dfe1e6",
    borderRadius: "3px",
    background: "white"
};

const issueRow = {
    display: "flex",
    alignItems: "center",
    padding: "10px 16px",
    borderBottom: "1px solid #dfe1e6",
    ":last-child": { borderBottom: "none" }
};
const ReportCard = ({ title, desc, icon, onClick }) => (
    <div style={card} onClick={onClick}>
        <div style={cardIcon}>{icon}</div>
        <div style={cardContent}>
            <div style={cardTitle}>{title}</div>
            <div style={cardDesc}>{desc}</div>
        </div>
    </div>
);

const ChartIcon = ({ type }) => {
    if (type === "pie") return (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
            <path d="M21 12C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3V12H21Z" fill="#0052cc" />
            <path d="M21.0001 12C21.0001 7.76008 17.9942 4.21208 14.0001 3.20801V12H21.0001Z" fill="#00C7E6" />
        </svg>
    );
    if (type === "bar") return (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
            <rect x="15" y="4" width="4" height="16" rx="1" fill="#0052cc" />
            <rect x="9" y="8" width="4" height="12" rx="1" fill="#36b37e" />
            <rect x="3" y="12" width="4" height="8" rx="1" fill="#ffab00" />
        </svg>
    );
    return ( // line
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
            <path d="M3 18L9 12L14 15L21 6" stroke="#0052cc" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
    );
}

// Simple SVG Pie Chart Component
const PieChart = ({ data, size }) => {
    // Convert data to SVG paths
    let cumulativePercent = 0;

    const getCoordinatesForPercent = (percent) => {
        const x = Math.cos(2 * Math.PI * percent);
        const y = Math.sin(2 * Math.PI * percent);
        return [x, y];
    };

    const paths = data.map(slice => {
        const startPercent = cumulativePercent;
        const slicePercent = slice.value / data.reduce((a, b) => a + b.value, 0);
        cumulativePercent += slicePercent;
        const endPercent = cumulativePercent;

        // if full circle
        if (slicePercent === 1) {
            return (
                <circle cx={0} cy={0} r={1} fill={slice.color} key={slice.label} />
            );
        }

        const [startX, startY] = getCoordinatesForPercent(startPercent);
        const [endX, endY] = getCoordinatesForPercent(endPercent);
        const largeArcFlag = slicePercent > 0.5 ? 1 : 0;

        const pathData = [
            `M 0 0`,
            `L ${startX} ${startY}`,
            `A 1 1 0 ${largeArcFlag} 1 ${endX} ${endY}`,
            `L 0 0`,
        ].join(' ');

        return <path d={pathData} fill={slice.color} key={slice.label} />;
    });

    if (data.length === 0) return <div style={{ color: "#ccc" }}>No Data</div>;

    return (
        <svg viewBox="-1 -1 2 2" style={{ transform: "rotate(-90deg)", width: size, height: size }}>
            {paths}
        </svg>
    );
}

const COLORS = ["#0052cc", "#36b37e", "#ffab00", "#ff5630", "#6554c0", "#00b8d9"];

const pageWrapper = {
    padding: "20px 40px",
    background: "white",
    minHeight: "100%",
    boxSizing: "border-box"
};

const browserContainer = {
    maxWidth: "800px",
    margin: "0 auto"
};

const header = {
    marginBottom: "30px"
};

const pageTitle = {
    fontSize: "24px",
    fontWeight: "500",
    color: "#172b4d",
    marginBottom: "8px"
};

const pageSubtitle = {
    fontSize: "14px",
    color: "#5e6c84"
};

const sectionTitle = {
    fontSize: "12px",
    fontWeight: "700",
    color: "#6b778c",
    marginBottom: "16px",
    marginTop: "32px",
    textTransform: "uppercase"
};

const grid = {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: "20px"
};

const card = {
    display: "flex",
    gap: "16px",
    padding: "16px",
    border: "1px solid #dfe1e6",
    borderRadius: "3px",
    cursor: "pointer",
    transition: "box-shadow 0.2s, background 0.1s",
    ":hover": {
        boxShadow: "0 4px 8px rgba(9, 30, 66, 0.25)",
        background: "#fafbfc"
    }
};

const cardIcon = {
    flexShrink: 0
};

const cardContent = {
    display: "flex",
    flexDirection: "column",
    gap: "4px"
};

const cardTitle = {
    fontSize: "16px",
    fontWeight: "500",
    color: "#0052cc"
};

const cardDesc = {
    fontSize: "12px",
    color: "#42526e",
    lineHeight: "1.4"
};

const reportContainer = {
    maxWidth: "900px",
    margin: "0 auto"
};

const breadcrumb = {
    fontSize: "14px",
    color: "#5e6c84",
    marginBottom: "20px",
    display: "flex",
    gap: "8px"
};

const breadcrumbLink = {
    color: "#0052cc",
    cursor: "pointer",
    ":hover": { textDecoration: "underline" }
};

const breadcrumbSeparator = { color: "#42526e" };
const breadcrumbCurrent = { color: "#42526e" };

const reportHeader = {
    fontSize: "24px",
    fontWeight: "500",
    color: "#172b4d",
    marginBottom: "40px"
};

const reportContent = {
    display: "flex",
    gap: "60px",
    alignItems: "flex-start"
};

const chartArea = {
    flex: "0 0 300px"
};

const tableArea = {
    flex: 1
};

const table = {
    width: "100%",
    borderCollapse: "collapse",
    fontSize: "14px"
};

const th = {
    textAlign: "left",
    padding: "12px 16px",
    borderBottom: "2px solid #dfe1e6",
    color: "#5e6c84",
    fontWeight: "600",
    fontSize: "12px",
    textTransform: "uppercase"
};

const td = {
    padding: "10px 16px",
    borderBottom: "1px solid #dfe1e6",
    color: "#172b4d",
    fontSize: "14px",
    verticalAlign: "middle"
};

// For the first column with the color dot
const tdLabel = {
    display: "flex",
    alignItems: "center",
    gap: "10px"
};

const tr = {
    backgroundColor: "white",
    transition: "background 0.1s",
    ":hover": { backgroundColor: "#fafbfc" }
};

const trTotal = {
    backgroundColor: "#f4f5f7",
    fontWeight: "bold",
    borderTop: "2px solid #dfe1e6"
};

const tdTotal = {
    padding: "12px 16px",
    color: "#172b4d"
};

const colorDot = {
    width: "12px",
    height: "12px",
    borderRadius: "2px",
    display: "inline-block"
};
