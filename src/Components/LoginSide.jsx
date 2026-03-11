import { useSelector } from "react-redux"
import LoginForm from './LoginForm'

const LoginSide = () => {

    const user=useSelector(store=>store.user)

    return (
        <div className="w-full md:w-5" style={{ backgroundColor: 'var(--cyan-900)',padding:'5%'}}>
            <h1 style={{color:'var(--bluegray-200)',textAlign:'center'}}>Hi, let's login</h1>
            <LoginForm/>

        </div>
    )
}
export default LoginSide