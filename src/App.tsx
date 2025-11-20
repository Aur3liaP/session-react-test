import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router";
import Home from "./pages/Home";
import Layout from "./layouts/Layout";
import Movies from "./pages/Movies";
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
        <Route path="/movies" element={<Movies/>}/>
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
