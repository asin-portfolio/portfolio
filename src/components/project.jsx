
import "./Project.css";

function Project() {
    return (
        <section className="projects" id="projects">

            <div className="projects-heading">
                <h2>My <span>Projects</span></h2>

                <p>
                    Explore some of the projects I have created
                    using my creativity and technical skills.
                </p>
            </div>

            <div className="projects-container">

                {/* Portfolio Website */}
                <div className="project-card">

                    <div className="project-icon">
                        💻
                    </div>

                    <span className="project-status">
                        Completed
                    </span>

                    <h3>Personal Portfolio Website</h3>

                    <p>
                        Created my personal portfolio website
                        to showcase my profile, education,
                        technical skills, and projects.
                    </p>

                    <div className="project-technologies">
                        <span>HTML</span>
                        <span>CSS</span>
                        <span>JavaScript</span>
                        <span>React</span>
                    </div>

                    <button
                        type="button"
                        className="project-btn"
                    >
                        My Portfolio
                    </button>

                </div>

                {/* Future Project */}
                <div className="project-card">

                    <div className="project-icon">
                        🚀
                    </div>

                    <span className="project-status upcoming">
                        Learning
                    </span>

                    <h3>Upcoming Project</h3>

                    <p>
                        I am exploring new technologies and
                        planning to build more creative and
                        interactive web development projects.
                    </p>

                    <div className="project-technologies">
                        <span>HTML</span>
                        <span>CSS</span>
                        <span>JavaScript</span>
                    </div>

                    <button
                        type="button"
                        className="project-btn"
                        disabled
                    >
                        Coming Soon
                    </button>

                </div>

            </div>

        </section>
    );
}

export default Project;
