import React, { useEffect, useState } from 'react';

const Timeline = () => {
    const [history, setHistory] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetch('http://localhost:8000/history')
            .then(res => res.json())
            .then(data => {
                setHistory(data);
                setLoading(false);
            })
            .catch(err => {
                console.error("Error fetching history:", err);
                setLoading(false);
            });
    }, []);

    const formatDate = (dateString) => {
        if (!dateString) return '';
        const date = new Date(dateString);
        return date.toLocaleString();
    };

    const getActionColor = (action) => {
        if (action === "CREATED") return "#0052cc"; // Blue
        if (action === "UPDATED") return "#ff991f"; // Orange
        if (action === "DELETED") return "#de350b"; // Red
        return "#42526e";
    };

    return (
        <div style={{ padding: '40px', maxWidth: '800px', margin: '0 auto', fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif' }}>
            <h1 style={{ marginBottom: '30px', color: '#172b4d' }}>Timeline / Activity Feed</h1>

            {loading ? (
                <div>Loading activity...</div>
            ) : history.length === 0 ? (
                <div style={{ color: '#6b778c' }}>No recent activity found.</div>
            ) : (
                <div style={{ position: 'relative', paddingLeft: '20px', borderLeft: '2px solid #ebecf0' }}>
                    {history.map((item) => (
                        <div key={item.id} style={{ marginBottom: '30px', position: 'relative' }}>
                            {/* Dot on the timeline line */}
                            <div style={{
                                position: 'absolute',
                                left: '-29px',
                                top: '0',
                                width: '16px',
                                height: '16px',
                                borderRadius: '50%',
                                background: 'white',
                                border: `4px solid ${getActionColor(item.action)}`,
                            }}></div>

                            <div style={{ background: 'white', padding: '16px', borderRadius: '8px', boxShadow: '0 1px 2px rgba(9, 30, 66, 0.25)', border: '1px solid #ebecf0' }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                                    <div style={{ fontWeight: '600', color: '#172b4d', fontSize: '16px' }}>
                                        {item.story_code} - {item.story_title}
                                    </div>
                                    <div style={{ fontSize: '12px', color: '#6b778c' }}>{formatDate(item.timestamp)}</div>
                                </div>

                                <div style={{
                                    display: 'inline-block',
                                    padding: '2px 8px',
                                    borderRadius: '4px',
                                    background: getActionColor(item.action),
                                    color: 'white',
                                    fontSize: '11px',
                                    fontWeight: 'bold',
                                    marginBottom: '8px',
                                    textTransform: 'uppercase'
                                }}>
                                    {item.action}
                                </div>

                                <div style={{ color: '#42526e', fontSize: '14px', lineHeight: '1.5' }}>
                                    {item.details || "No details provided."}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default Timeline;
