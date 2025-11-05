import './Projects.css';
import { FaGithub } from 'react-icons/fa';

function Projects() {
  const projects = [
    {
      title: "Personal Journal App",
      tech: "Spring Boot | MySQL | Maven",
      desc: "Developed a RESTful backend API for journal management with authentication and search functionality. Built using Spring Boot and MySQL.",
      link: "https://github.com/Yogesh-Rawat2212",
    },
    {
      title: "Medicine Recommendation System",
      tech: "Python | Scikit-learn | HTML | CSS",
      desc: "Built an ML-based web app to predict diseases and recommend similar medicines using MultiOutputClassifier and KMeans clustering.",
      link: "https://github.com/Yogesh-Rawat2212",
    },
    {
      title: "Crop Recommendation System",
      tech: "Python | Pandas | NumPy | Matplotlib",
      desc: "Designed an ML model to suggest optimal crops based on soil and environmental data. Implemented a Fertility Index for better accuracy.",
      link: "https://github.com/Yogesh-Rawat2212",
    },
  ];

  return (
    <section className="projects" id="projects">
      <h2 className="section-title">Projects</h2>
      <div className="projects-grid">
        {projects.map((project, index) => (
          <div className="project-card" key={index}>
            <h3>{project.title}</h3>
            <p className="tech">{project.tech}</p>
            <p className="desc">{project.desc}</p>
            <a href={project.link} target="_blank" rel="noreferrer">
              <button className="btn">
                <FaGithub className="git-icon" /> View on GitHub
              </button>
            </a>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Projects;
