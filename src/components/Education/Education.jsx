import './Education.css';

function Education() {
  const educationData = [
    {
      degree: "Master of Computer Applications (MCA)",
      college: "Graphic Era Hill University, Dehradun",
      duration: "2023 – 2025",
      details: "Focused on Java, Spring Boot, Data Structures & Algorithms, and Machine Learning.",
    },
    {
      degree: "Bachelor of Science (PCM)",
      college: "DAV P.G. College, Dehradun",
      duration: "2020 – 2023",
      details: "Studied core concepts of Physics, Chemistry, and Mathematics with a foundation in programming and logic building.",
    },
    {
      degree: "Higher Secondary Education (12th)",
      college: "Kendriya Vidyalaya No.2",
      duration: "2018 – 2019",
      details:"Completed higher secondary education in Physics, Chemistry, and Mathematics with a strong academic foundation.",
    }
    
  ];

  return (
    <section className="education" id="education">
      <h2 className="section-title">Education</h2>
      <div className="timeline">
        {educationData.map((edu, index) => (
          <div className="timeline-item" key={index}>
            <div className="timeline-dot"></div>
            <div className="timeline-content">
              <h3>{edu.degree}</h3>
              <h4>{edu.college}</h4>
              <span className="duration">{edu.duration}</span>
              <p>{edu.details}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Education;
