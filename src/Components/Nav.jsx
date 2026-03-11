import { Menubar } from 'primereact/menubar'
import { useNavigate } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { logout } from '../Store/UserSlice'
import { removeAllProjectsOnLogout } from '../Store/ProjectsSlice'
import { removeAllTasksOnLogout } from '../Store/TasksSlice'

export default function Nav() {

    const navigate = useNavigate();
    const ud = useDispatch();

    const userName = useSelector((state) => state.user.name);

    const items = [
        {
            label: 'Home',
            icon: 'pi pi-home',
            command: () => navigate('/')
        },
        {
            label: 'My Project',
            icon: 'pi pi-star',
            command: () => navigate('/projects')
        },
        {
            label: 'User',
            icon: 'pi pi-user',
            items: [
                {
                    label: userName || 'Guest',
                    icon: 'pi pi-user'
                },
                {
                    label: 'LogOut',
                    icon: 'pi pi-sign-in',
                    command: () => {
                        ud(removeAllTasksOnLogout())
                        ud(removeAllProjectsOnLogout())
                        ud(logout())
                        navigate('/login')
                    }
                }
            ]
        }
    ];

    return (
        <div class="nav">
            <Menubar model={items} />
        </div>
    )
}