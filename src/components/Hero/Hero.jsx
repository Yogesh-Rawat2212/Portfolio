import './Hero.css';
import { Link } from 'react-scroll';
import profileImg from '../../assets/profile.jpeg'; // 👈 apni image ka path yahan correct karna

function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-container">
        {/* Left: Text */}
        <div className="hero-content">
          <p className="intro-text">Hi, I’m</p>
          <h1 className="hero-name">Yogesh <span>Rawat</span></h1>
          <h2 className="hero-role">Java Backend Developer | Spring Boot | REST APIs</h2>
          <p className="hero-desc">
            I build scalable backend systems and clean REST APIs using Java and Spring Boot. 
            Passionate about performance, system design, and crafting elegant backend solutions.
          </p>
          <div className="hero-buttons">
            <Link to="projects" smooth={true} duration={500}>
              <button className="btn">View Projects</button>
            </Link>
            <a href="/yogesh_resume.pdf" download>
              <button className="btn-outline">Download Resume</button>
            </a>
          </div>
        </div>

        {/* Right: Image */}
        <div className="hero-image">
          <img src={profileImg} alt="Yogesh Rawat" />
        </div>
      </div>
    </section>
  );
}

export default Hero;
