import React, { useState } from 'react'
import { Card } from 'primereact/card'
import { Button } from 'primereact/button'
import { SpeedDial } from 'primereact/speeddial'
import { useDispatch, useSelector } from 'react-redux'
import UpdateProjectForm from './UpdateProjectForm'
import { useNavigate } from 'react-router-dom'
import { removeProject } from '../Store/ProjectsSlice'
import { removeTasksFromProject } from '../Store/TasksSlice'

const ProjectCard = ({ id }) => {
    const project = useSelector(store => store.projects.entities[id])
    const [showUpdateForm, setShowUpdateForm] = useState(false)
    const navigate = useNavigate()
    const dispatch = useDispatch()

    if (!project) return null

    const actions = [
        { label: 'Edit', icon: 'pi pi-pencil', command: () => setShowUpdateForm(true) },
        { label: 'Delete', icon: 'pi pi-trash', command: () => { 
            dispatch(removeProject(id));
            dispatch(removeTasksFromProject(id));
        }}
    ];

    const footer = (
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'flex-start', gap: '0.3rem' }}>
            <Button
                icon="pi pi-arrow-right"
                label="Open"
                rounded
                onClick={() => navigate(`/projects/${id}`)}
                style={{
                    padding: '0.5rem 1rem',
                    backgroundColor: 'var(--cyan-900)',
                    color: 'var(--yellow-600)',
                    fontWeight: 600,
                    fontSize: '0.95rem',
                    whiteSpace: 'nowrap',
                }}
            />
            <div style={{ display: 'flex', alignItems: 'center' }}>
                <SpeedDial
                    model={actions}
                    direction="right"
                    type="button"
                    buttonClassName="p-button-text"
                    style={{ marginLeft: '-10px', transform: 'scale(0.9)' }} 
                    pt={{
                        action: {
                            style: {
                                width: '3rem',
                                height: '3rem',
                                backgroundColor: 'var(--cyan-900)',
                                color: '#fff',
                                fontSize: '1.2rem'
                            }
                        }
                    }}
                />
            </div>
        </div>
    );

    return (
        <div style={{ width: '300px', minHeight: 'auto', margin: '1rem' }}>
            {showUpdateForm && (
                <UpdateProjectForm
                    projectId={id}
                    setShowUpdateForm={setShowUpdateForm}
                />
            )}

            <Card
                title={project.name}
                subTitle={new Date(project.creationDate).toLocaleDateString('he-IL')}
                footer={footer}
                header={
                    <img
                        src="https://primefaces.org/cdn/primereact/images/usercard.png"
                        alt="Project"
                        style={{ width: '100%', height: '120px', objectFit: 'cover' }}
                    />
                }
                pt={{
                    root: { style: { 
                        backgroundColor: '#fff', 
                        borderRadius: '12px', 
                        border: '2px solid var(--cyan-900)', 
                        display: 'flex', 
                        flexDirection: 'column', 
                        height: '100%' 
                    }},
                    header: { style: { borderTopLeftRadius: '9px', borderTopRightRadius: '9px', overflow: 'hidden' } },
                    title: { style: { color: 'var(--cyan-900)', fontWeight: 700, fontSize: '1.1rem' } },
                    subTitle: { style: { color: 'var(--yellow-600)', fontSize: '0.8rem' } },
                    body: { style: { backgroundColor: '#F5FBFC', flex: 1, padding: '1rem' } },
                    footer: { 
                        style: { 
                            borderTop: '1px solid var(--bluegray-200)', 
                            padding: '0.85rem 1rem',
                            borderBottomLeftRadius: '9px',  
                            borderBottomRightRadius: '9px'  
                        } 
                    }
                }}
            >
                <p
                    style={{
                        margin: 0,
                        fontSize: '0.9rem',
                        lineHeight: 1.4,
                        color: 'var(--cyan-900)',
                        display: '-webkit-box',
                        WebkitLineClamp: 2,      
                        WebkitBoxOrient: 'vertical',
                        overflow: 'hidden',
                        textOverflow: 'ellipsis'
                    }}
                    title={project.description}
                >
                    {project.description}
                </p>
            </Card>
        </div>
    );
};

export default ProjectCard;