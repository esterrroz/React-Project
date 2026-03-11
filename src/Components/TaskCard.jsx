import { Card } from 'primereact/card'
import { Button } from 'primereact/button'
import { useSelector, useDispatch } from 'react-redux'
import { removeTask } from '../Store/TasksSlice'

const TaskCard = ({ id, setShowUpdateForm, setSelectedTaskId }) => {

    const task = useSelector(store => store.tasks.entities[id])
    const dispatch = useDispatch();

    if (!task) return null;

    return (
        <Card
            title={task.name}
            subTitle={task.description}
            pt={{
                root: {
                    style: {
                        fontSize: '12px',
                        border: '2px solid var(--cyan-900)',
                        borderRadius: '8px'
                    }
                },
                body: {
                    style: {
                        padding: '0.5rem'
                    }
                },
                title: {
                    style: {
                        fontSize: '16px',
                        marginBottom: '0.2rem',
                        color: 'var(--yellow-600)',
                        fontWeight: 700
                    }
                },
                subTitle: {
                    style: {
                        fontSize: '13px',
                        marginBottom: '0.1rem', 
                        color: 'var(--bluegray-900)',
                        display: '-webkit-box',
                        WebkitLineClamp: 1,
                        WebkitBoxOrient: 'vertical',
                        overflow: 'hidden'
                    }
                },
                content: {
                    style: {
                        padding: 0
                    }
                }
            }}
            
            footer={
                <div
                    style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        marginTop: '0.2rem' 
                    }}
                >
                    <span
                        style={{
                            fontSize: '11px',
                            color: 'var(--bluegray-900)'
                        }}
                    >
                        {task.targetDate} | {task.priority}
                    </span>

                    <div style={{ display: 'flex', gap: '0.3rem' }}>
                        <Button
                            icon="pi pi-pencil"
                            rounded
                            onClick={() => {
                                setSelectedTaskId(id);
                                setShowUpdateForm(true);
                            }}
                            style={{
                                width: '32px',
                                height: '32px',
                                backgroundColor: 'var(--cyan-900)',
                                color: 'var(--yellow-600)',
                                border: 'none',
                                boxShadow: 'none'
                            }}
                        />

                        <Button
                            icon="pi pi-trash"
                            rounded
                            onClick={() => dispatch(removeTask(id))}
                            style={{
                                width: '32px',
                                height: '32px',
                                backgroundColor: 'var(--cyan-900)',
                                color: '#fff',
                                border: 'none',
                                boxShadow: 'none'
                            }}
                        />
                    </div>
                </div>
            }
        />
    );
};

export default TaskCard;