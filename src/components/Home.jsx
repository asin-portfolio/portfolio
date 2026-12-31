
import "./Home.css";

function Home() {
    return (
        <section className="home">

            <div className="home-content">

                <h3>Hello, Welcome to My Portfolio</h3>

                <h1>
                    Hi, I'm <span>Asin</span>
                </h1>

                <h2>BCA Student | Aspiring Web Developer</h2>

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

                <div className="home-buttons">

                    <button
                        type="button"
                        onClick={() => {
                            document.getElementById("contact")
                                ?.scrollIntoView({ behavior: "smooth" });
                        }}
                    >
                        Contact Me
                    </button>

                    <button
                        type="button"
                        className="about-btn"
                        onClick={() => {
                            document.getElementById("about")
                                ?.scrollIntoView({ behavior: "smooth" });
                        }}
                    >
                        About Me
                    </button>

                </div>

            </div>

        </section>
    );
}

export default Home;
