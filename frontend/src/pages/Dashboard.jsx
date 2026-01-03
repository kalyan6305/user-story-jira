import { useState } from "react";
import StatusCard from "../components/StatusCard";
import StoryListPopup from "../components/StoryListPopup";

export default function Dashboard({ stories = [] }) {
    const [selectedStatus, setSelectedStatus] = useState(null);



    /* 🔹 Status filtering */
    const statusMap = {
        todo: ["backlog", "open"],
        in_progress: ["in_progress", "test_or_review"],
        completed: ["complete"],
    };

    const countByStatus = (keys) =>
        stories.filter(s => keys.includes(s.status));



    return (
        <>
            <h2>Dashboard</h2>

            {/* ===== STATUS CARDS ===== */}
            <div style={cardGrid}>
                <StatusCard
                    title="TODO"
                    color="#ffab00"
                    count={countByStatus(statusMap.todo).length}
                    onClick={() => setSelectedStatus("todo")}
                />

                <StatusCard
                    title="IN PROGRESS"
                    color="#0052cc"
                    count={countByStatus(statusMap.in_progress).length}
                    onClick={() => setSelectedStatus("in_progress")}
                />

                <StatusCard
                    title="COMPLETED"
                    color="#36b37e"
                    count={countByStatus(statusMap.completed).length}
                    onClick={() => setSelectedStatus("completed")}
                />
            </div>

            {/* ===== POPUP ===== */}
            {selectedStatus && (
                <StoryListPopup
                    title={selectedStatus.replace("_", " ").toUpperCase()}
                    data={countByStatus(statusMap[selectedStatus])}
                    close={() => setSelectedStatus(null)}
                />
            )}
        </>
    );
}

/* ================= INLINE STYLES ================= */

const cardGrid = {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
    gap: "20px",
    marginTop: "20px",
};

