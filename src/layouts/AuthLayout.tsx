import { Navigate, Outlet } from "react-router"


export default function AuthLayout() {
    const user = {token : true, admin : false}

  return (
<>
    {
        user.token ? <Outlet/> : <Navigate to="/login"/>
    }
</>
)
}

// dans les routes : 
//  <Route path="/" element={<AuthLayout/>}>
//     <Route index element={<Home/>}
//     <Route path="movie/{id}" element={<Home/>}
// </Route>