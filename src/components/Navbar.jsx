import { Link } from "react-router-dom";
function Navbar() {
    return (
        <div>
            <nav>
                <link to="/">Home</link>
                 <link to="/about">About</link>
                <link to="/contact">Contact</link>
                <link to="/project">Project</link>
                <link to="/education">Education</link>
                <link to="/skill">skill</link>

            </nav>
        </div>
    )
}