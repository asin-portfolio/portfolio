
import "./Skills.css";

function Skills() {
    const skillList = [
        {
            name: "HTML",
            icon: "🌐",
            description: "Creating website structures using HTML5.",
            level: "Intermediate",
            percentage: 85,
            className: "html"
        },
        {
            name: "CSS",
            icon: "🎨",
            description: "Designing beautiful and responsive websites.",
            level: "Intermediate",
            percentage: 75,
            className: "css"
        },
        {
            name: "JavaScript",
            icon: "⚡",
            description: "Building interactive and dynamic websites.",
            level: "Learning",
            percentage: 60,
            className: "javascript"
        },
        {
            name: "Python",
            icon: "🐍",
            description: "Learning programming and problem-solving.",
            level: "Learning",
            percentage: 50,
            className: "python"
        }
    ];

    return (
        <section className="skills" id="skills">

            <div className="skills-heading">
                <h2>My <span>Skills</span></h2>

                <p>
                    My technical skills and technologies
                    that I use in web development.
                </p>
            </div>

            <div className="skills-container">

                {skillList.map((skill, index) => (
                    <div className="skill-card" key={index}>

                        <div className="skill-icon">
                            {skill.icon}
                        </div>

                        <h3>{skill.name}</h3>

                        <p>{skill.description}</p>

                        <div className="skill-info">
                            <span>{skill.level}</span>
                            <span>{skill.percentage}%</span>
                        </div>

                        <div className="skill-bar">
                            <div
                                className={`skill-progress ${skill.className}`}
                                style={{
                                    width: `${skill.percentage}%`
                                }}
                            ></div>
                        </div>

                    </div>
                ))}

            </div>

        </section>
    );
}

export default Skills;
