import { useEffect, useState } from "react"
import StatusColumn from "../Components/StatusColumn"
import { useSelector } from "react-redux"
import { useParams, useNavigate } from "react-router-dom"
import UpdateTaskForm from "../Components/UpdateTaskForm"
import CreateTaskForm from "../Components/CreateTaskForm"

const ProjectDetailsPage = () => {
  const navigate = useNavigate()
  const { id } = useParams()
  const project = useSelector(store => store.projects.entities[id])
  const user = useSelector(store => store.user);
  const [showUpdateForm, setShowUpdateForm] = useState(false)
  const [selectedTaskId, setSelectedTaskId] = useState(null)
  const [showCreationForm, setShowCreationForm] = useState(false)
  const [selectedStatus, setSelectedStatus] = useState(null)

  useEffect(() => {
    if (!user.isLoggedIn) {
      navigate('/login', { replace: true })
    }
  }, [user.isLoggedIn, navigate]);

  if (!project) {
    return <div>project not found</div>
  }

  return (
    <div style={{ backgroundColor: 'var(--bluegray-200)', width: '100%' }}>

      {showUpdateForm && selectedTaskId && (
        <UpdateTaskForm
          taskId={selectedTaskId}
          setShowUpdateForm={setShowUpdateForm} />
      )}

      {showCreationForm && selectedStatus && (
        <CreateTaskForm
          projId={id}
          status={selectedStatus}
          setShowCreationForm={setShowCreationForm} />
      )}

      <div style={{ paddingTop: '70px' }} />
      <div style={{ padding: '2rem', color: 'var(--cyan-900)' }}>
        <h1 style={{ color: 'var(--yellow-600)', marginBottom: '0.5rem' }}># {project.name} #</h1>
        <p
          style={{
            color: 'var(--cyan-900)',
            marginTop: '0.5rem',
            whiteSpace: 'pre-wrap'
          }}>
          {project.description}
        </p>
        <p style={{ color: 'var(--cyan-900)', marginTop: '0.5rem', fontSize: '13px' }}>
          {new Date(project.creationDate).toLocaleDateString('he-IL')}
        </p>
      </div>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
          gap: '1rem',
          padding: '2rem',
          width: '100%',
          boxSizing: 'border-box'
        }}
      >
        <StatusColumn status="to do" projectId={id} setShowUpdateForm={setShowUpdateForm} setSelectedTaskId={setSelectedTaskId} setShowCreationForm={setShowCreationForm} setSelectedStatus={setSelectedStatus} />
        <StatusColumn status="in progress" projectId={id} setShowUpdateForm={setShowUpdateForm} setSelectedTaskId={setSelectedTaskId} setShowCreationForm={setShowCreationForm} setSelectedStatus={setSelectedStatus} />
        <StatusColumn status="in review" projectId={id} setShowUpdateForm={setShowUpdateForm} setSelectedTaskId={setSelectedTaskId} setShowCreationForm={setShowCreationForm} setSelectedStatus={setSelectedStatus} />
        <StatusColumn status="done" projectId={id} setShowUpdateForm={setShowUpdateForm} setSelectedTaskId={setSelectedTaskId} setShowCreationForm={setShowCreationForm} setSelectedStatus={setSelectedStatus} />
      </div>
    </div>
  );
};

export default ProjectDetailsPage