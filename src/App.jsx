
import "./App.css";

import Home from "./components/Home";
import About from "./components/about";
import Education from "./components/education";
import Skill from "./components/skill";
import Project from "./components/project";
import Contact from "./components/Contact";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Navbar from "./components/Navbar";
function App() {
    return (
        <div>
            <BrowserRouter>
            <Navbar/>
            <Routes>
                <Route path='/' element={<Home/>}/>
                <Route path='/about' element={<About/>}/>
                <Route path='/contact' element={<Contact/>}/>
                <Route path='/project' element={<Project/>}/>
                <Route path='/education' element={<Education/>}/>
                <Route path='/skill' element={<Skill/>}/>
                </Routes>
                </BrowserRouter>
                </div>
    );
}
export default App;
