import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router";
import Home from "./pages/Home";
import Layout from "./layouts/Layout";
import Medias from "./pages/Medias";
import MediaDetails from "./pages/MediaDetails";
import WorkInProgress from "./components/WorkInProgress";
import Login from "./pages/Login";
import Register from "./pages/Register";

function App() {


  return (
    <>
<BrowserRouter>
    <Routes>
      <Route path="/" element={<Layout/>}>
        <Route index element={<Home/>}/>
        <Route path="/medias" element={<Medias/>}/>
        <Route path="/movies/:id" element={<MediaDetails/>}/>
        <Route path="/login" element={<Login/>}/>
        <Route path="/register" element={<Register/>}/>

        <Route path="*" element={<WorkInProgress/>}/>
        
      </Route>
    </Routes>
</BrowserRouter>

    </>
  );
}

export default App;
