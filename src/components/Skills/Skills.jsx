import './Skills.css';
import { FaJava, FaReact, FaDatabase, FaPython, FaGitAlt } from 'react-icons/fa';
import { SiSpringboot, SiMysql, SiJavascript } from 'react-icons/si';

function Skills() {
  return (
    <section className="skills" id="skills">
      <h2 className="section-title">Skills</h2>

      <div className="skills-marquee">
        <div className="skills-track">
          <div className="skill-item"><FaJava className="icon" /><span>Java</span></div>
          <div className="skill-item"><SiSpringboot className="icon" /><span>Spring Boot</span></div>
          <div className="skill-item"><SiMysql className="icon" /><span>MySQL</span></div>
          <div className="skill-item"><FaReact className="icon" /><span>React.js</span></div>
          <div className="skill-item"><SiJavascript className="icon" /><span>JavaScript</span></div>
          <div className="skill-item"><FaPython className="icon" /><span>Python</span></div>
          <div className="skill-item"><FaDatabase className="icon" /><span>SQL</span></div>
          <div className="skill-item"><FaGitAlt className="icon" /><span>Git</span></div>

          {/* Duplicate icons for seamless looping */}
          <div className="skill-item"><FaJava className="icon" /><span>Java</span></div>
          <div className="skill-item"><SiSpringboot className="icon" /><span>Spring Boot</span></div>
          <div className="skill-item"><SiMysql className="icon" /><span>MySQL</span></div>
          <div className="skill-item"><FaReact className="icon" /><span>React.js</span></div>
          <div className="skill-item"><SiJavascript className="icon" /><span>JavaScript</span></div>
          <div className="skill-item"><FaPython className="icon" /><span>Python</span></div>
          <div className="skill-item"><FaDatabase className="icon" /><span>SQL</span></div>
          <div className="skill-item"><FaGitAlt className="icon" /><span>Git</span></div>
        </div>
      </div>
    </section>
  );
}

export default Skills;
