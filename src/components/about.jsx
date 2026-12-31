
import React from "react";
import "./About.css";

function About() {
    return (
        <section className="about">
            <h2>About me</h2>

            <p>
                I am a passionate and dedicated student
                who loves learning new things.
            </p>

            <h3>My Strengths</h3>
            <p>Creativity, patience and teamwork.</p>

            <h3>My Goal</h3>
            <p>To build a successful career and improve my skills.</p>

            <h3>My Interest</h3>
            <p>Technology, coding and designing.</p>

            <img
                src="/images/me.jpg"
                alt="My profile"
            />
        </section>
    );
}

export default About;
