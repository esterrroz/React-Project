import { useState, useEffect } from "react"
import { useNavigate } from "react-router-dom"
import ProjectCard from "../Components/ProjectCard"
import { useSelector } from "react-redux"
import CreateProjectForm from "../Components/CreateProjectForm"
import { Button } from "primereact/button"

const ProjectsPage = () => {

    const navigate = useNavigate()
    const projectsIds = useSelector(store => store.projects.ids)
    const user = useSelector(store => store.user)
    const [showForm, setShowCreationForm] = useState(false)

    useEffect(() => {
        if (!user.isLoggedIn) {
            navigate('/login', { replace: true })
        }
    }, [user.isLoggedIn, navigate])

    return (
        <div style={{ backgroundColor: 'var(--cyan-900)', padding: '2rem 1rem' ,minHeight: '100vh'}}>
            <div style={{ paddingTop: "15px" }}></div>
            
            <div style={{ marginBottom: '3rem', maxWidth: 'calc(100% - 2rem)' }}>
                <h1 style={{ color: 'var(--yellow-600)', fontSize: 'clamp(1.5rem, 5vw, 2.5rem)', fontWeight: 700, marginBottom: '1rem' }}># My Projects #</h1>
                <Button 
                    onClick={() => setShowCreationForm(true)}
                    style={{
                        backgroundColor: 'var(--yellow-600)',
                        color: 'var(--cyan-900)',
                        fontWeight: 600,
                        cursor: 'pointer'
                    }}
                >
                    Create Project +
                </Button>
            </div>

            {showForm && <CreateProjectForm setShowCreationForm={setShowCreationForm} />}
            
            <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 280px), 1fr))',
                gap: 'clamp(1rem, 2rem, 3rem)',
                width: '100%'
            }}>
                {projectsIds.map(pid => <ProjectCard id={pid} />)}
            </div>
        </div>
    )
}

export default ProjectsPage