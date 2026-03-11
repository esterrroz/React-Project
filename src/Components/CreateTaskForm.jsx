import { useForm, Controller } from "react-hook-form"
import { useDispatch } from "react-redux"
import { addTask } from "../Store/TasksSlice"
import { InputText } from "primereact/inputtext"
import { InputTextarea } from "primereact/inputtextarea"
import { Dropdown } from "primereact/dropdown"
import { Button } from "primereact/button"

const CreateTaskForm = ({ projId, status, setShowCreationForm }) => {
    const dispatch = useDispatch();

    const priorityOptions = [
        { label: 'Low', value: 'low' },
        { label: 'Medium', value: 'medium' },
        { label: 'High', value: 'high' }
    ];

    const { handleSubmit, reset, control, formState: { errors } } = useForm({
        defaultValues: {
            name: "",
            description: "",
            priority: "",
            targetDate: ""
        }
    });

    const onSubmit = (data) => {
        dispatch(addTask({ ...data, projId, status }))
        reset();
        setShowCreationForm(false)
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
            onClick={() => setShowCreationForm(false)}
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
                    Create New Task
                </h2>

                <form onSubmit={handleSubmit(onSubmit)}>
                    <div style={{ marginBottom: "16px" }}>
                        <label style={{ display: 'block', color: 'var(--cyan-900)', fontWeight: 600, marginBottom: '8px', textAlign: 'left', fontSize: '14px' }}>
                           task name
                        </label>
                        <Controller
                            name="name"
                            control={control}
                            rules={{ required: "name is required", minLength: { value: 3, message: "at least 3 characters" } }}
                            render={({ field }) => (
                                <InputText
                                    {...field}
                                    style={{ width: "100%", padding: "10px 12px", borderRadius: '8px', border: '2px solid var(--yellow-600)', fontSize: '14px', boxShadow: '0 2px 4px rgba(255, 215, 0, 0.1)' }}
                                    className={errors.name ? "p-invalid" : ""}
                                />
                            )}
                        />
                        {errors.name && <p style={{ color: "#E74C3C", fontSize: "12px", marginTop: "6px" }}>{errors.name.message}</p>}
                    </div>

                    <div style={{ marginBottom: "16px" }}>
                        <label style={{ display: 'block', color: 'var(--cyan-900)', fontWeight: 600, marginBottom: '8px', textAlign: 'left', fontSize: '14px' }}>
                            description
                        </label>
                        <Controller
                            name="description"
                            control={control}
                            rules={{ required: "description is required", minLength: { value: 3, message: "at least 3 characters" } }}
                            render={({ field }) => (
                                <InputTextarea
                                    {...field}
                                    rows={3}
                                    style={{ width: "100%", padding: "10px 12px", borderRadius: '8px', border: '2px solid var(--yellow-600)', fontSize: '14px', fontFamily: 'inherit', boxShadow: '0 2px 4px rgba(255, 215, 0, 0.1)' }}
                                    className={errors.description ? "p-invalid" : ""}
                                />
                            )}
                        />
                        {errors.description && <p style={{ color: "#E74C3C", fontSize: "12px", marginTop: "6px" }}>{errors.description.message}</p>}
                    </div>

                    <div style={{ marginBottom: "16px" }}>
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
                                    style={{ width: '100%', padding: '10px 12px', borderRadius: '8px', border: '2px solid var(--yellow-600)', fontSize: '14px', boxShadow: '0 2px 4px rgba(255, 215, 0, 0.1)' }}
                                    className={errors.priority ? "p-invalid" : ""}
                                />
                            )}
                        />
                        {errors.priority && <p style={{ color: "#E74C3C", fontSize: "12px", marginTop: "6px" }}>{errors.priority.message}</p>}
                    </div>

                    <div style={{ marginBottom: "16px" }}>
                        <label style={{ display: 'block', color: 'var(--cyan-900)', fontWeight: 600, marginBottom: '8px', textAlign: 'left', fontSize: '14px' }}>
                            target date
                        </label>
                        <Controller
                            name="targetDate"
                            control={control}
                            rules={{ required: "target date is required" }}
                            render={({ field }) => (
                                <InputText
                                    {...field}
                                    type="date"
                                    min={new Date(Date.now() + 86400000).toISOString().split('T')[0]}
                                    style={{ width: "100%", padding: "10px 12px", borderRadius: '8px', border: '2px solid var(--yellow-600)', fontSize: '14px', boxShadow: '0 2px 4px rgba(255, 215, 0, 0.1)' }}
                                    className={errors.targetDate ? "p-invalid" : ""}
                                />
                            )}
                        />
                        {errors.targetDate && <p style={{ color: "#E74C3C", fontSize: "12px", marginTop: "6px" }}>{errors.targetDate.message}</p>}
                    </div>

                    <div style={{ display: 'flex', gap: '12px', justifyContent: 'flex-end', marginTop: '28px' }}>
                        <Button
                            type="button"
                            label="cancel"
                            severity="secondary"
                            onClick={() => { reset(); setShowCreationForm(false); }}
                            style={{ backgroundColor: 'var(--bluegray-200)', color: 'var(--cyan-900)', border: '2px solid var(--cyan-900)', borderRadius: '8px', fontWeight: 600, padding: '10px 20px', cursor: 'pointer' }}
                        />
                        <Button
                            type="submit"
                            label="create task"
                            severity="success"
                            style={{ backgroundColor: 'var(--yellow-600)', color: 'var(--cyan-900)', borderColor: 'var(--yellow-600)', borderRadius: '8px', fontWeight: 600, padding: '10px 24px', boxShadow: '0 4px 12px rgba(255, 215, 0, 0.3)', cursor: 'pointer' }}
                        />
                    </div>
                </form>
            </div>
        </div>
    );
};

export default CreateTaskForm;