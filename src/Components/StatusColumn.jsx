import { VirtualScroller } from 'primereact/virtualscroller'
import { Panel } from 'primereact/panel'
import { Button } from 'primereact/button'
import { useSelector } from "react-redux"
import TaskCard from './TaskCard'

const StatusColumn = ({ status, projectId, setShowUpdateForm, setSelectedTaskId, setShowCreationForm, setSelectedStatus }) => {
    const tasksOnStatusAndProject = useSelector(store =>
        Object.values(store.tasks.entities).filter(t => t.projId === projectId && t.status === status)
    )

    const itemTemplate = (task) => (
        <TaskCard
            id={task.id}
            setShowUpdateForm={setShowUpdateForm}
            setSelectedTaskId={setSelectedTaskId}
        />
    );

    const footer = () => (
        <Button style={{ width: '100%', color: 'var(--cyan-900)' }} onClick={() => {
            setSelectedStatus(status);
            setShowCreationForm(true);
        }}>add task</Button>
    )

    return (
        <Panel header={status} footer={footer}
            pt={{
                root: { style: { borderRadius: '12px', overflow: 'hidden', backgroundColor: 'var(--bluegray-200)' } },
                header: { style: { backgroundColor: 'var(--cyan-900)', borderTopLeftRadius: '12px', borderTopRightRadius: '12px', color: 'var(--yellow-600)', fontWeight: 600 } },
                content: { style: { backgroundColor: 'var(--cyan-900)', padding: '8px' } },
                footer: { style: { backgroundColor: 'var(--cyan-900)', borderBottomLeftRadius: '12px', borderBottomRightRadius: '12px' } }
            }}
        >
            <VirtualScroller
                items={tasksOnStatusAndProject}
                itemSize={100}
                itemTemplate={itemTemplate}
                style={{ height: '37vh' }}
                pt={{
                    content: { style: { padding: '6px', display: 'flex', flexDirection: 'column', gap: '8px' } },
                }}
            />
        </Panel>
    );
}
export default StatusColumn