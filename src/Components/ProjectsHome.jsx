import { useNavigate } from 'react-router-dom'
import { useState } from 'react'
import CreateProjectForm from './CreateProjectForm'

const ProjectsHome = () => {
    const navigate = useNavigate();
    const [showForm, setShowForm] = useState(false);
    const [hoverIndex, setHoverIndex] = useState(null);

    const cardBaseStyle = {
        backgroundColor: 'var(--surface-card)', 
        borderLeft: '4px solid var(--cyan-900)',
        borderRight: '4px solid var(--cyan-900)',
        borderRadius: '12px',
        padding: '2rem',
        cursor: 'pointer',
        textAlign: 'center',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        gap: '1rem',
        minHeight: '150px',
        transition: 'all 0.3s ease',
        boxShadow: '0 4px 12px rgba(0, 0, 0, 0.08)',
        color: 'var(--cyan-900)' 
    };

    return (
        <>
            {showForm && <CreateProjectForm setShowCreationForm={setShowForm} />}

            <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
                gap: '1.5rem',
                marginBottom: '2.5rem'
            }}>
                <div
                    onClick={() => navigate('/projects')}
                    onMouseEnter={() => setHoverIndex(0)}
                    onMouseLeave={() => setHoverIndex(null)}
                    style={{
                        ...cardBaseStyle,
                        backgroundColor: hoverIndex === 0 ? 'var(--cyan-900)' : cardBaseStyle.backgroundColor,
                        color: hoverIndex === 0 ? 'var(--surface-card)' : cardBaseStyle.color 
                    }}
                >
                    <h3 style={{ fontSize: '1.2rem', fontWeight: 700, margin: 0 }}>
                        View All Projects
                    </h3>
                    <p style={{ fontSize: '0.95rem', margin: 0 }}>
                        Browse and manage your projects
                    </p>
                </div>

                <div
                    onClick={() => setShowForm(true)}
                    onMouseEnter={() => setHoverIndex(1)}
                    onMouseLeave={() => setHoverIndex(null)}
                    style={{
                        ...cardBaseStyle,
                        backgroundColor: hoverIndex === 1 ? 'var(--cyan-900)' : cardBaseStyle.backgroundColor,
                        color: hoverIndex === 1 ? 'var(--surface-card)' : cardBaseStyle.color
                    }}
                >
                    <h3 style={{ fontSize: '1.2rem', fontWeight: 700, margin: 0 }}>
                        Create New Project
                    </h3>
                    <p style={{ fontSize: '0.95rem', margin: 0 }}>
                        Start a fresh project
                    </p>
                </div>
            </div>
        </>
    );
};

export default ProjectsHome;