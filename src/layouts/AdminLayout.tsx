import { Navigate, Outlet } from "react-router"


export default function AdminLayout() {
    const user = { admin : true} // pas besoin de token si on l'imbrique dans le authLayout

  return (
<>
    {
        user.admin ? <Outlet/> : <Navigate to="/"/>
    }
</>
)
}