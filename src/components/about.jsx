
import React from "react";
import "./About.css";

function About() {
    return (
        <section className="about" id="about">
            <div className="about-container">

                <div className="about-content">
                    <h1>About <span>Me</span></h1>

                    <h2>I'm a Web Developer</h2>

                    <p>
                        Hello! I'm a passionate and enthusiastic web developer
                        who loves creating modern, responsive, and user-friendly
                        websites.

                        I enjoy learning new technologies and improving my
                        programming skills. My goal is to build creative
                        websites that provide a great user experience.

                        I'm interested in frontend development and enjoy
                        working with HTML, CSS, JavaScript, and React.
                    </p>
                </div>
                <img
                src="/images/me.jpg"
                alt="my profile"
                />
                </div>
                 </section>        
    );
}

export default About;
