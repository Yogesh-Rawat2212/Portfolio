import './Contact.css';
import { FaGithub, FaLinkedin, FaEnvelope } from 'react-icons/fa';

function Contact() {
  return (
    <section className="contact" id="contact">
      <h2 className="section-title">Get In Touch</h2>
      <p className="contact-text">
        I’m always open to discussing new projects, backend development opportunities, or collaborations.  
        Feel free to connect with me anytime!
      </p>

      <div className="contact-icons">
        <a href="https://github.com/Yogesh-Rawat2212" target="_blank" rel="noreferrer">
          <FaGithub className="icon" />
        </a>
        <a href="https://www.linkedin.com/in/yogesh-rawat-6837042b5" target="_blank" rel="noreferrer">
          <FaLinkedin className="icon" />
        </a>
        <a href="mailto:yogeshrawat2212@gmail.com">
          <FaEnvelope className="icon" />
        </a>
      </div>

      <p className="footer">© 2025 Yogesh Rawat | Built with ❤️ using React</p>
    </section>
  );
}

export default Contact;
