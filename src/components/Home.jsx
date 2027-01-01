
import "./Home.css";

function Home() {
    const scrollToSection = (id) => {
        document.getElementById(id)?.scrollIntoView({
            behavior: "smooth"
        });
    };

    return (
        <section className="home" id="home">

            <div className="home-container">

                {/* Home Content */}
                <div className="home-content">

                    <h3>Hello, Welcome to My Portfolio</h3>

                    <h1>
                        Hi, I'm <span>Asin</span>
                    </h1>

                    <h2>
                        BCA Student | Aspiring Web Developer
                    </h2>

                    <p>
                        I'm a BCA student passionate about technology,
                        creativity, and programming. I enjoy learning
                        new technologies and creating modern websites
                        using HTML, CSS, JavaScript, and React.
                    </p>

                    <p>
                        My goal is to improve my technical skills
                        and become a successful web developer.
                    </p>

                    {/* Buttons */}
                    <div className="home-buttons">

                        <button
                            type="button"
                            className="contact-btn"
                            onClick={() => scrollToSection("contact")}
                        >
                            Contact Me
                        </button>

                        <button
                            type="button"
                            className="about-btn"
                            onClick={() => scrollToSection("about")}
                        >
                            About Me
                        </button>

                    </div>

                </div>

                {/* Profile Image */}
                <div className="home-image">

                    <div className="image-circle">
                        <img
                            src="/images/me.jpg"
                            alt="Asin - Profile"
                        />
                    </div>

                </div>

            </div>

        </section>
    );
}

export default Home;
