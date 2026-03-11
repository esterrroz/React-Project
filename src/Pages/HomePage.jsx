import { useEffect } from "react"
import { useSelector } from "react-redux"
import { useNavigate } from "react-router-dom"
import AccordionHome from "../Components/AccordionHome.jsx"
import TasksDoughnutChart from "../Components/TasksDoughnutChart.jsx"
import ProjectsHome from "../Components/ProjectsHome.jsx"

const HomePage = () => {
    const navigate = useNavigate()
    const user = useSelector(s => s.user)
    const projsIds = useSelector(s => s.projects.ids)

    useEffect(() => {
        if (!user.isLoggedIn) {
            navigate('/login', { replace: true })
        }
    }, [user.isLoggedIn, navigate])

    return (
        <div style={{ backgroundColor: 'var(--bluegray-100)', minHeight: '100vh', padding: '2rem' }}>
            
            <div style={{ marginBottom: '2rem', paddingTop: '60px' }}>
                <h1 style={{ color: 'var(--yellow-600)', fontSize: '1.9rem', fontWeight: 700, margin: 0 }}>
                    # Welcome, {user?.name} #
                </h1>
                <p style={{ color: 'var(--bluegray-900)', fontSize: '0.95rem', marginTop: '0.5rem', margin: 0 }}>
                    Your project management dashboard
                </p>
            </div>

            <ProjectsHome />

            <div style={{
                backgroundColor: 'var(--surface-card)',
                borderRadius: '12px',
                padding: '1.8rem',
                marginBottom: '2.5rem',
                boxShadow: '0 2px 8px rgba(0,0,0,0.08)',
                border: '1px solid var(--yellow-500)',
                display: 'flex',
                alignItems: 'center',
                gap: '1rem',
                justifyContent: 'center'
            }}>
                <div style={{
                    fontSize: '2.5rem',
                    fontWeight: 700,
                    color: 'var(--yellow-500)'
                }}>
                    {projsIds?.length ?? 0}
                </div>
                <div>
                    <p style={{ color: 'var(--cyan-900)', fontSize: '1.1rem', fontWeight: 600, margin: 0 }}>
                        Active Projects
                    </p>
                    <p style={{ color: 'var(--bluegray-500)', fontSize: '0.9rem', marginTop: '0.25rem' }}>
                        {projsIds?.length === 1 ? 'project' : 'projects'} in progress
                    </p>
                </div>
            </div>

            <h2 style={{ color: 'var(--cyan-900)', fontSize: '1.3rem', fontWeight: 700, marginBottom: '1rem' }}>
                Task Analytics
            </h2>
            <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
                gap: '1.5rem',
                marginBottom: '2rem'
            }}>
                {['priority', 'status', 'projId'].map((group) => (
                    <div key={group} style={{
                        backgroundColor: 'var(--surface-card)',
                        borderRadius: '12px',
                        padding: '1.5rem',
                        boxShadow: '0 2px 8px rgba(0,0,0,0.05)',
                        border: '1px solid var(--bluegray-200)'
                    }}>
                        <p style={{ color: 'var(--cyan-900)', fontWeight: 600, marginBottom: '1rem', fontSize: '0.95rem' }}>
                            {group === 'priority' ? 'By Priority' : group === 'status' ? 'By Status' : 'By Project'}
                        </p>
                        <TasksDoughnutChart groupBy={group} />
                    </div>
                ))}
            </div>

            <div style={{
                backgroundColor: 'var(--surface-card)',
                borderRadius: '12px',
                padding: '2rem',
                boxShadow: '0 2px 8px rgba(0,0,0,0.05)',
                border: '1px solid var(--bluegray-200)'
            }}>
                <h3 style={{ color: 'var(--cyan-900)', fontSize: '1.1rem', fontWeight: 700, marginBottom: '1.5rem' }}>
                    Help & FAQ
                </h3>
                <AccordionHome />
            </div>
        </div>
    );
};

export default HomePage;