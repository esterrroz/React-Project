import { useEffect, useState } from "react"
import { useDispatch, useSelector } from "react-redux"
import { useForm, Controller } from "react-hook-form"
import { useNavigate } from "react-router-dom"
import { login } from '../Store/UserSlice'
import { InputText } from 'primereact/inputtext'
import { Password } from 'primereact/password'
import { Button } from 'primereact/button'
import { classNames } from 'primereact/utils'

const LoginForm = () => {
    const dispatch = useDispatch()
    const navigate = useNavigate()
    const user = useSelector(store => store.user)
    const [loginError, setLoginError] = useState("")

    const { control, register, handleSubmit, reset, formState: { errors } } = useForm({
        defaultValues: { name: "", email: "", password: "" }
    });

    useEffect(() => {
        if (user.isLoggedIn) {
            navigate("/")
        }
    }, [user.isLoggedIn, navigate]);

    const onSubmit = (data) => {
        if (data.name === user.name && data.email === user.email && data.password === user.password) {
            dispatch(login(data))
            reset()
            setLoginError("")
        } else {
            setLoginError("Username, email, or password do not match")
        }
    };

    const getFormErrorMessage = (field) => {
        return errors[field] && <small className="p-error">{errors[field].message}</small>;
    };

    return (
        <div style={{ padding: "2rem", maxWidth: "400px", margin: "0 auto" }}>
            <form onSubmit={handleSubmit(onSubmit)} className="p-fluid">
                <div className="field" style={{ marginBottom: '1.5rem' }}>
                    <span className="p-float-label">
                        <InputText
                            id="name"
                            {...register("name", { required: "Name is required" })}
                            className={classNames({ 'p-invalid': errors.name })}
                        />
                        <label htmlFor="name">Username</label>
                    </span>
                    {getFormErrorMessage("name")}
                </div>

                <div className="field" style={{ marginBottom: '1.5rem' }}>
                    <span className="p-float-label">
                        <InputText
                            id="email"
                            {...register("email", { required: "Email is required" })}
                            className={classNames({ 'p-invalid': errors.email })}
                        />
                        <label htmlFor="email">Email</label>
                    </span>
                    {getFormErrorMessage("email")}
                </div>

                <div className="field" style={{ marginBottom: '1.5rem' }}>
                    <Controller
                        name="password"
                        control={control}
                        rules={{ required: "Password is required" }}
                        render={({ field, fieldState }) => (
                            <span className="p-float-label">
                                <Password
                                    id="password"
                                    value={field.value}
                                    onChange={(e) => field.onChange(e.target.value)}
                                    feedback={false}
                                    toggleMask
                                    className={classNames({ 'p-invalid': fieldState.invalid })}
                                />
                                <label htmlFor="password">Password</label>
                                {fieldState.error && <small className="p-error">{fieldState.error.message}</small>}
                            </span>
                        )}
                    />
                </div>

                {loginError && (
                    <small className="p-error" style={{ display: 'block', marginBottom: '1rem' }}>
                        {loginError}
                    </small>
                )}

                <Button 
                    type="submit" 
                    label="Login" 
                    className="p-mt-2" 
                    style={{ width: '100%', color: 'var(--yellow-600)', fontWeight: 600 }}
                />
            </form>
        </div>
    );
};

export default LoginForm;