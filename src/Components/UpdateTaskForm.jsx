import { useForm, Controller } from "react-hook-form"
import { useDispatch, useSelector } from "react-redux"
import { updateTask } from "../Store/TasksSlice"
import { useEffect } from "react"
import { InputText } from "primereact/inputtext"
import { InputTextarea } from "primereact/inputtextarea"
import { Dropdown } from "primereact/dropdown"
import { Button } from "primereact/button"

const UpdateTaskForm = ({ taskId, setShowUpdateForm }) => {
    const ud = useDispatch();
    const task = useSelector(store => store.tasks.entities[taskId]);

    const priorityOptions = [
        { label: 'Low', value: 'low' },
        { label: 'Medium', value: 'medium' },
        { label: 'High', value: 'high' }
    ];

    const statusOptions = [
        { label: 'To Do', value: 'to do' },
        { label: 'In Progress', value: 'in progress' },
        { label: 'In Review', value: 'in review' },
        { label: 'Done', value: 'done' }
    ];

    const {
        register,
        handleSubmit,
        reset,
        control,
        formState: { errors }
    } = useForm();

    useEffect(() => {
        if (task) {
            reset({
                name: task.name,
                description: task.description,
                priority: task.priority,
                status: task.status,
                targetDate: task.targetDate
            });
        }
    }, [task, reset]);

    const onSubmit = (data) => {
        ud(updateTask({
            ...data,
            projId: task.projId,
            id: taskId
        }));
        reset();
        setShowUpdateForm(false);
    };

    return (
        <div
            style={{
                position: 'fixed',
                inset: 0,
                backgroundColor: 'rgba(0, 0, 0, 0.5)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                zIndex: 1000
            }}
            onClick={() => setShowUpdateForm(false)}
        >
            <div
                style={{
                    backgroundColor: '#FFFFFF',
                    borderRadius: '16px',
                    padding: '2.2rem',
                    maxWidth: '500px',
                    width: 'calc(100% - 32px)',
                    boxShadow: '0 12px 40px rgba(32, 178, 170, 0.2)',
                    border: '3px solid var(--yellow-600)',
                    pointerEvents: 'auto'
                }}
                onClick={(e) => e.stopPropagation()}
            >
                <h2 style={{
                    color: 'var(--cyan-900)',
                    marginTop: 0,
                    textAlign: 'left',
                    fontSize: '24px',
                    fontWeight: 700,
                    marginBottom: '1.5rem'
                }}>
                    Update Task
                </h2>

                <form onSubmit={handleSubmit(onSubmit)}>

                    <div style={{ marginBottom: '16px' }}>
                        <label style={{ display: 'block', color: 'var(--cyan-900)', fontWeight: 600, marginBottom: '8px', textAlign: 'left', fontSize: '14px' }}>
                            task name
                        </label>
                        <InputText
                            {...register("name", { 
                                    required: "task name is required",
                                    minLength: {
                                    value: 3,
                                    message: "at least 3 characters"
                                }})}
                            style={{
                                width: '100%',
                                padding: '10px 12px',
                                borderRadius: '8px',
                                border: '2px solid var(--yellow-600)',
                                fontSize: '14px',
                                boxShadow: '0 2px 4px rgba(255, 215, 0, 0.1)'
                            }}
                            className={errors.name ? 'p-invalid' : ''}
                        />
                        {errors.name && <p style={{ color: "#E74C3C", fontSize: '12px', marginTop: '6px' }}>{errors.name.message}</p>}
                    </div>

                    <div style={{ marginBottom: '16px' }}>
                        <label style={{ display: 'block', color: 'var(--cyan-900)', fontWeight: 600, marginBottom: '8px', textAlign: 'left', fontSize: '14px' }}>
                            description
                        </label>
                        <InputTextarea
                            {...register("description", { required: "description is required" })}
                            rows={3}
                            style={{
                                width: '100%',
                                padding: '10px 12px',
                                borderRadius: '8px',
                                border: '2px solid var(--yellow-600)',
                                fontSize: '14px',
                                fontFamily: 'inherit',
                                boxShadow: '0 2px 4px rgba(255, 215, 0, 0.1)'
                            }}
                            className={errors.description ? 'p-invalid' : ''}
                        />
                        {errors.description && <p style={{ color: "#E74C3C", fontSize: '12px', marginTop: '6px' }}>{errors.description.message}</p>}
                    </div>

                    <div style={{ marginBottom: '16px' }}>
                        <label style={{ display: 'block', color: 'var(--cyan-900)', fontWeight: 600, marginBottom: '8px', textAlign: 'left', fontSize: '14px' }}>
                            priority
                        </label>
                        <Controller
                            name="priority"
                            control={control}
                            rules={{ required: "priority is required" }}
                            render={({ field }) => (
                                <Dropdown
                                    {...field}
                                    options={priorityOptions}
                                    placeholder="choose priority"
                                    style={{
                                        width: '100%',
                                        padding: '10px 12px',
                                        borderRadius: '8px',
                                        border: '2px solid var(--yellow-600)',
                                        fontSize: '14px',
                                        boxShadow: '0 2px 4px rgba(255, 215, 0, 0.1)'
                                    }}
                                    className={errors.priority ? 'p-invalid' : ''}
                                />
                            )}
                        />
                        {errors.priority && <p style={{ color: "#E74C3C", fontSize: '12px', marginTop: '6px' }}>{errors.priority.message}</p>}
                    </div>

                    <div style={{ marginBottom: '16px' }}>
                        <label style={{ display: 'block', color: 'var(--cyan-900)', fontWeight: 600, marginBottom: '8px', textAlign: 'left', fontSize: '14px' }}>
                            status
                        </label>
                        <Controller
                            name="status"
                            control={control}
                            rules={{ required: "status is required" }}
                            render={({ field }) => (
                                <Dropdown
                                    {...field}
                                    options={statusOptions}
                                    placeholder="choose status"
                                    style={{
                                        width: '100%',
                                        padding: '10px 12px',
                                        borderRadius: '8px',
                                        border: '2px solid var(--yellow-600)',
                                        fontSize: '14px',
                                        boxShadow: '0 2px 4px rgba(255, 215, 0, 0.1)'
                                    }}
                                    className={errors.status ? 'p-invalid' : ''}
                                />
                            )}
                        />
                        {errors.status && <p style={{ color: "#E74C3C", fontSize: '12px', marginTop: '6px' }}>{errors.status.message}</p>}
                    </div>

                    <div style={{ marginBottom: '16px' }}>
                        <label style={{ display: 'block', color: 'var(--cyan-900)', fontWeight: 600, marginBottom: '8px', textAlign: 'left', fontSize: '14px' }}>
                            target date
                        </label>
                        <InputText
                            type="date"
                            min={new Date(Date.now() + 86400000).toISOString().split('T')[0]}
                            {...register("targetDate", { required: "target date is required" })}
                            style={{
                                width: '100%',
                                padding: '10px 12px',
                                borderRadius: '8px',
                                border: '2px solid var(--yellow-600)',
                                fontSize: '14px',
                                boxShadow: '0 2px 4px rgba(255, 215, 0, 0.1)'
                            }}
                            className={errors.targetDate ? 'p-invalid' : ''}
                        />
                        {errors.targetDate && <p style={{ color: "#E74C3C", fontSize: '12px', marginTop: '6px' }}>{errors.targetDate.message}</p>}
                    </div>

                    <div style={{ display: 'flex', gap: '12px', justifyContent: 'flex-end', marginTop: '28px' }}>
                        <Button
                            type="button"
                            label="cancel"
                            severity="secondary"
                            style={{
                                backgroundColor: 'var(--bluegray-200)',
                                color: 'var(--cyan-900)',
                                border: '2px solid var(--cyan-900)',
                                borderRadius: '8px',
                                fontWeight: 600,
                                padding: '10px 20px',
                                cursor: 'pointer'
                            }}
                            onClick={() => { reset(); setShowUpdateForm(false); }}
                        />
                        <Button
                            type="submit"
                            label="update"
                            severity="success"
                            style={{
                                backgroundColor: 'var(--yellow-600)',
                                color: 'var(--cyan-900)',
                                borderColor: 'var(--yellow-600)',
                                borderRadius: '8px',
                                fontWeight: 600,
                                padding: '10px 24px',
                                boxShadow: '0 4px 12px rgba(255, 215, 0, 0.3)',
                                cursor: 'pointer'
                            }}
                        />
                    </div>
                </form>
            </div>
        </div>
    );
};

export default UpdateTaskForm;