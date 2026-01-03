import React, { useState } from 'react';
import ProjectModal from '../components/ProjectModal';

const Home = ({ setPage, projects, refreshProjects, setCurrentProject, user }) => {
    const [isModalOpen, setIsModalOpen] = useState(false);

    const handleProjectClick = (projectId) => {
        // Open in new tab with query parameters
        const url = `/?page=dashboard&projectId=${projectId}`;
        window.open(url, '_blank');
    };

    return (
        <div style={{
            padding: '40px',
            height: '100%',
            boxSizing: 'border-box',
            background: '#f4f5f7', // Jira-like light gray background
            fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Oxygen, Ubuntu, "Fira Sans", "Droid Sans", "Helvetica Neue", sans-serif'
        }}>

            <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
                <h1 style={{
                    fontSize: '29px',
                    fontWeight: '500',
                    color: '#172b4d',
                    marginBottom: '40px',
                    letterSpacing: '-0.01em'
                }}>
                    Projects
                </h1>

                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', // Slightly wider cards
                    gap: '32px'
                }}>

                    {/* Create Project Card */}
                    {user && user.role === "admin" && (
                        <div
                            onClick={() => setIsModalOpen(true)}
                            style={{
                                background: 'white',
                                borderRadius: '3px', // Jira cleaner radius
                                border: '1px solid #dfe1e6', // Solid border
                                height: '180px',
                                display: 'flex',
                                flexDirection: 'column',
                                justifyContent: 'center',
                                alignItems: 'center',
                                cursor: 'pointer',
                                transition: 'all 0.2s ease',
                                color: '#0052cc',
                                boxShadow: '0 1px 1px rgba(9, 30, 66, 0.25), 0 0 1px rgba(9, 30, 66, 0.31)'
                            }}
                            onMouseEnter={e => {
                                e.currentTarget.style.backgroundColor = '#fafbfc';
                                e.currentTarget.style.transform = 'translateY(-4px)';
                                e.currentTarget.style.boxShadow = '0 8px 16px -4px rgba(9, 30, 66, 0.25), 0 0 1px rgba(9, 30, 66, 0.31)';
                            }}
                            onMouseLeave={e => {
                                e.currentTarget.style.backgroundColor = 'white';
                                e.currentTarget.style.transform = 'translateY(0)';
                                e.currentTarget.style.boxShadow = '0 1px 1px rgba(9, 30, 66, 0.25), 0 0 1px rgba(9, 30, 66, 0.31)';
                            }}
                        >
                            <div style={{
                                width: '48px',
                                height: '48px',
                                borderRadius: '50%',
                                background: '#eff2ff', // Light blue circle
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                marginBottom: '16px'
                            }}>
                                <svg width="24" height="24" viewBox="0 0 24 24" fill="none"><path d="M12 4V20" stroke="#0052cc" strokeWidth="2" strokeLinecap="round" /><path d="M4 12H20" stroke="#0052cc" strokeWidth="2" strokeLinecap="round" /></svg>
                            </div>
                            <div style={{ fontWeight: '500', color: '#172b4d' }}>Create project</div>
                        </div>
                    )}

                    {/* Project List */}
                    {projects.map(project => (
                        <div
                            key={project.id}
                            onClick={() => handleProjectClick(project.id)}
                            style={{
                                background: 'white',
                                borderRadius: '3px',
                                padding: '24px',
                                height: '180px',
                                boxSizing: 'border-box',
                                border: '1px solid #dfe1e6',
                                cursor: 'pointer',
                                transition: 'all 0.2s ease',
                                display: 'flex',
                                flexDirection: 'column',
                                justifyContent: 'space-between',
                                position: 'relative',
                                boxShadow: '0 1px 1px rgba(9, 30, 66, 0.25), 0 0 1px rgba(9, 30, 66, 0.31)'
                            }}
                            onMouseEnter={e => {
                                e.currentTarget.style.transform = 'translateY(-4px)';
                                e.currentTarget.style.boxShadow = '0 8px 16px -4px rgba(9, 30, 66, 0.25), 0 0 1px rgba(9, 30, 66, 0.31)';
                                e.currentTarget.style.borderColor = 'transparent';
                            }}
                            onMouseLeave={e => {
                                e.currentTarget.style.transform = 'translateY(0)';
                                e.currentTarget.style.boxShadow = '0 1px 1px rgba(9, 30, 66, 0.25), 0 0 1px rgba(9, 30, 66, 0.31)';
                                e.currentTarget.style.borderColor = '#dfe1e6';
                            }}
                        >
                            <div style={{ display: 'flex', alignItems: 'flex-start', gap: '16px' }}>
                                <img
                                    src={`https://api.dicebear.com/7.x/initials/svg?seed=${project.project_name}`}
                                    alt="icon"
                                    style={{ width: '40px', height: '40px', borderRadius: '3px' }}
                                />
                                <div>
                                    <h3 style={{
                                        margin: '0 0 4px 0',
                                        fontSize: '16px',
                                        fontWeight: '600',
                                        color: '#172b4d',
                                        lineHeight: '1.25'
                                    }}>
                                        {project.project_name}
                                    </h3>
                                    <div style={{ fontSize: '14px', color: '#42526e' }}>Software project</div>
                                </div>
                            </div>

                            <div style={{
                                borderTop: '1px solid #ebecf0',
                                paddingTop: '16px',
                                marginTop: 'auto',
                                display: 'flex',
                                justifyContent: 'space-between',
                                alignItems: 'center'
                            }}>
                                <div style={{
                                    fontSize: '11px',
                                    color: '#6b778c',
                                    textTransform: 'uppercase',
                                    fontWeight: '700',
                                    background: '#ebecf0',
                                    padding: '2px 4px',
                                    borderRadius: '3px'
                                }}>
                                    {project.project_prefix || project.project_name.substring(0, 3).toUpperCase()}
                                </div>
                                <div style={{ fontSize: '12px', color: '#6b778c' }}>Jira Software</div>
                            </div>
                        </div>
                    ))}

                </div>
            </div>

            {isModalOpen && (
                <ProjectModal
                    close={() => setIsModalOpen(false)}
                    refresh={refreshProjects}
                />
            )}

        </div>
    );
};

export default Home;
