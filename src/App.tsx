import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router";
import Home from "./pages/Home";
import Layout from "./layouts/Layout";
import Medias from "./pages/Medias";
import Message from "./pages/Message";
import Contact from "./pages/Contact";
import MovieDetails from "./pages/MovieDetails";

function App() {


  return (
    <>
<BrowserRouter>
    <Routes>
      <Route path="/" element={<Layout/>}>
        <Route index element={<Home/>}/>
        <Route path="/medias" element={<Medias/>}/>
        <Route path="/message" element={<Message/>}/>
        <Route path="/contact" element={<Contact/>}/>
        <Route path="/movies/:id" element={<MovieDetails/>}/>
      </Route>
    </Routes>
</BrowserRouter>

    </>
  );
}

export default App;
