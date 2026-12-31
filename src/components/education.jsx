
import "./Education.css";

function Education() {
    return (
        <section className="education" id="education">

            <div className="education-heading">
                <h2>My <span>Education</span></h2>

                <p className="education-subtitle">
                    My academic journey and educational background.
                </p>
            </div>

            <div className="education-container">

                {/* School */}
                <div className="education-card">

                    <div className="education-icon">
                        🎓
                    </div>

                    <h3>School Education</h3>

                    <h4>KPRP HSS Kongad</h4>

                    <p>
                        Completed my school education and
                        developed a strong academic foundation.
                    </p>

                    <span className="education-tag">
                        School
                    </span>

                </div>

                {/* Higher Secondary */}
                <div className="education-card">

                    <div className="education-icon">
                        📚
                    </div>

                    <h3>Higher Secondary</h3>

                    <h4>KPRP HSS Kongad</h4>

                    <p>
                        Completed Plus Two and gained
                        knowledge and essential academic skills.
                    </p>

                    <span className="education-tag">
                        Plus Two
                    </span>

                </div>

                {/* College */}
                <div className="education-card">

                    <div className="education-icon">
                        💻
                    </div>

                    <h3>College Education</h3>

                    <h4>Yuvakshethra Institute of Management</h4>

                    <p>
                        Currently pursuing BCA and learning
                        programming, web development, and technology.
                    </p>

                    <p className="university">
                        University: Calicut University
                    </p>

                    <span className="education-tag">
                        BCA Student
                    </span>

                </div>

            </div>

        </section>
    );
}

export default Education;
