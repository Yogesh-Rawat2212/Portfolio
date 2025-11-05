import './About.css';
import coderVideo from '../../assets/coder-animation.mp4'; // 👈 apni animation video ka path yahan lagao

function About() {
  return (
    <section className="about" id="about">
      <div className="about-container">
        {/* Left: Animated Character Video */}
        <div className="about-video">
          <video src={coderVideo} autoPlay loop muted playsInline></video>
        </div>

        {/* Right: About Text */}
        <div className="about-content">
          <h2 className="section-title">About Me</h2>

          <p>
            I’m <span>Yogesh Rawat</span>, an MCA student and passionate 
            <strong> Java Backend Developer</strong> from Dehradun, India. 
            I specialize in building <strong>scalable backend systems</strong> 
            and developing clean, maintainable APIs using 
            <strong> Java, Spring Boot</strong>, and <strong>MySQL</strong>.
          </p>

          <p>
            I enjoy solving complex problems, optimizing APIs, and designing efficient architectures. 
            Along with backend development, I have hands-on experience with 
            <strong> React.js</strong> and <strong>Machine Learning</strong> 
            for creating smart, data-driven web solutions.
          </p>

          <p>
            My goal is to grow as a <strong>Software Development Engineer</strong> 
            and build impactful applications that combine performance, scalability, 
            and clean design.
          </p>

          <p className="highlight">
            Skilled in <span>Java</span>, <span>Spring Boot</span>, <span>MySQL</span>, 
            <span> React.js</span>, and <span>Machine Learning</span>.
          </p>
        </div>
      </div>
    </section>
  );
}

export default About;
