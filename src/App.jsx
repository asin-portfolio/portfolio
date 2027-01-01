
import "./App.css";

import Home from "./components/Home";
import About from "./components/about";
import Education from "./components/Education";
import Skill from "./components/skill";
import Project from "./components/Project";
import Contact from "./components/Contact";
import { BrowserRouter, Route, Routes } from "react-router-dom";
function App() {
    return (
        <div>
            <BrowserRouter>
            <Navbar/>
            <Routes>
                <Route path='/' element={<Home/>}/>
                <Route path='/about' element={<About/>}/>
                <Route path='/contact' element={<Contact/>}/>
                <Route Path='/project' element={<Project/>}/>
                <Route path='/education' element={<Education/>}/>
                <Route path='/skill' element={<skill/>}/>
                </Routes>
                </BrowserRouter>
                </div>
    );
}
export default App;
