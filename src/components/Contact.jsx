import "./Contact.css";

function Contact() {
    return (
        <section className="contact" id="contact">

            <div className="contact-heading">
                <h2>Contact <span>Me</span></h2>

                <p>
                    Have a project or opportunity in mind?
                    Feel free to get in touch with me!
                </p>
            </div>

            <div className="contact-container">

                {/* Contact Information */}
                <div className="contact-info">

                    <h3>Get In Touch</h3>

                    <div className="contact-item">
                        <span>📧</span>
                        <div>
                            <h4>Email</h4>
                            <p>your-email@gmail.com</p>
                        </div>
                    </div>

                    <div className="contact-item">
                        <span>📍</span>
                        <div>
                            <h4>Location</h4>
                            <p>Kerala, India</p>
                        </div>
                    </div>

                    <div className="contact-item">
                        <span>💻</span>
                        <div>
                            <h4>Profession</h4>
                            <p>BCA Student</p>
                        </div>
                    </div>

                    <div className="social-links">
                        <a href="https://github.com/"
                           target="_blank"
                           rel="noreferrer">GitHub</a>

                        <a href="https://linkedin.com/"
                           target="_blank"
                           rel="noreferrer">LinkedIn</a>

                        <a href="https://instagram.com/"
                           target="_blank"
                           rel="noreferrer">Instagram</a>
                    </div>

                </div>

                {/* Contact Form */}
                <form className="contact-form"
                    onSubmit={(e) => {
                        e.preventDefault();
                        alert("Thank you for your message!");
                    }}>

                    <h3>Send Me a Message</h3>

                    <input
                        type="text"
                        placeholder="Your Name"
                        required
                    />

                    <input
                        type="email"
                        placeholder="Your Email"
                        required
                    />

                    <input
                        type="text"
                        placeholder="Subject"
                        required
                    />

                    <textarea
                        placeholder="Your Message"
                        rows="5"
                        required
                    ></textarea>

                    <button type="submit">
                        Send Message
                    </button>

                </form>

            </div>

        </section>
    );
}

export default Contact;