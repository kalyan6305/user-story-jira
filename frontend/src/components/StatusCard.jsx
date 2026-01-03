import React from "react";

export default function StatusCard({ title, count, color, onClick }) {
    return (
        <div
            onClick={onClick}
            style={{
                background: "#fff",
                padding: "20px",
                borderRadius: "6px",
                boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
                textAlign: "center",
                borderTop: `6px solid ${color}`,
                cursor: "pointer",
            }}
        >
            <h3>{title}</h3>
            <p style={{ fontSize: "28px", fontWeight: "bold" }}>{count}</p>
        </div>
    );
}
