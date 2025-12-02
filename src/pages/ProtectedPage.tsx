import { Navigate, Outlet } from "react-router"

export default function ProtectedPage() {
    const user = {token : false}
  return (
<>
    {user.token ? <Outlet/> : <Navigate to="/login"/>}
</>
)
}

// dans les routes : 
// <Route element={<ProtectedPage/>}>
//     <Route path="/" element={<Home/>}
// </Route>